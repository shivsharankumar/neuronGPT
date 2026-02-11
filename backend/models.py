from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    provider = Column(String(50), nullable=True) # e.g., "openai", "anthropic"
    model = Column(String(100), nullable=True)    # e.g., "gpt-4", "claude-3-opus"

    user_id = Column(Integer, ForeignKey("users.id"))
    
    user = relationship("User", back_populates="conversations")
    messages = relationship("Message", back_populates="conversation", cascade="all, delete-orphan")

class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(Integer, ForeignKey("conversations.id"))
    role = Column(String(50)) # "user", "assistant", "system"
    content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    metadata_ = Column(JSON, nullable=True) # Store extra info like tokens used, processing time

    conversation = relationship("Conversation", back_populates="messages")

class SystemSetting(Base):
    __tablename__ = "system_settings"

    key = Column(String(255), primary_key=True, index=True)
    value = Column(Text)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True)
    hashed_password = Column(String(255))
    role = Column(String(50), default="user") # "user" or "admin"
    is_active = Column(Integer, default=1) # Boolean equivalent
    created_at = Column(DateTime, default=datetime.utcnow)

    conversations = relationship("Conversation", back_populates="user")

class AgentLog(Base):
    __tablename__ = "agent_logs"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(Integer, ForeignKey("conversations.id"), nullable=True)
    provider = Column(String(50)) # "google", "openai", "perplexity"
    model = Column(String(100))
    input_text = Column(Text)
    output_text = Column(Text)
    error = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
