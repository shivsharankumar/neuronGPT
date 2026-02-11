from typing import TypedDict, Annotated, Sequence, Union
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from openai import AsyncOpenAI
import os
from database import SessionLocal
import models
from vector_store import add_memory, search_memory

def get_setting(key: str, default: str = "") -> str:
    db = SessionLocal()
    try:
        setting = db.query(models.SystemSetting).filter(models.SystemSetting.key == key).first()
        return setting.value if setting else os.getenv(key.upper(), default)
    except Exception as e:
        return os.getenv(key.upper(), default)
    finally:
        db.close()

# Define the state of the agent
class AgentState(TypedDict):
    messages: Sequence[BaseMessage]
    provider: str
    model: str
    classification: str

# Node: Classify Input
def classify_input(state: AgentState):
    """
    Classifies input to primary provider/model.
    Fallbacks are handled in call_model.
    """
    messages = state['messages']
    last_message = messages[-1]
    content = last_message.content.lower()
    
    # 1. Image Generation & Modification
    # Explicit generation request
    if ("image" in content or "draw" in content or "painting" in content or "picture" in content) and ("create" in content or "generate" in content or "make" in content):
        return {"provider": "openai", "model": "dall-e-3", "classification": "image"}
    
    # Implicit modification request (e.g., "make it green", "change to blue")
    # Check if previous assistant message was likely an image
    if len(messages) >= 2 and isinstance(messages[-2], AIMessage):
        last_ai_content = messages[-2].content
        if "![Generated Image]" in last_ai_content:
             # Check for modification keywords
             if any(w in content for w in ["make", "change", "modify", "add", "remove", "replace", "instead"]):
                 return {"provider": "openai", "model": "dall-e-3", "classification": "image"}

    # 2. Research / News
    if "latest" in content or "news" in content or "search" in content or "current" in content or "price" in content or "research" in content:
        return {"provider": "perplexity", "model": "sonar", "classification": "research"}

    # 3. Code / Chat (Default)
    # User requested OpenAI as primary for Chat and Code
    return {"provider": "openai", "model": "gpt-4o", "classification": "general"}


# Helper for invoking models with uniform interface
async def invoke_model_provider(provider: str, model: str, messages: list) -> str:
    try:
        if provider == "openai":
            api_key = get_setting("openai_api_key")
            if not api_key: raise ValueError("OpenAI API Key not set")
            
            if model == "dall-e-3":
                # Step 1: Refine Prompt using GPT-4
                # This turns "make it green" into "A green apple..." based on history
                refiner_llm = ChatOpenAI(model="gpt-4o", api_key=api_key)
                system_prompt = SystemMessage(content="""You are an expert DALL-E 3 Prompt Engineer. 
The user wants to generate or modify an image. 
Analyze the conversation history to understand the FULL context. 
If the user says "make it green", look at the previous image description and generate a NEW standalone prompt that incorporates the change.
Output ONLY the detailed, standalone prompt for DALL-E 3. Do not add markdown or explanations.""")
                
                refinement_messages = [system_prompt] + messages
                refined_response = await refiner_llm.ainvoke(refinement_messages)
                final_prompt = refined_response.content
                
                # Step 2: Generate Image
                client = AsyncOpenAI(api_key=api_key)
                response = await client.images.generate(
                    model="dall-e-3", prompt=final_prompt, size="1024x1024", quality="standard", n=1
                )
                return f"Here is your generated image for: **{final_prompt}**\n\n![Generated Image]({response.data[0].url})"
            else:
                llm = ChatOpenAI(model=model, api_key=api_key)
                res = await llm.ainvoke(messages)
                return res.content

        elif provider == "google":
            api_key = get_setting("google_api_key")
            if not api_key: raise ValueError("Google API Key not set")
            llm = ChatGoogleGenerativeAI(model=model, google_api_key=api_key)
            res = await llm.ainvoke(messages)
            content = res.content
            if isinstance(content, list): content = " ".join([str(x) for x in content])
            return content

        elif provider == "perplexity":
            api_key = get_setting("perplexity_api_key")
            if not api_key: raise ValueError("Perplexity API Key not set")
            llm = ChatOpenAI(api_key=api_key, base_url="https://api.perplexity.ai", model=model)
            res = await llm.ainvoke(messages)
            return res.content
            
        else:
            raise ValueError(f"Unknown provider: {provider}")

    except Exception as e:
        # Re-raise to trigger fallback
        print(f"Error invoking {provider}/{model}: {e}")
        raise e

