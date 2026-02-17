from typing import List, Dict, Any
from .base_rag import BaseRAG
from ..models.rag import DocumentSource

class DatabaseRAG(BaseRAG):
    async def index(
        self, 
        collection_name: str, 
        documents: List[DocumentSource]
    ) -> Dict[str, Any]:
        collection = self.chroma_client.get_or_create_collection(
            name=collection_name,
            metadata={"type": "database"}
        )
        
        all_contents = []
        all_metadatas = []
        all_ids = []
        
        for doc in documents:
            all_contents.append(doc.content)
            all_metadatas.append({
                **doc.metadata,
                "type": "database_schema"
            })
            all_ids.append(doc.id)
        
        embeddings = await self._embed_texts(all_contents)
        
        collection.add(
            embeddings=embeddings,
            documents=all_contents,
            metadatas=all_metadatas,
            ids=all_ids
        )
        
        return {
            "collection": collection_name,
            "schemas_indexed": len(documents)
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
