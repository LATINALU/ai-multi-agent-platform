from abc import ABC, abstractmethod
from typing import List, Dict, Any
import chromadb
from chromadb.config import Settings
from langchain_openai import OpenAIEmbeddings
from ..core.config import settings as app_settings
from ..models.rag import DocumentSource

class BaseRAG(ABC):
    def __init__(self):
        self.embeddings = OpenAIEmbeddings(
            openai_api_key=app_settings.OPENAI_API_KEY
        )
        
        self.chroma_client = chromadb.PersistentClient(
            path=app_settings.CHROMA_PERSIST_DIRECTORY,
            settings=Settings(anonymized_telemetry=False)
        )

    @abstractmethod
    async def index(
        self, 
        collection_name: str, 
        documents: List[DocumentSource]
    ) -> Dict[str, Any]:
        pass

    @abstractmethod
    async def query(
        self,
        collection_name: str,
        query: str,
        top_k: int = 5,
        filters: Dict[str, Any] = None
    ) -> List[DocumentSource]:
        pass

    async def delete_collection(self, collection_name: str) -> bool:
        try:
            self.chroma_client.delete_collection(name=collection_name)
            return True
        except Exception:
            return False

    def list_collections(self) -> List[str]:
        collections = self.chroma_client.list_collections()
        return [col.name for col in collections]

    async def _embed_texts(self, texts: List[str]) -> List[List[float]]:
        return await self.embeddings.aembed_documents(texts)

    async def _embed_query(self, query: str) -> List[float]:
        return await self.embeddings.aembed_query(query)
