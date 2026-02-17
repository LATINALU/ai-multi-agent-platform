# AI Multi-Agent Platform

A comprehensive AI agents application with visual workflow builder using React Flow, FastAPI, LangChain, LangGraph, and Deep Agents.

## Features

- 🎨 **Visual Workflow Builder** - Drag-and-drop interface with React Flow
- 🤖 **Multiple Agent Types** - Coding, Research, Data Analysis, Validation, and more
- 📚 **Multiple RAG Systems** - Document, Code, Web, Database, and API RAG
- 🔄 **Real-time Execution** - WebSocket-based live updates
- 🎯 **Custom Nodes** - Input/Output, Agent, Logic, Data, and Integration nodes
- 🐳 **Docker Support** - Easy local development setup

## Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **LangChain** - LLM application framework
- **LangGraph** - Agent orchestration and state management
- **Deep Agents** - Advanced agent capabilities
- **ChromaDB** - Vector database for RAG
- **PostgreSQL** - Relational database

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **React Flow** - Visual workflow builder
- **Vite** - Fast build tool
- **TailwindCSS** - Utility-first CSS
- **shadcn/ui** - Beautiful component library
- **Lucide React** - Icon library

## Project Structure

```
amp/
├── backend/
│   ├── app/
│   │   ├── agents/          # Agent implementations
│   │   ├── rag/             # RAG systems
│   │   ├── api/             # API routes
│   │   ├── core/            # Core configuration
│   │   ├── models/          # Data models
│   │   └── services/        # Business logic
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── nodes/           # Custom React Flow nodes
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utilities
│   ├── public/
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker & Docker Compose

### Installation

1. Clone and navigate to the project:
```bash
cd C:\Users\TheosKek\Desktop\amp
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API keys
```

3. Start with Docker:
```bash
docker-compose up -d
```

4. Or run manually:

**Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

5. Open http://localhost:5173

## Available Nodes

### Input/Output Nodes
- **Input Node** - Entry point for data
- **Output Node** - Final result display

### Agent Nodes
- **LLM Agent** - General language model tasks
- **RAG Agent** - Retrieval-augmented generation
- **Coding Agent** - Code generation and analysis
- **Research Agent** - Web research and summarization
- **Data Analysis Agent** - Data processing and insights
- **Validation Agent** - Output validation and quality checks

### Logic Nodes
- **Router Node** - Conditional routing
- **Loop Node** - Iterative processing
- **Merge Node** - Combine multiple inputs
- **Split Node** - Distribute to multiple paths

### Data Nodes
- **Transform Node** - Data transformation
- **Filter Node** - Data filtering
- **Aggregate Node** - Data aggregation
- **Cache Node** - Result caching

### Integration Nodes
- **API Node** - External API calls
- **Database Node** - Database operations
- **File Node** - File I/O operations
- **Web Scraper Node** - Web scraping

## RAG Systems

1. **Document RAG** - PDF, DOCX, TXT processing
2. **Code RAG** - Repository analysis and code search
3. **Web RAG** - URL scraping and indexing
4. **Database RAG** - SQL query generation
5. **API RAG** - API documentation search

## Development

### Backend Development
```bash
cd backend
uvicorn app.main:app --reload
```

### Frontend Development
```bash
cd frontend
npm run dev
```

### Run Tests
```bash
# Backend
cd backend
pytest

# Frontend
cd frontend
npm test
```

## Environment Variables

See `.env.example` for required environment variables:
- `OPENAI_API_KEY` - OpenAI API key
- `ANTHROPIC_API_KEY` - Anthropic API key (optional)
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string

## License

MIT
