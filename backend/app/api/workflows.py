from fastapi import APIRouter, HTTPException
from typing import List
from ..models.workflow import (
    WorkflowDefinition, ExecuteWorkflowRequest, ExecuteWorkflowResponse,
    WorkflowExecution
)
from ..services.workflow_executor import workflow_executor

router = APIRouter()

@router.post("/execute", response_model=ExecuteWorkflowResponse)
async def execute_workflow(request: ExecuteWorkflowRequest):
    try:
        execution = await workflow_executor.execute_workflow(
            workflow=request.workflow,
            input_data=request.input_data
        )
        
        return ExecuteWorkflowResponse(
            execution_id=execution.id,
            status=execution.status,
            message=f"Workflow execution {execution.status.value}"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/executions/{execution_id}", response_model=WorkflowExecution)
async def get_execution(execution_id: str):
    execution = workflow_executor.get_execution(execution_id)
    if not execution:
        raise HTTPException(status_code=404, detail="Execution not found")
    return execution

@router.post("/validate")
async def validate_workflow(workflow: WorkflowDefinition):
    try:
        if not workflow.nodes:
            return {"valid": False, "errors": ["Workflow must have at least one node"]}
        
        if not workflow.edges:
            return {"valid": False, "errors": ["Workflow must have at least one edge"]}
        
        node_ids = {node.id for node in workflow.nodes}
        for edge in workflow.edges:
            if edge.source not in node_ids:
                return {"valid": False, "errors": [f"Edge source {edge.source} not found"]}
            if edge.target not in node_ids:
                return {"valid": False, "errors": [f"Edge target {edge.target} not found"]}
        
        return {"valid": True, "errors": []}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
