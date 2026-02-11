from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, database
import models, database
from database import engine, get_db, get_settings_db, get_data_db
from sqlalchemy.orm import Session # Add explicit import if missed, though usually handled by wildcard or explicit import above
import models
from pydantic import BaseModel
from typing import List, Optional
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from auth import verify_password, get_password_hash, create_access_token, SECRET_KEY, ALGORITHM
from jose import JWTError, jwt
from sqlalchemy.exc import IntegrityError

# Create tables
models.Base.metadata.create_all(bind=engine)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

class Token(BaseModel):
    access_token: str
    token_type: str

class UserCreate(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    role: str

async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_settings_db)):
    credentials_exception = HTTPException(
        status_code=401,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = db.query(models.User).filter(models.User.email == email).first()
    if user is None:
        raise credentials_exception
    return user

async def get_current_admin(user: models.User = Depends(get_current_user)):
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    return user

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Neuron Chat API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], # Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MessageCreate(BaseModel):
    role: str
    content: str

class ConversationCreate(BaseModel):
    title: Optional[str] = "New Conversation"

class SettingUpdate(BaseModel):
    key: str
    value: str

class SettingsList(BaseModel):
    settings: List[SettingUpdate]

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Neuron Chat Backend Running"}

@app.on_event("startup")
def startup_event():
    # Seed Admin User
    db = next(get_settings_db())
    try:
        admin_email = "admin@neuron.com"
        admin = db.query(models.User).filter(models.User.email == admin_email).first()
        if not admin:
            hashed_pw = get_password_hash("admin@shiv")
            new_admin = models.User(email=admin_email, hashed_password=hashed_pw, role="admin")
            db.add(new_admin)
            db.commit()
            print("Admin user created successfully")
    except Exception as e:
        print(f"Error seeding admin: {e}")
    finally:
        db.close()

