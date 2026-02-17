import { useCallback, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Panel,
  useReactFlow,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { useWorkflowStore } from '@/store/workflowStore'
import { nodeTypes } from './nodes'
import { Play, Save, FileDown, FileUp } from 'lucide-react'
import { Button } from './ui/button'
import { workflowAPI } from '@/services/api'
import { useToast } from '@/hooks/use-toast'
import { wsService } from '@/services/websocket'

export default function WorkflowCanvas() {
  const { toast } = useToast()
  const reactFlowInstance = useReactFlow()
  
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    isExecuting,
    setExecuting,
    updateNode,
  } = useWorkflowStore()

  useEffect(() => {
    wsService.connect()
    
    const unsubscribe = wsService.subscribe((update) => {
      if (update.type === 'node_started' && update.node_id) {
        updateNode(update.node_id, { status: 'running' })
      } else if (update.type === 'node_completed' && update.node_id) {
        updateNode(update.node_id, { status: 'completed', output: update.output })
      } else if (update.type === 'execution_completed') {
        setExecuting(false)
        toast({
          title: 'Workflow Completed',
          description: 'Your workflow has finished executing successfully.',
        })
      } else if (update.type === 'execution_failed') {
        setExecuting(false)
        toast({
          title: 'Workflow Failed',
          description: update.error || 'An error occurred during execution.',
          variant: 'destructive',
        })
      }
    })

    return () => {
      unsubscribe()
      wsService.disconnect()
    }
  }, [updateNode, setExecuting, toast])

  const handleExecute = useCallback(async () => {
    if (nodes.length === 0) {
      toast({
        title: 'No Workflow',
        description: 'Please add nodes to your workflow before executing.',
        variant: 'destructive',
      })
      return
    }

    setExecuting(true)
    
    try {
      const workflow = {
        name: 'Untitled Workflow',
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.data.type,
          position: node.position,
          data: node.data,
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle,
        })),
      }

      const inputData = { message: 'Hello from workflow!' }
      
      await workflowAPI.execute(workflow, inputData)
      
      toast({
        title: 'Workflow Started',
        description: 'Your workflow is now executing.',
      })
    } catch (error: any) {
      setExecuting(false)
      toast({
        title: 'Execution Failed',
        description: error.message || 'Failed to start workflow execution.',
        variant: 'destructive',
      })
    }
  }, [nodes, edges, setExecuting, toast])

  const handleSave = useCallback(() => {
    const workflow = reactFlowInstance.toObject()
    const dataStr = JSON.stringify(workflow, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'workflow.json'
    link.click()
    URL.revokeObjectURL(url)
    
    toast({
      title: 'Workflow Saved',
      description: 'Your workflow has been saved successfully.',
    })
  }, [reactFlowInstance, toast])

  const handleLoad = useCallback(() => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e: any) => {
      const file = e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event: any) => {
          try {
            const workflow = JSON.parse(event.target.result)
            reactFlowInstance.setNodes(workflow.nodes || [])
            reactFlowInstance.setEdges(workflow.edges || [])
            toast({
              title: 'Workflow Loaded',
              description: 'Your workflow has been loaded successfully.',
            })
          } catch (error) {
            toast({
              title: 'Load Failed',
              description: 'Failed to parse workflow file.',
              variant: 'destructive',
            })
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }, [reactFlowInstance, toast])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      fitView
      className="bg-gray-50"
    >
      <Background />
      <Controls />
      <MiniMap />
      <Panel position="top-right" className="flex gap-2">
        <Button
          onClick={handleExecute}
          disabled={isExecuting}
          className="bg-green-600 hover:bg-green-700"
        >
          <Play className="w-4 h-4 mr-2" />
          {isExecuting ? 'Executing...' : 'Execute'}
        </Button>
        <Button onClick={handleSave} variant="outline">
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>
        <Button onClick={handleLoad} variant="outline">
          <FileUp className="w-4 h-4 mr-2" />
          Load
        </Button>
      </Panel>
    </ReactFlow>
  )
}
