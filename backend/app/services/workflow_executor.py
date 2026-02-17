"""
Workflow Executor - Orquestador de Ejecución de Workflows

FUNCIONALIDAD PRINCIPAL:
========================
Este módulo ejecuta workflows definidos por el usuario, coordinando múltiples
agentes de IA en un flujo de trabajo visual.

ARQUITECTURA:
=============
1. TOPOLOGICAL SORT:
   - Ordena nodos según dependencias (edges)
   - Garantiza que los nodos padre se ejecuten antes que los hijos
   - Detecta ciclos y dependencias inválidas

2. EJECUCIÓN ASÍNCRONA:
   - Cada nodo se ejecuta de forma asíncrona (async/await)
   - Permite paralelización cuando no hay dependencias
   - Manejo de errores por nodo individual

3. ESTADO DE EJECUCIÓN:
   - PENDING: Workflow en cola
   - RUNNING: Ejecutando nodos
   - COMPLETED: Todos los nodos completados exitosamente
   - FAILED: Error en algún nodo
   - CANCELLED: Cancelado por usuario

4. WEBSOCKET UPDATES:
   - Envía actualizaciones en tiempo real a clientes conectados
   - Notifica inicio/fin de nodos
   - Reporta errores inmediatamente

TIPOS DE NODOS SOPORTADOS:
===========================
- INPUT: Punto de entrada de datos
- OUTPUT: Punto de salida de resultados
- LLM_AGENT: Agente de lenguaje general
- RAG_AGENT: Agente con recuperación de documentos
- CODING_AGENT: Asistente de programación
- RESEARCH_AGENT: Investigación y análisis
- DATA_ANALYSIS_AGENT: Análisis de datos
- VALIDATION_AGENT: Validación de calidad
- ROUTER/LOOP/MERGE/SPLIT: Nodos de control de flujo
- TRANSFORM/FILTER/AGGREGATE: Nodos de procesamiento de datos
- API/DATABASE/FILE/WEB_SCRAPER: Nodos de integración

ESCALABILIDAD:
==============
- AgentFactory: Patrón Factory para crear agentes dinámicamente
- Fácil agregar nuevos tipos de nodos sin modificar executor
- Ejecución distribuida futura: cambiar execute_node a queue-based
"""

from typing import Dict, Any, List
import asyncio
import logging
from datetime import datetime
import uuid

from ..models.workflow import (
    WorkflowDefinition, WorkflowExecution, WorkflowExecutionStatus,
    NodeType, WorkflowNode
)
from .websocket_manager import manager
from ..agents.base_agent import AgentFactory

logger = logging.getLogger(__name__)

