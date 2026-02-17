# Guía de Despliegue - AI Multi-Agent Platform

## 🔧 CAMBIOS CRÍTICOS REALIZADOS

### 1. Sistema de Imports Actualizado
**PROBLEMA**: Python 3.14+ no soporta imports absolutos en módulos
**SOLUCIÓN**: Cambiados TODOS los imports de `from app.xxx` a `from .xxx` (relativos)
**IMPACTO**: Requiere ejecutar como módulo: `python -m backend.app.main`

### 2. Estructura de Paquetes
```
backend/
├── __init__.py          # NUEVO: Marca backend como paquete
├── app/
│   ├── __init__.py
│   ├── main.py          # Documentado con arquitectura completa
│   ├── agents/          # Todos con imports relativos
│   ├── api/             # Todos con imports relativos
│   ├── rag/             # Todos con imports relativos
│   ├── services/        # Todos con imports relativos
│   └── models/
```

### 3. Configuración Pydantic
**CAMBIOS**:
- `CORS_ORIGINS`: De `List[str]` a `str` (formato CSV)
- Agregado `@property cors_origins_list` para convertir a lista
- `extra = "ignore"`: Ignora variables VITE_* del frontend
- Agregado campo `name` a modelos: NodeData, AgentConfig, DocumentSource, WorkflowExecution

### 4. Dependencias Actualizadas
**PROBLEMA**: Conflictos de versiones con Python 3.14
**SOLUCIÓN**:
```bash
# Instalar numpy precompilado primero
pip install numpy --only-binary :all:

# Dependencias core (sin ChromaDB por ahora)
pip install fastapi uvicorn python-dotenv pydantic pydantic-settings
pip install langchain langchain-openai langchain-anthropic
```

**NOTA IMPORTANTE**: ChromaDB tiene problemas de compilación en Python 3.14 en Windows.
**ALTERNATIVAS**:
1. Usar Python 3.11 (recomendado para producción)
2. Usar Docker con imagen Python 3.11
3. Implementar RAG con alternativa (FAISS, Pinecone, Weaviate)

## 🚀 INSTRUCCIONES DE DESPLIEGUE

### Opción 1: Desarrollo Local (Sin ChromaDB)

```bash
cd C:\Users\TheosKek\Desktop\amp

# Backend
cd backend
pip install fastapi uvicorn python-dotenv pydantic pydantic-settings
pip install langchain langchain-openai langchain-anthropic

# Ejecutar (desde directorio amp, NO desde backend)
cd ..
python -m backend.app.main

# Frontend (en otra terminal)
cd frontend
npm install
npm run dev
```

### Opción 2: Docker (Recomendado para Producción)

```bash
# Actualizar Dockerfile del backend para usar Python 3.11
# backend/Dockerfile:
FROM python:3.11-slim

# Construir y ejecutar
docker-compose up --build
```

### Opción 3: Python 3.11 con ChromaDB

```bash
# Instalar Python 3.11
# Descargar de: https://www.python.org/downloads/

# Crear entorno virtual con Python 3.11
py -3.11 -m venv venv
venv\Scripts\activate

# Instalar todas las dependencias
pip install -r requirements.txt

# Ejecutar
python -m backend.app.main
```

## 📝 DOCUMENTACIÓN AGREGADA

### Archivos Documentados:
1. **backend/app/main.py**
   - Arquitectura de imports relativos
   - Configuración de CORS y WebSocket
   - Estructura de paquetes
   - Escalabilidad

2. **backend/app/services/workflow_executor.py**
   - Algoritmo de topological sort
   - Ejecución asíncrona
   - Estados de workflow
   - Tipos de nodos soportados

3. **backend/app/agents/base_agent.py**
   - Patrón Factory
   - Abstract Base Class
   - Inicialización de LLMs
   - Cómo agregar nuevos agentes

4. **backend/app/rag/rag_manager.py**
   - Arquitectura RAG
   - 5 tipos de RAG implementados
   - ChromaDB y embeddings
   - Flujo de trabajo

## 🔍 VERIFICACIÓN DE FUNCIONAMIENTO

### Test Backend (Sin ChromaDB):
```bash
# Desde directorio amp
python -m backend.app.main

# Deberías ver:
# INFO:     Started server process
# INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Test API:
```bash
# Health check
curl http://localhost:8000/health

# Tipos de nodos disponibles
curl http://localhost:8000/api/nodes/types

# Tipos de agentes
curl http://localhost:8000/api/agents/types
```

### Test Frontend:
```bash
cd frontend
npm install
npm run dev

# Abrir: http://localhost:5173
```

## ⚠️ PROBLEMAS CONOCIDOS Y SOLUCIONES

### 1. ModuleNotFoundError: No module named 'app'
**CAUSA**: Ejecutando desde directorio incorrecto
**SOLUCIÓN**: Ejecutar desde directorio `amp`: `python -m backend.app.main`

### 2. ChromaDB no instala en Python 3.14
**CAUSA**: Dependencias nativas requieren compilador C++
**SOLUCIÓN**: Usar Python 3.11 o Docker

### 3. CORS errors en frontend
**CAUSA**: Backend no está corriendo o puerto incorrecto
**SOLUCIÓN**: Verificar backend en http://localhost:8000

### 4. Pydantic validation errors
**CAUSA**: Campos 'name' faltantes en modelos
**SOLUCIÓN**: Ya corregido en todos los modelos

## 🎯 PRÓXIMOS PASOS PARA PRODUCCIÓN

1. **Migrar a Python 3.11** para soporte completo de ChromaDB
2. **Configurar variables de entorno**:
   ```bash
   OPENAI_API_KEY=sk-...
   ANTHROPIC_API_KEY=sk-ant-...
   ```
3. **Setup PostgreSQL y Redis** para persistencia
4. **Configurar Docker Compose** con todas las dependencias
5. **Implementar autenticación** (JWT tokens)
6. **Agregar rate limiting** para APIs
7. **Setup monitoring** (Prometheus, Grafana)
8. **CI/CD pipeline** (GitHub Actions)

## 📚 RECURSOS ADICIONALES

- **Documentación FastAPI**: https://fastapi.tiangolo.com/
- **LangChain Docs**: https://python.langchain.com/
- **React Flow**: https://reactflow.dev/
- **ChromaDB**: https://docs.trychroma.com/

## 🆘 SOPORTE

Para problemas o preguntas:
1. Revisar logs: `python -m backend.app.main` muestra errores detallados
2. Verificar estructura de paquetes: todos los directorios deben tener `__init__.py`
3. Confirmar imports relativos: todos deben usar `.` o `..`
4. Revisar documentación en archivos principales
