from fastapi import APIRouter
from ..models.workflow import NodeType

router = APIRouter()

@router.get("/types")
async def get_node_types():
    return {
        "node_types": [
            {
                "category": "Input/Output",
                "nodes": [
                    {
                        "type": NodeType.INPUT,
                        "name": "Input Node",
                        "description": "Entry point for workflow data",
                        "color": "#10b981"
                    },
                    {
                        "type": NodeType.OUTPUT,
                        "name": "Output Node",
                        "description": "Final result output",
                        "color": "#3b82f6"
                    }
                ]
            },
            {
                "category": "Agent Nodes",
                "nodes": [
                    {
                        "type": NodeType.LLM_AGENT,
                        "name": "LLM Agent",
                        "description": "General language model tasks",
                        "color": "#8b5cf6"
                    },
                    {
                        "type": NodeType.RAG_AGENT,
                        "name": "RAG Agent",
                        "description": "Retrieval-augmented generation",
                        "color": "#ec4899"
                    },
                    {
                        "type": NodeType.CODING_AGENT,
                        "name": "Coding Agent",
                        "description": "Code generation and analysis",
                        "color": "#f59e0b"
                    },
                    {
                        "type": NodeType.RESEARCH_AGENT,
                        "name": "Research Agent",
                        "description": "Research and information gathering",
                        "color": "#06b6d4"
                    },
                    {
                        "type": NodeType.DATA_ANALYSIS_AGENT,
                        "name": "Data Analysis Agent",
                        "description": "Data processing and insights",
                        "color": "#14b8a6"
                    },
                    {
                        "type": NodeType.VALIDATION_AGENT,
                        "name": "Validation Agent",
                        "description": "Output validation and QA",
                        "color": "#ef4444"
                    }
                ]
            },
            {
                "category": "Logic Nodes",
                "nodes": [
                    {
                        "type": NodeType.ROUTER,
                        "name": "Router Node",
                        "description": "Conditional routing",
                        "color": "#6366f1"
                    },
                    {
                        "type": NodeType.LOOP,
                        "name": "Loop Node",
                        "description": "Iterative processing",
                        "color": "#8b5cf6"
                    },
                    {
                        "type": NodeType.MERGE,
                        "name": "Merge Node",
                        "description": "Combine multiple inputs",
                        "color": "#a855f7"
                    },
                    {
                        "type": NodeType.SPLIT,
                        "name": "Split Node",
                        "description": "Distribute to multiple paths",
                        "color": "#d946ef"
                    }
                ]
            },
            {
                "category": "Data Nodes",
                "nodes": [
                    {
                        "type": NodeType.TRANSFORM,
                        "name": "Transform Node",
                        "description": "Data transformation",
                        "color": "#06b6d4"
                    },
                    {
                        "type": NodeType.FILTER,
                        "name": "Filter Node",
                        "description": "Data filtering",
                        "color": "#0ea5e9"
                    },
                    {
                        "type": NodeType.AGGREGATE,
                        "name": "Aggregate Node",
                        "description": "Data aggregation",
                        "color": "#3b82f6"
                    },
                    {
                        "type": NodeType.CACHE,
                        "name": "Cache Node",
                        "description": "Result caching",
                        "color": "#6366f1"
                    }
                ]
            },
            {
                "category": "Integration Nodes",
                "nodes": [
                    {
                        "type": NodeType.API,
                        "name": "API Node",
                        "description": "External API calls",
                        "color": "#f59e0b"
                    },
                    {
                        "type": NodeType.DATABASE,
                        "name": "Database Node",
                        "description": "Database operations",
                        "color": "#eab308"
                    },
                    {
                        "type": NodeType.FILE,
                        "name": "File Node",
                        "description": "File I/O operations",
                        "color": "#84cc16"
                    },
                    {
                        "type": NodeType.WEB_SCRAPER,
                        "name": "Web Scraper Node",
                        "description": "Web scraping",
                        "color": "#22c55e"
                    }
                ]
            }
        ]
    }
