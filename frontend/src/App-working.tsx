import { useState, useEffect, useCallback } from 'react'
import { ReactFlowProvider } from 'reactflow'
import { useWorkflowStore } from '@/store/workflowStore'
import { useSettingsStore } from '@/store/settingsStore'
import { wsService } from '@/services/websocket'
import { ExecutionUpdate, NodeType } from '@/types'

// Simple placeholder components that work
function SimpleToolbar() {
  return (
    <div style={{ 
      height: '60px', 
      background: '#f8fafc', 
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      padding: '0 20px'
    }}>
      <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>
        AI Multi-Agent Platform
      </h1>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
        <button style={{ 
          padding: '8px 16px', 
          background: '#3b82f6', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          ▶️ Execute
        </button>
        <button style={{ 
          padding: '8px 16px', 
          background: '#ef4444', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          ⏹️ Stop
        </button>
      </div>
    </div>
  )
}

function SimpleCanvas() {
  return (
    <div style={{ 
      flex: 1, 
      background: '#f1f5f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      color: '#64748b'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>🎯</div>
        <div>React Flow Canvas</div>
        <div style={{ fontSize: '16px', marginTop: '10px' }}>
          Drag nodes here to start building workflows
        </div>
      </div>
    </div>
  )
}

function SimpleSidebar() {
  const { addNode } = useWorkflowStore()
  
  const handleAddNode = () => {
    addNode({
      id: `node-${Date.now()}`,
      type: NodeType.LLM_AGENT,
      position: { x: 100, y: 100 },
      data: {
        label: 'New AI Agent',
        type: NodeType.LLM_AGENT,
        status: 'idle',
        config: {}
      }
    })
  }
  
  return (
    <div style={{ 
      width: '320px', 
      background: 'white', 
      borderLeft: '1px solid #e2e8f0',
      padding: '20px'
    }}>
      <h2 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: 'bold' }}>
        📚 Node Library
      </h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#64748b' }}>
          AI Agents
        </h3>
        <button 
          onClick={handleAddNode}
          style={{ 
            width: '100%', 
            padding: '12px', 
            background: '#f8fafc', 
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>🤖 LLM Agent</div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>
            Large Language Model agent for text generation
          </div>
        </button>
      </div>
      
      <div>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#64748b' }}>
          Templates
        </h3>
        <div style={{ 
          padding: '12px', 
          background: '#f0f9ff', 
          border: '1px solid #0ea5e9',
          borderRadius: '8px',
          fontSize: '12px',
          color: '#0c4a6e'
        }}>
          📝 Coming soon: Pre-built workflow templates
        </div>
      </div>
    </div>
  )
}

function App() {
  const [isExecuting, setIsExecuting] = useState(false)
  
  const {
    nodes,
    edges,
  } = useWorkflowStore()
  
  const {
    incrementExecutionCount,
  } = useSettingsStore()

  // Connect WebSocket on mount
  useEffect(() => {
    wsService.connect()
    
    return () => {
      wsService.disconnect()
    }
  }, [])

  // Subscribe to WebSocket updates
  useEffect(() => {
    const unsubscribe = wsService.subscribe((update: ExecutionUpdate) => {
      console.log('WebSocket update:', update)
    })
    
    return unsubscribe
  }, [])

  // Execute workflow
  const handleExecute = useCallback(async () => {
    if (nodes.length === 0) {
      alert('Add nodes to execute workflow')
      return
    }

    try {
      setIsExecuting(true)
      console.log('Executing workflow with', nodes.length, 'nodes')
      
      // Simulate execution
      setTimeout(() => {
        setIsExecuting(false)
        incrementExecutionCount()
        alert('Workflow executed successfully!')
      }, 2000)
      
    } catch (error: any) {
      setIsExecuting(false)
      alert('Error executing workflow: ' + error.message)
    }
  }, [nodes, incrementExecutionCount])

  return (
    <ReactFlowProvider>
      <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column' }}>
        {/* Toolbar */}
        <SimpleToolbar />

        {/* Main Content */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Canvas */}
          <SimpleCanvas />

          {/* Sidebar */}
          <SimpleSidebar />
        </div>
      </div>
    </ReactFlowProvider>
  )
}

export default App
