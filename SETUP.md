# Setup Instructions - AI Multi-Agent Platform

## Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Redis 7+

## Quick Start (Local Development)

### 1. Clone and Setup Environment

```bash
cd C:\Users\TheosKek\Desktop\amp
copy .env.example .env
```

Edit `.env` and add your API keys:
- `OPENAI_API_KEY=your_key_here`
- `ANTHROPIC_API_KEY=your_key_here` (optional)

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: http://localhost:8000

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will be available at: http://localhost:5173

### 4. Database Setup (Optional for full features)

If you want to use PostgreSQL and Redis:

**PostgreSQL:**
```bash
# Install PostgreSQL and create database
createdb amp_db
```

**Redis:**
```bash
# Install and start Redis
redis-server
```

## Docker Setup (Alternative)

```bash
# Start all services with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Testing the Application

1. Open http://localhost:5173 in your browser
2. Drag nodes from the sidebar onto the canvas
3. Connect nodes by dragging from output handles to input handles
4. Click "Execute" to run your workflow
5. Watch real-time execution updates via WebSocket

## Available Node Types

### Input/Output
- **Input Node**: Entry point for data
- **Output Node**: Display final results

### Agent Nodes
- **LLM Agent**: General language tasks
- **RAG Agent**: Retrieval-augmented generation
- **Coding Agent**: Code generation and analysis
- **Research Agent**: Research and information gathering
- **Data Analysis Agent**: Data processing and insights
- **Validation Agent**: Output validation and QA

### Logic Nodes
- **Router Node**: Conditional routing
- **Loop Node**: Iterative processing
- **Merge Node**: Combine multiple inputs
- **Split Node**: Distribute to multiple paths

### Data Nodes
- **Transform Node**: Data transformation
- **Filter Node**: Data filtering
- **Aggregate Node**: Data aggregation
- **Cache Node**: Result caching

### Integration Nodes
- **API Node**: External API calls
- **Database Node**: Database operations
- **File Node**: File I/O operations
- **Web Scraper Node**: Web scraping

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Change port in .env file
BACKEND_PORT=8001
```

**Missing API keys:**
- Ensure OPENAI_API_KEY is set in `.env`
- Restart the backend after updating `.env`

### Frontend Issues

**Dependencies not installing:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Port 5173 in use:**
```bash
# Vite will automatically try the next available port
# Or specify a different port:
npm run dev -- --port 3000
```

### Database Issues

**Connection refused:**
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Default: `postgresql://postgres:postgres@localhost:5432/amp_db`

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Backend: Changes to Python files automatically reload
- Frontend: Changes to React components update instantly

### Debugging

**Backend:**
```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

**Frontend:**
Open browser DevTools (F12) to see console logs and network requests

### Adding New Nodes

1. Create node component in `frontend/src/components/nodes/`
2. Add node type to backend `app/models/workflow.py`
3. Implement node execution logic in backend
4. Register node in `frontend/src/components/nodes/index.ts`

## Next Steps

1. **Customize Agents**: Modify agent prompts in `backend/app/agents/`
2. **Add RAG Collections**: Index documents via API or UI
3. **Create Workflows**: Build complex multi-agent workflows
4. **Deploy**: Use Docker Compose for production deployment

## Support

For issues or questions:
- Check the README.md
- Review API documentation at /docs
- Examine logs for error messages

## License

MIT
