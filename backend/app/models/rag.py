from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum

class RAGType(str, Enum):
    DOCUMENT = "document"
    CODE = "code"
    WEB = "web"
    DATABASE = "database"
    API = "api"

class DocumentSource(BaseModel):
    name: str
    id: str
    content: str
    metadata: Dict[str, Any] = Field(default_factory=dict)
    embedding: Optional[List[float]] = None

class RAGIndexRequest(BaseModel):
    rag_type: RAGType
    collection_name: str
    documents: List[DocumentSource]

class RAGQueryRequest(BaseModel):
    rag_type: RAGType
    collection_name: str
    query: str
    top_k: int = 5
    filters: Optional[Dict[str, Any]] = None

class RAGQueryResponse(BaseModel):
    results: List[DocumentSource]
    query: str
    metadata: Dict[str, Any] = Field(default_factory=dict)
