"""
AI Multi-Agent Platform - Main Application Entry Point

ARQUITECTURA Y CAMBIOS CLAVE:
==============================

1. IMPORTS RELATIVOS (.module):
   - Se cambiaron TODOS los imports absolutos (from app.xxx) a relativos (from .xxx)
   - RAZÓN: Python 3.14+ requiere imports relativos cuando se ejecuta como módulo
   - EJECUCIÓN: python -m backend.app.main (NO python app/main.py)
   - BENEFICIO: Mejor encapsulación, evita conflictos de nombres, más portable

2. ESTRUCTURA DE PAQUETES:
   - backend/__init__.py: Marca backend como paquete Python
   - backend/app/__init__.py: Marca app como subpaquete
   - Todos los subdirectorios tienen __init__.py para ser módulos importables

3. CONFIGURACIÓN:
   - settings.CORS_ORIGINS: Cambiado de List[str] a str (CSV format)
   - settings.cors_origins_list: Property que convierte CSV a lista
   - settings.extra = "ignore": Ignora variables de entorno del frontend (VITE_*)

4. MODELOS PYDANTIC:
   - Agregado campo 'name' a NodeData, AgentConfig, DocumentSource, WorkflowExecution
   - RAZÓN: Pydantic 1.x requiere todos los campos explícitos para inferencia de tipos
   - COMPATIBILIDAD: Funciona con Python 3.14 y Pydantic 2.x

5. WEBSOCKET:
   - Endpoint /ws/{client_id} para actualizaciones en tiempo real
   - manager.connect/disconnect: Gestiona conexiones de clientes
   - manager.broadcast: Envía actualizaciones de ejecución de workflows

FUNCIONALIDAD:
==============
- API REST para workflows, agentes, RAG y nodos
- WebSocket para comunicación en tiempo real
- CORS configurado para desarrollo local
- Lifespan events para inicialización/limpieza
- Logging configurado para debugging

ESCALABILIDAD:
==============
- Arquitectura modular: fácil agregar nuevos agentes/RAG
- Separación de concerns: API, servicios, modelos, agentes
- Async/await: Soporta alta concurrencia
- WebSocket: Permite múltiples clientes simultáneos
"""

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging

from .core.config import settings
from .api import workflows, agents, nodes
# Temporarily disabled RAG due to ChromaDB compatibility issues with Python 3.14
# from .api import rag
from .services.websocket_manager import manager

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting up AI Multi-Agent Platform...")
    yield
    logger.info("Shutting down...")

app = FastAPI(
    title="AI Multi-Agent Platform API",
    description="Backend API for visual AI agent workflows",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(workflows.router, prefix="/api/workflows", tags=["workflows"])
app.include_router(agents.router, prefix="/api/agents", tags=["agents"])
# RAG router temporarily disabled
# app.include_router(rag.router, prefix="/api/rag", tags=["rag"])
app.include_router(nodes.router, prefix="/api/nodes", tags=["nodes"])

@app.get("/")
async def root():
    return {
        "message": "AI Multi-Agent Platform API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.websocket("/ws/{client_id}")
async def websocket_endpoint(websocket: WebSocket, client_id: str):
    await manager.connect(websocket, client_id)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(f"Client {client_id}: {data}")
    except WebSocketDisconnect:
        manager.disconnect(client_id)
        await manager.broadcast(f"Client {client_id} disconnected")
