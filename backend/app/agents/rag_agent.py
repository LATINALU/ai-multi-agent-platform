from typing import Any, Dict
from .base_agent import BaseAgent
from ..rag.rag_manager import rag_manager

class RAGAgent(BaseAgent):
    def get_default_system_prompt(self) -> str:
        return """You are a RAG (Retrieval-Augmented Generation) agent. Use the provided context 
from the knowledge base to answer questions accurately. Always cite sources when possible and 
indicate when information is not available in the knowledge base."""

    async def execute(self, input_data: Any) -> Dict[str, Any]:
        if isinstance(input_data, dict):
            query = input_data.get("query", input_data.get("input", str(input_data)))
            collection_name = input_data.get("collection_name", "default")
            top_k = input_data.get("top_k", 5)
        else:
            query = str(input_data)
            collection_name = "default"
            top_k = 5
        
        rag_type = self.config.get("rag_type", "document")
        
        retrieved_docs = await rag_manager.query(
            rag_type=rag_type,
            collection_name=collection_name,
            query=query,
            top_k=top_k
        )
        
        context = "\n\n".join([
            f"Source {i+1}:\n{doc.content}"
            for i, doc in enumerate(retrieved_docs)
        ])
        
        user_message = f"""Context from knowledge base:
{context}

Question: {query}

Please answer the question based on the provided context. If the context doesn't contain 
enough information, say so clearly."""
        
        response = await self._call_llm(user_message)
        
        return {
            "output": response,
            "query": query,
            "sources": [doc.metadata for doc in retrieved_docs],
            "num_sources": len(retrieved_docs)
        }
