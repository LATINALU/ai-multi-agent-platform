from fastapi import APIRouter, HTTPException
from typing import List
from ..models.rag import RAGIndexRequest, RAGQueryRequest, RAGQueryResponse, RAGType
from ..rag.rag_manager import rag_manager

router = APIRouter()

@router.post("/index")
async def index_documents(request: RAGIndexRequest):
    try:
        result = await rag_manager.index_documents(
            rag_type=request.rag_type,
            collection_name=request.collection_name,
            documents=request.documents
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/query", response_model=RAGQueryResponse)
async def query_rag(request: RAGQueryRequest):
    try:
        results = await rag_manager.query(
            rag_type=request.rag_type,
            collection_name=request.collection_name,
            query=request.query,
            top_k=request.top_k,
            filters=request.filters
        )
        
        return RAGQueryResponse(
            results=results,
            query=request.query,
            metadata={"rag_type": request.rag_type, "collection": request.collection_name}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/collections/{rag_type}/{collection_name}")
async def delete_collection(rag_type: RAGType, collection_name: str):
    try:
        result = await rag_manager.delete_collection(rag_type, collection_name)
        return {"success": result, "message": f"Collection {collection_name} deleted"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/collections/{rag_type}")
async def list_collections(rag_type: RAGType):
    try:
        collections = rag_manager.list_collections(rag_type)
        return {"collections": collections, "rag_type": rag_type}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/types")
async def get_rag_types():
    return {
        "rag_types": [
            {
                "id": "document",
                "name": "Document RAG",
                "description": "Process PDF, DOCX, and text documents"
            },
            {
                "id": "code",
                "name": "Code RAG",
                "description": "Index and search code repositories"
            },
            {
                "id": "web",
                "name": "Web RAG",
                "description": "Scrape and index web pages"
            },
            {
                "id": "database",
                "name": "Database RAG",
                "description": "Query generation for databases"
            },
            {
                "id": "api",
                "name": "API RAG",
                "description": "API documentation search"
            }
        ]
    }