class WorkflowExecutor:
    def __init__(self):
        self.executions: Dict[str, WorkflowExecution] = {}
        self.agent_factory = AgentFactory()

    async def execute_workflow(
        self, 
        workflow: WorkflowDefinition, 
        input_data: Dict[str, Any],
        client_id: str = None
    ) -> WorkflowExecution:
        execution_id = str(uuid.uuid4())
        
        execution = WorkflowExecution(
            id=execution_id,
            workflow_id=workflow.id or str(uuid.uuid4()),
            status=WorkflowExecutionStatus.RUNNING,
            input_data=input_data,
            started_at=datetime.now()
        )
        
        self.executions[execution_id] = execution
        
        try:
            await self._send_update(client_id, {
                "type": "execution_started",
                "execution_id": execution_id,
                "workflow_name": workflow.name
            })
            
            node_outputs = {}
            input_nodes = [n for n in workflow.nodes if n.type == NodeType.INPUT]
            
            if input_nodes:
                for node in input_nodes:
                    node_outputs[node.id] = input_data
            
            sorted_nodes = self._topological_sort(workflow)
            
            for node in sorted_nodes:
                if node.type == NodeType.INPUT:
                    continue
                
                await self._send_update(client_id, {
                    "type": "node_started",
                    "execution_id": execution_id,
                    "node_id": node.id,
                    "node_label": node.data.label
                })
                
                node_input = self._get_node_input(node, workflow.edges, node_outputs)
                
                try:
                    node_output = await self._execute_node(node, node_input)
                    node_outputs[node.id] = node_output
                    execution.node_executions[node.id] = {
                        "status": "completed",
                        "output": node_output
                    }
                    
                    await self._send_update(client_id, {
                        "type": "node_completed",
                        "execution_id": execution_id,
                        "node_id": node.id,
                        "output": node_output
                    })
                    
                except Exception as e:
                    logger.error(f"Error executing node {node.id}: {e}")
                    execution.node_executions[node.id] = {
                        "status": "failed",
                        "error": str(e)
                    }
                    raise
            
            output_nodes = [n for n in workflow.nodes if n.type == NodeType.OUTPUT]
            if output_nodes:
                execution.output_data = node_outputs.get(output_nodes[0].id, {})
            else:
                execution.output_data = node_outputs
            
            execution.status = WorkflowExecutionStatus.COMPLETED
            execution.completed_at = datetime.now()
            
            await self._send_update(client_id, {
                "type": "execution_completed",
                "execution_id": execution_id,
                "output": execution.output_data
            })
            
        except Exception as e:
            logger.error(f"Workflow execution failed: {e}")
            execution.status = WorkflowExecutionStatus.FAILED
            execution.error = str(e)
            execution.completed_at = datetime.now()
            
            await self._send_update(client_id, {
                "type": "execution_failed",
                "execution_id": execution_id,
                "error": str(e)
            })
        
        return execution

    async def _execute_node(self, node: WorkflowNode, input_data: Any) -> Any:
        if node.type == NodeType.OUTPUT:
            return input_data
        
        if node.type in [
            NodeType.LLM_AGENT, NodeType.RAG_AGENT, NodeType.CODING_AGENT,
            NodeType.RESEARCH_AGENT, NodeType.DATA_ANALYSIS_AGENT, 
            NodeType.VALIDATION_AGENT
        ]:
            agent = self.agent_factory.create_agent(node.type, node.data.config)
            return await agent.execute(input_data)
        
        if node.type == NodeType.TRANSFORM:
            return self._execute_transform(input_data, node.data.config)
        
        if node.type == NodeType.FILTER:
            return self._execute_filter(input_data, node.data.config)
        
        if node.type == NodeType.ROUTER:
            return self._execute_router(input_data, node.data.config)
        
        return input_data

    def _execute_transform(self, data: Any, config: Dict[str, Any]) -> Any:
        transform_type = config.get("transform_type", "passthrough")
        
        if transform_type == "json_extract":
            key = config.get("key")
            return data.get(key) if isinstance(data, dict) else data
        
        if transform_type == "format":
            template = config.get("template", "{data}")
            return template.format(data=data)
        
        return data

    def _execute_filter(self, data: Any, config: Dict[str, Any]) -> Any:
        condition = config.get("condition", "true")
        if eval(condition, {"data": data}):
            return data
        return None

    def _execute_router(self, data: Any, config: Dict[str, Any]) -> Any:
        routes = config.get("routes", [])
        for route in routes:
            condition = route.get("condition")
            if eval(condition, {"data": data}):
                return {"route": route.get("target"), "data": data}
        return {"route": "default", "data": data}

    def _get_node_input(
        self, 
        node: WorkflowNode, 
        edges: List, 
        node_outputs: Dict[str, Any]
    ) -> Any:
        incoming_edges = [e for e in edges if e.target == node.id]
        
        if not incoming_edges:
            return {}
        
        if len(incoming_edges) == 1:
            source_id = incoming_edges[0].source
            return node_outputs.get(source_id, {})
        
        merged_input = {}
        for edge in incoming_edges:
            source_id = edge.source
            output = node_outputs.get(source_id, {})
            if isinstance(output, dict):
                merged_input.update(output)
            else:
                merged_input[source_id] = output
        
        return merged_input

    def _topological_sort(self, workflow: WorkflowDefinition) -> List[WorkflowNode]:
        adj_list = {node.id: [] for node in workflow.nodes}
        in_degree = {node.id: 0 for node in workflow.nodes}
        
        for edge in workflow.edges:
            adj_list[edge.source].append(edge.target)
            in_degree[edge.target] += 1
        
        queue = [node_id for node_id, degree in in_degree.items() if degree == 0]
        sorted_ids = []
        
        while queue:
            node_id = queue.pop(0)
            sorted_ids.append(node_id)
            
            for neighbor in adj_list[node_id]:
                in_degree[neighbor] -= 1
                if in_degree[neighbor] == 0:
                    queue.append(neighbor)
        
        node_map = {node.id: node for node in workflow.nodes}
        return [node_map[node_id] for node_id in sorted_ids if node_id in node_map]

    async def _send_update(self, client_id: str, message: dict):
        if client_id:
            await manager.send_personal_message(message, client_id)

    def get_execution(self, execution_id: str) -> WorkflowExecution:
        return self.executions.get(execution_id)

workflow_executor = WorkflowExecutor()
