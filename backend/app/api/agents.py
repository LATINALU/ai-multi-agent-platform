from fastapi import APIRouter, HTTPException
from ..models.agent import AgentRequest, AgentResponse
from ..agents.base_agent import AgentFactory

router = APIRouter()

@router.post("/execute", response_model=AgentResponse)
async def execute_agent(request: AgentRequest):
    try:
        agent = AgentFactory.create_agent(
            node_type=f"{request.agent_type}_agent",
            config=request.config.model_dump()
        )
        
        result = await agent.execute(request.input)
        
        return AgentResponse(
            output=result.get("output", str(result)),
            metadata=result,
            tool_calls=[],
            tokens_used=None
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/types")
async def get_agent_types():
    return {
        "agent_types": [
            {
                "id": "llm",
                "name": "LLM Agent",
                "description": "General-purpose language model agent"
            },
            {
                "id": "rag",
                "name": "RAG Agent",
                "description": "Retrieval-augmented generation agent"
            },
            {
                "id": "coding",
                "name": "Coding Agent",
                "description": "Code generation and analysis agent"
            },
            {
                "id": "research",
                "name": "Research Agent",
                "description": "Research and information gathering agent"
            },
            {
                "id": "data_analysis",
                "name": "Data Analysis Agent",
                "description": "Data processing and analysis agent"
            },
            {
                "id": "validation",
                "name": "Validation Agent",
                "description": "Output validation and quality assurance agent"
            }
        ]
    }