@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_settings_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/auth/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_settings_db)):
    # Simple check if email exists
    if db.query(models.User).filter(models.User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pw = get_password_hash(user.password)
    db_user = models.User(email=user.email, hashed_password=hashed_pw)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return {"id": db_user.id, "email": db_user.email, "role": db_user.role}

@app.post("/conversations/", response_model=dict)
def create_conversation(conversation: ConversationCreate, db: Session = Depends(get_data_db), current_user: models.User = Depends(get_current_user)):
    db_conversation = models.Conversation(title=conversation.title, user_id=current_user.id)
    db.add(db_conversation)
    db.commit()
    db.refresh(db_conversation)
    return {"id": db_conversation.id, "title": db_conversation.title}

@app.delete("/conversations/{conversation_id}")
def delete_conversation(conversation_id: int, db: Session = Depends(get_data_db), current_user: models.User = Depends(get_current_user)):
    # 1. Verify ownership
    conversation = db.query(models.Conversation).filter(models.Conversation.id == conversation_id, models.Conversation.user_id == current_user.id).first()
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    
    # 2. Delete Logs (to avoid FK issues if not CASCADED)
    db.query(models.AgentLog).filter(models.AgentLog.conversation_id == conversation_id).delete()
    
    # 3. Delete Conversation (Messages will cascade if configured, else they might remain or error)
    # models.py has cascade="all, delete-orphan", so messages are safe.
    db.delete(conversation)
    db.commit()
    return {"status": "success", "message": "Conversation deleted"}

@app.get("/conversations/", response_model=List[dict])
def get_conversations(skip: int = 0, limit: int = 100, db: Session = Depends(get_data_db), current_user: models.User = Depends(get_current_user)):
    # Filter by user_id
    conversations = db.query(models.Conversation).filter(models.Conversation.user_id == current_user.id).offset(skip).limit(limit).all()
    return [{"id": c.id, "title": c.title, "created_at": c.created_at} for c in conversations]

@app.get("/conversations/{conversation_id}/messages", response_model=List[dict])
def get_messages(conversation_id: int, db: Session = Depends(get_data_db), current_user: models.User = Depends(get_current_user)):
    # Verify conversation exists and belongs to user
    conversation = db.query(models.Conversation).filter(models.Conversation.id == conversation_id, models.Conversation.user_id == current_user.id).first()
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
        
    messages = db.query(models.Message).filter(models.Message.conversation_id == conversation_id).all()
    return [{"role": m.role, "content": m.content, "created_at": m.created_at} for m in messages]

from agent.graph import agent_graph
from langchain_core.messages import HumanMessage, AIMessage

@app.post("/chat/{conversation_id}")
async def chat(conversation_id: int, message: MessageCreate, db: Session = Depends(get_data_db), settings_db: Session = Depends(get_settings_db), current_user: models.User = Depends(get_current_user)):
    # 0. Check Credits
    # ... checking logic remains ...
    
    # 1. Verify Conversation Exists and belongs to user
    conversation = db.query(models.Conversation).filter(models.Conversation.id == conversation_id, models.Conversation.user_id == current_user.id).first()
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")

    # 2. Save User Message
    user_msg = models.Message(conversation_id=conversation_id, role="user", content=message.content)
    db.add(user_msg)
    db.commit()
    
    # 2. Invoke LangGraph Agent
    # Load recent history for context-awareness (e.g. "make it green")
    history_msgs = db.query(models.Message).filter(models.Message.conversation_id == conversation_id).order_by(models.Message.created_at.desc()).limit(10).all()
    history_msgs.reverse() # Oldest first

    formatted_history = []
    
    # 1. Sanitize history: Merge consecutive same-role messages
    if history_msgs:
        current_role = None
        current_content = []
        
        for m in history_msgs:
            if m.role == current_role:
                current_content.append(m.content)
            else:
                if current_role:
                    # Flush previous
                    full_content = "\n\n".join(current_content)
                    if current_role == 'user':
                        formatted_history.append(HumanMessage(content=full_content))
                    elif current_role == 'assistant':
                        formatted_history.append(AIMessage(content=full_content))
                
                # Start new
                current_role = m.role
                current_content = [m.content]
        
        # Flush last
        if current_role and current_content:
            full_content = "\n\n".join(current_content)
            if current_role == 'user':
                formatted_history.append(HumanMessage(content=full_content))
            elif current_role == 'assistant':
                formatted_history.append(AIMessage(content=full_content))

    # 2. Ensure alternation with current message
    # If last history item was User, merge with current User message to avoid User-User
    if formatted_history and isinstance(formatted_history[-1], HumanMessage):
        last_human = formatted_history.pop()
        combined_content = last_human.content + "\n\n" + message.content
        formatted_history.append(HumanMessage(content=combined_content))
    else:
        formatted_history.append(HumanMessage(content=message.content))

    initial_state = {"messages": formatted_history}
    
    agent_provider = "unknown"
    agent_model = "unknown"
    response_content = ""
    error_msg = None

    try:
        # We can inspect the state after invocation or use a tracer, but for simple logging:
        # We'll just log what we get back. To get provider/model, we rely on the result state if possible
        result = await agent_graph.ainvoke(initial_state)
        last_message = result["messages"][-1]
        response_content = last_message.content
        
        agent_provider = result.get("provider", "unknown")
        agent_model = result.get("model", "unknown")

    except Exception as e:
        error_msg = str(e)
        response_content = f"Error processing request: {error_msg}"
        # Still return to user, but log the error
    
    # 3. Log Agent Activity
    try:
        log_entry = models.AgentLog(
            conversation_id=conversation_id,
            provider=agent_provider,
            model=agent_model,
            input_text=message.content,
            output_text=response_content,
            error=error_msg
        )
        db.add(log_entry)
        db.commit()
    except Exception as log_error:
        print(f"Failed to save agent log: {log_error}")
        db.rollback()

    # 4. Save Assistant Message (only if no critical error prevented response generation)
    if not error_msg or response_content:
        assistant_msg = models.Message(conversation_id=conversation_id, role="assistant", content=response_content)
        db.add(assistant_msg)
        db.commit()
    
    return {"role": "assistant", "content": response_content}

@app.get("/settings/", response_model=List[dict])
def get_settings(db: Session = Depends(get_settings_db)):
    settings = db.query(models.SystemSetting).all()
    return [{"key": s.key, "value": s.value} for s in settings]

@app.post("/settings/", response_model=dict)
def update_settings(settings: SettingsList, db: Session = Depends(get_settings_db)):
    for setting in settings.settings:
        db_setting = db.query(models.SystemSetting).filter(models.SystemSetting.key == setting.key).first()
        if db_setting:
            db_setting.value = setting.value
        else:
            db_setting = models.SystemSetting(key=setting.key, value=setting.value)
            db.add(db_setting)
    db.commit()
    db.commit()
    return {"status": "success", "message": "Settings updated"}
    db.commit()
    return {"status": "success", "message": "Settings updated"}

@app.get("/credits", response_model=dict)
def get_credits(db: Session = Depends(get_settings_db), current_user: models.User = Depends(get_current_user)):
    credit_setting = db.query(models.SystemSetting).filter(models.SystemSetting.key == "user_credits").first()
    if not credit_setting:
        # Initialize if not exists
        credit_setting = models.SystemSetting(key="user_credits", value="3000")
        db.add(credit_setting)
        db.commit()
    
    return {"credits": int(credit_setting.value)}
@app.get("/admin/users", response_model=List[UserResponse])
def get_all_users(db: Session = Depends(get_settings_db), admin: models.User = Depends(get_current_admin)):
    users = db.query(models.User).all()
    return users

@app.get("/admin/stats", response_model=dict)
def get_admin_stats(db: Session = Depends(get_data_db), settings_db: Session = Depends(get_settings_db), admin: models.User = Depends(get_current_admin)):
    total_users = settings_db.query(models.User).count()
    total_conversations = db.query(models.Conversation).count()
    total_messages = db.query(models.Message).count()
    return {
        "total_users": total_users,
        "total_conversations": total_conversations,
        "total_messages": total_messages
    }
