from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from enum import Enum
from datetime import datetime

class NodeType(str, Enum):
    INPUT = "input"
    OUTPUT = "output"
    LLM_AGENT = "llm_agent"
    RAG_AGENT = "rag_agent"
    CODING_AGENT = "coding_agent"
    RESEARCH_AGENT = "research_agent"
    DATA_ANALYSIS_AGENT = "data_analysis_agent"
    VALIDATION_AGENT = "validation_agent"
    ROUTER = "router"
    LOOP = "loop"
    MERGE = "merge"
    SPLIT = "split"
    TRANSFORM = "transform"
    FILTER = "filter"
    AGGREGATE = "aggregate"
    CACHE = "cache"
    API = "api"
    DATABASE = "database"
    FILE = "file"
    WEB_SCRAPER = "web_scraper"

class NodePosition(BaseModel):
    x: float
    y: float

class NodeData(BaseModel):
    name: str
    label: str
    type: NodeType
    config: Dict[str, Any] = Field(default_factory=dict)

class WorkflowNode(BaseModel):
    id: str
    type: NodeType
    position: NodePosition
    data: NodeData

class WorkflowEdge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None
    label: Optional[str] = None

class WorkflowDefinition(BaseModel):
    id: Optional[str] = None
    name: str
    description: Optional[str] = None
    nodes: List[WorkflowNode]
    edges: List[WorkflowEdge]
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class WorkflowExecutionStatus(str, Enum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"

class WorkflowExecution(BaseModel):
    name: str
    id: str
    workflow_id: str
    status: WorkflowExecutionStatus
    input_data: Dict[str, Any]
    output_data: Optional[Dict[str, Any]] = None
    error: Optional[str] = None
    started_at: datetime
    completed_at: Optional[datetime] = None
    node_executions: Dict[str, Any] = Field(default_factory=dict)

class ExecuteWorkflowRequest(BaseModel):
    workflow: WorkflowDefinition
    input_data: Dict[str, Any]

class ExecuteWorkflowResponse(BaseModel):
    execution_id: str
    status: WorkflowExecutionStatus
    message: str
