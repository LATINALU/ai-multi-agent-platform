from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum

class AgentType(str, Enum):
    LLM = "llm"
    RAG = "rag"
    CODING = "coding"
    RESEARCH = "research"
    DATA_ANALYSIS = "data_analysis"
    VALIDATION = "validation"

class AgentConfig(BaseModel):
    name: str
    model: str = "gpt-4-turbo-preview"
    temperature: float = 0.7
    max_tokens: int = 2000
    system_prompt: Optional[str] = None
    tools: List[str] = Field(default_factory=list)
    rag_config: Optional[Dict[str, Any]] = None

class AgentRequest(BaseModel):
    agent_type: AgentType
    config: AgentConfig
    input: str
    context: Optional[Dict[str, Any]] = None

class AgentResponse(BaseModel):
    output: str
    metadata: Dict[str, Any] = Field(default_factory=dict)
    tool_calls: List[Dict[str, Any]] = Field(default_factory=list)
    tokens_used: Optional[int] = None
