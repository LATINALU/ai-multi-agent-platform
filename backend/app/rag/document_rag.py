from typing import List, Dict, Any
from .base_rag import BaseRAG
from ..models.rag import DocumentSource
from langchain.text_splitter import RecursiveCharacterTextSplitter
from ..core.config import settings
import uuid

class DocumentRAG(BaseRAG):
    def __init__(self):
        super().__init__()
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=settings.CHUNK_SIZE,
            chunk_overlap=settings.CHUNK_OVERLAP,
            length_function=len,
        )

    async def index(
        self, 
        collection_name: str, 
        documents: List[DocumentSource]
    ) -> Dict[str, Any]:
        collection = self.chroma_client.get_or_create_collection(
            name=collection_name,
            metadata={"type": "document"}
        )
        
        all_chunks = []
        all_metadatas = []
        all_ids = []
        
        for doc in documents:
            chunks = self.text_splitter.split_text(doc.content)
            
            for i, chunk in enumerate(chunks):
                chunk_id = f"{doc.id}_chunk_{i}"
                all_chunks.append(chunk)
                all_metadatas.append({
                    **doc.metadata,
                    "source_id": doc.id,
                    "chunk_index": i,
                    "total_chunks": len(chunks)
                })
                all_ids.append(chunk_id)
        
        embeddings = await self._embed_texts(all_chunks)
        
        collection.add(
            embeddings=embeddings,
            documents=all_chunks,
            metadatas=all_metadatas,
            ids=all_ids
        )
        
        return {
            "collection": collection_name,
            "documents_indexed": len(documents),
            "chunks_created": len(all_chunks)
        }

    async def query(
        self,
        collection_name: str,
        query: str,
        top_k: int = 5,
        filters: Dict[str, Any] = None
    ) -> List[DocumentSource]:
        try:
            collection = self.chroma_client.get_collection(name=collection_name)
        except Exception:
            return []
        
        query_embedding = await self._embed_query(query)
        
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k,
            where=filters
        )
        
        documents = []
        if results['documents'] and len(results['documents']) > 0:
            for i, doc_content in enumerate(results['documents'][0]):
                doc = DocumentSource(
                    id=results['ids'][0][i],
                    content=doc_content,
                    metadata=results['metadatas'][0][i] if results['metadatas'] else {}
                )
                documents.append(doc)
        
        return documents
