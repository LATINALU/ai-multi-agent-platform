"""
RAG Manager - Gestor de Múltiples Sistemas RAG

ARQUITECTURA RAG (Retrieval-Augmented Generation):
===================================================
Combina recuperación de información con generación de lenguaje para
respuestas más precisas y fundamentadas en datos.

TIPOS DE RAG IMPLEMENTADOS:
============================
1. DOCUMENT RAG:
   - Procesa: PDF, DOCX, TXT
   - Text Splitter: RecursiveCharacterTextSplitter
   - Uso: Documentación, manuales, libros

2. CODE RAG:
   - Procesa: Código fuente (Python, JS, etc.)
   - Text Splitter: Language-aware splitter
   - Uso: Búsqueda en repositorios, documentación de código

3. WEB RAG:
   - Procesa: Contenido web scrapeado
   - Text Splitter: RecursiveCharacterTextSplitter
   - Uso: Artículos, blogs, documentación online

4. DATABASE RAG:
   - Procesa: Schemas de bases de datos
   - Uso: Generación de queries SQL, comprensión de estructura

5. API RAG:
   - Procesa: Documentación de APIs
   - Uso: Generación de llamadas API, comprensión de endpoints

COMPONENTES TÉCNICOS:
======================
1. CHROMADB:
   - Vector database para almacenar embeddings
   - Persistent storage en ./data/chroma
   - Búsqueda por similitud coseno

2. OPENAI EMBEDDINGS:
   - Convierte texto a vectores (embeddings)
   - Modelo: text-embedding-ada-002
   - Dimensión: 1536

3. COLLECTIONS:
   - Cada colección = un conjunto de documentos
   - Metadata para filtrado avanzado
   - Operaciones: index, query, delete, list

FLUJO DE TRABAJO:
=================
1. INDEX: Documento → Chunks → Embeddings → ChromaDB
2. QUERY: Pregunta → Embedding → Búsqueda similitud → Top-K docs
3. GENERATION: Docs recuperados + Pregunta → LLM → Respuesta

ESCALABILIDAD:
==============
- Para agregar nuevo RAG:
  1. Crear clase que hereda de BaseRAG
  2. Implementar index() y query()
  3. Registrar en RAGManager.rag_systems
- Soporta múltiples colecciones por tipo
- Async/await para operaciones concurrentes
"""

from typing import List, Dict, Any
import logging
from ..models.rag import RAGType, DocumentSource
from .document_rag import DocumentRAG
from .code_rag import CodeRAG
from .web_rag import WebRAG
from .database_rag import DatabaseRAG
from .api_rag import APIRAG

logger = logging.getLogger(__name__)

class RAGManager:
    def __init__(self):
        self.rag_systems = {
            RAGType.DOCUMENT: DocumentRAG(),
            RAGType.CODE: CodeRAG(),
            RAGType.WEB: WebRAG(),
            RAGType.DATABASE: DatabaseRAG(),
            RAGType.API: APIRAG(),
        }

    async def index_documents(
        self,
        rag_type: RAGType,
        collection_name: str,
        documents: List[DocumentSource]
    ) -> Dict[str, Any]:
        rag_system = self.rag_systems.get(rag_type)
        if not rag_system:
            raise ValueError(f"Unknown RAG type: {rag_type}")
        
        try:
            result = await rag_system.index(collection_name, documents)
            logger.info(f"Indexed {len(documents)} documents in {collection_name} ({rag_type})")
            return result
        except Exception as e:
            logger.error(f"Error indexing documents: {e}")
            raise

    async def query(
        self,
        rag_type: RAGType,
        collection_name: str,
        query: str,
        top_k: int = 5,
        filters: Dict[str, Any] = None
    ) -> List[DocumentSource]:
        rag_system = self.rag_systems.get(rag_type)
        if not rag_system:
            raise ValueError(f"Unknown RAG type: {rag_type}")
        
        try:
            results = await rag_system.query(collection_name, query, top_k, filters)
            logger.info(f"Retrieved {len(results)} documents from {collection_name} ({rag_type})")
            return results
        except Exception as e:
            logger.error(f"Error querying RAG system: {e}")
            raise

    async def delete_collection(self, rag_type: RAGType, collection_name: str) -> bool:
        rag_system = self.rag_systems.get(rag_type)
        if not rag_system:
            raise ValueError(f"Unknown RAG type: {rag_type}")
        
        try:
            result = await rag_system.delete_collection(collection_name)
            logger.info(f"Deleted collection {collection_name} ({rag_type})")
            return result
        except Exception as e:
            logger.error(f"Error deleting collection: {e}")
            raise

    def list_collections(self, rag_type: RAGType) -> List[str]:
        rag_system = self.rag_systems.get(rag_type)
        if not rag_system:
            raise ValueError(f"Unknown RAG type: {rag_type}")
        
        return rag_system.list_collections()

rag_manager = RAGManager()
