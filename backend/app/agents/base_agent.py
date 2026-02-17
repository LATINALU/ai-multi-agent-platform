"""
Base Agent - Arquitectura Base para Todos los Agentes de IA

PATRÓN DE DISEÑO:
=================
1. ABSTRACT BASE CLASS (ABC):
   - Define interfaz común para todos los agentes
   - Método abstracto execute() debe ser implementado por subclases
   - get_default_system_prompt() personalizable por tipo de agente

2. FACTORY PATTERN (AgentFactory):
   - Crea instancias de agentes dinámicamente según node_type
   - Mapeo centralizado de tipos a clases
   - Fácil agregar nuevos agentes sin modificar código existente

FUNCIONALIDAD:
==============
1. INICIALIZACIÓN LLM:
   - Soporta OpenAI (GPT-4, GPT-3.5) y Anthropic (Claude)
   - Configuración dinámica: model, temperature, max_tokens
   - API keys desde variables de entorno (settings)

2. SYSTEM PROMPTS:
   - Cada agente tiene su propio system prompt especializado
   - Define comportamiento y capacidades del agente
   - Personalizable via config

3. EJECUCIÓN:
   - _call_llm(): Método interno para llamar al modelo
   - execute(): Método público que implementa cada agente
   - Manejo de contexto y formato de respuesta

TIPOS DE AGENTES:
=================
- LLMAgent: Asistente general de lenguaje
- RAGAgent: Recuperación + generación con knowledge base
- CodingAgent: Especializado en programación
- ResearchAgent: Investigación y síntesis de información
- DataAnalysisAgent: Análisis de datos y estadísticas
- ValidationAgent: Validación de calidad y QA

ESCALABILIDAD:
==============
- Para agregar nuevo agente:
  1. Crear clase que hereda de BaseAgent
  2. Implementar get_default_system_prompt()
  3. Implementar execute()
  4. Registrar en AgentFactory.AGENT_MAP
- No requiere cambios en workflow_executor ni API
"""

from abc import ABC, abstractmethod
from typing import Any, Dict
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic
from langchain_core.messages import HumanMessage, SystemMessage
import logging

from ..core.config import settings
from ..models.workflow import NodeType

logger = logging.getLogger(__name__)

class BaseAgent(ABC):
    def __init__(self, config: Dict[str, Any]):
        self.config = config
        self.model_name = config.get("model", "gpt-4-turbo-preview")
        self.temperature = config.get("temperature", 0.7)
        self.max_tokens = config.get("max_tokens", 2000)
        self.system_prompt = config.get("system_prompt", self.get_default_system_prompt())
        
        self.llm = self._initialize_llm()

    def _initialize_llm(self):
        if "gpt" in self.model_name or "o1" in self.model_name:
            return ChatOpenAI(
                model=self.model_name,
                temperature=self.temperature,
                max_tokens=self.max_tokens,
                openai_api_key=settings.OPENAI_API_KEY
            )
        elif "claude" in self.model_name:
            return ChatAnthropic(
                model=self.model_name,
                temperature=self.temperature,
                max_tokens=self.max_tokens,
                anthropic_api_key=settings.ANTHROPIC_API_KEY
            )
        else:
            return ChatOpenAI(
                model="gpt-4-turbo-preview",
                temperature=self.temperature,
                max_tokens=self.max_tokens,
                openai_api_key=settings.OPENAI_API_KEY
            )

    @abstractmethod
    def get_default_system_prompt(self) -> str:
        pass

    @abstractmethod
    async def execute(self, input_data: Any) -> Any:
        pass

    async def _call_llm(self, user_message: str, system_message: str = None) -> str:
        messages = []
        
        if system_message or self.system_prompt:
            messages.append(SystemMessage(content=system_message or self.system_prompt))
        
        messages.append(HumanMessage(content=user_message))
        
        try:
            response = await self.llm.ainvoke(messages)
            return response.content
        except Exception as e:
            logger.error(f"Error calling LLM: {e}")
            raise

class AgentFactory:
    @staticmethod
    def create_agent(node_type: NodeType, config: Dict[str, Any]) -> BaseAgent:
        from app.agents.llm_agent import LLMAgent
        from app.agents.rag_agent import RAGAgent
        from app.agents.coding_agent import CodingAgent
        from app.agents.research_agent import ResearchAgent
        from app.agents.data_analysis_agent import DataAnalysisAgent
        from app.agents.validation_agent import ValidationAgent
        
        agent_map = {
            NodeType.LLM_AGENT: LLMAgent,
            NodeType.RAG_AGENT: RAGAgent,
            NodeType.CODING_AGENT: CodingAgent,
            NodeType.RESEARCH_AGENT: ResearchAgent,
            NodeType.DATA_ANALYSIS_AGENT: DataAnalysisAgent,
            NodeType.VALIDATION_AGENT: ValidationAgent,
        }
        
        agent_class = agent_map.get(node_type)
        if not agent_class:
            raise ValueError(f"Unknown agent type: {node_type}")
        
        return agent_class(config)