# Node: Model Router/Invoker with Fallbacks
async def call_model(state: AgentState):
    provider = state.get("provider", "openai")
    model = state.get("model", "gpt-4o")
    messages = list(state['messages'])
    classification = state.get("classification", "general")
    
    # RAG: Semantic Memory
    try:
        if messages:
            context = search_memory(messages[-1].content)
            if context:
                sys_msg = SystemMessage(content=f"Memory Context:\n{context}")
                # Insert at the very beginning to respect System-User-Assistant order
                messages.insert(0, sys_msg)
    except: pass
    
    response_content = ""
    errors = []

    # --- FALLBACK LOGIC ---
    
    # Chain 1: Research/News -> Perplexity (primary) -> Gemini -> GPT-4
    if classification == "research":
        # 1. Perplexity (Primary)
        try:
            response_content = await invoke_model_provider("perplexity", "sonar-pro", messages)
        except Exception as e1:
            errors.append(f"Perplexity failed: {e1}")
            # 2. Gemini (Fallback 1)
            try:
                response_content = await invoke_model_provider("google", "gemini-2.5-flash", messages)
            except Exception as e2:
                errors.append(f"Gemini failed: {e2}")
                # 3. OpenAI (Fallback 2)
                try:
                    response_content = await invoke_model_provider("openai", "gpt-4o", messages)
                except Exception as e3:
                    errors.append(f"OpenAI failed: {e3}")
                    response_content = f"All research models failed.\nErrors: {errors}"

    # Chain 2: Image -> DALL-E 3 (Primary) -> GPT-4 (Explanation)
    elif classification == "image":
        try:
            response_content = await invoke_model_provider("openai", "dall-e-3", messages)
        except Exception as e1:
            errors.append(f"DALL-E failed: {e1}")
            # Fallback to GPT-4 to explain or apologize
            try:
                msg_copy = list(messages)
                msg_copy[-1] = HumanMessage(content=f"I tried to generate an image for '{messages[-1].content}' but failed. Please explain why or suggest an alternative description.")
                response_content = await invoke_model_provider("openai", "gpt-4o", msg_copy)
            except:
                response_content = f"Image generation failed. {errors}"

    # Chain 3: General / Code / Chat -> OpenAI (Primary) -> Gemini -> GPT-4 (Fallback)
    else:
        # 1. OpenAI (Primary)
        try:
            response_content = await invoke_model_provider("openai", "gpt-4o", messages)
        except Exception as e1:
            errors.append(f"OpenAI Primary failed: {e1}")
            # 2. Gemini (Fallback 1)
            try:
                response_content = await invoke_model_provider("google", "gemini-2.5-flash", messages)
            except Exception as e2:
                errors.append(f"Gemini failed: {e2}")
                # 3. GPT-4 Fallback (Retry or different model?) 
                # User asked for "gemini gpt 4 (fallback)" implies trying gpt4 again if gemini fails?
                try:
                    response_content = await invoke_model_provider("openai", "gpt-4o", messages) # Try 4o as final fallback
                except Exception as e3:
                    errors.append(f"OpenAI Fallback failed: {e3}")
                    response_content = f"All models failed. Please check API Keys.\nErrors: {errors}"

    # Save to Memory
    if response_content and not response_content.startswith("All models failed"):
        try:
            add_memory(f"User: {messages[-1].content}\nAssistant: {response_content}", metadata={"provider": provider})
        except: pass

    return {"messages": [AIMessage(content=response_content)]}
