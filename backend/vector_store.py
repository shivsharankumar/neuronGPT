import os
from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.documents import Document

# Initialize Embeddings (Local, Fast)
# using a small, efficient model suitable for CPU
embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

# Initialize ChromaDB (Persistent)
# This will create a 'chroma_db' folder in the backend directory
persist_directory = os.path.join(os.getcwd(), "chroma_db")

vector_store = Chroma(
    collection_name="neuron_chat_memory",
    embedding_function=embeddings,
    persist_directory=persist_directory,
)

def add_memory(text: str, metadata: dict = None):
    """
    Adds a text string to the vector store memory.
    Useful for storing user queries and assistant responses.
    """
    if not text:
        return
    
    doc = Document(page_content=text, metadata=metadata or {})
    vector_store.add_documents([doc])

def search_memory(query: str, k: int = 3):
    """
    Searches the vector store for context relevant to the query.
    Returns a list of matching text snippets.
    """
    if not query:
        return []

    try:
        results = vector_store.similarity_search(query, k=k)
        return [doc.page_content for doc in results]
    except Exception as e:
        print(f"Vector Search Error: {e}")
        return []
