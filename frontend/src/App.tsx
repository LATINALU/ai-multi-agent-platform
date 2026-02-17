/**
 * AI MULTI-AGENT PLATFORM - APLICACIÓN PRINCIPAL
 * 
 * Aplicación completa para crear workflows de agentes de IA
 * Integra todos los componentes visuales y funcionales
 * 
 * ARQUITECTURA:
 * - Toolbar: Controles de workflow (ejecutar, guardar, exportar)
 * - Canvas: React Flow con nodos y conexiones
 * - Sidebar: Biblioteca de nodos, plantillas y tareas
 * - WebSocket: Actualizaciones en tiempo real
 * - Toaster: Notificaciones del sistema
 * 
 * FLUJO DE EJECUCIÓN:
 * 1. Usuario crea workflow arrastrando nodos
 * 2. Configura cada nodo con API keys y parámetros
 * 3. Conecta nodos para definir flujo de datos
 * 4. Ejecuta workflow
 * 5. WebSocket envía actualizaciones en tiempo real
 * 6. Resultados se muestran en nodos
 * 7. Puede guardar, exportar o cargar workflows
 */

import { useState, useEffect, useCallback } from 'react'
import { ReactFlowProvider } from 'reactflow'
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas'
import { NodeLibrary } from './components/sidebar/NodeLibrary'
import { WorkflowToolbar } from './components/toolbar/WorkflowToolbar'
import { Toaster } from './components/ui/toaster'
import { useToast } from './hooks/use-toast'
import { useWorkflowStore } from './store/workflowStore'
import { useSettingsStore } from './store/settingsStore'
import { workflowAPI } from './services/api'
import { wsService } from './services/websocket'
import { ExecutionUpdate } from './types'

function App() {
  const [isExecuting, setIsExecuting] = useState(false)
  const { toast } = useToast()
  
  const {
    nodes,
    edges,
    currentWorkflowName,
    setExecuting,
    setExecutionId,
    updateNode,
  } = useWorkflowStore()
  
  const {
    incrementExecutionCount,
    addTokenUsage,
    updateNodeUsage,
    updateExecutionTime,
  } = useSettingsStore()

  // Conectar WebSocket al montar
  useEffect(() => {
    wsService.connect()
    
    return () => {
      wsService.disconnect()
    }
  }, [])

  // Suscribirse a actualizaciones de WebSocket
  useEffect(() => {
    const unsubscribe = wsService.subscribe((update: ExecutionUpdate) => {
      handleExecutionUpdate(update)
    })
    
    return unsubscribe
  }, [])

  // Manejar actualizaciones de ejecución
  const handleExecutionUpdate = useCallback((update: ExecutionUpdate) => {
    switch (update.type) {
      case 'execution_started':
        toast({
          title: 'Ejecución iniciada',
          description: `Ejecutando workflow "${currentWorkflowName}"`,
        })
        break

      case 'node_started':
        if (update.node_id) {
          updateNode(update.node_id, { status: 'running' })
          toast({
            title: 'Nodo ejecutando',
            description: update.node_label || 'Procesando...',
          })
        }
        break

      case 'node_completed':
        if (update.node_id) {
          updateNode(update.node_id, {
            status: 'completed',
            output: update.output,
            lastExecuted: new Date().toISOString(),
          })
          
          // Actualizar estadísticas
          const node = nodes.find(n => n.id === update.node_id)
          if (node) {
            updateNodeUsage(node.data.type)
          }
        }
        break

      case 'execution_completed':
        setIsExecuting(false)
        setExecuting(false)
        toast({
          title: '✅ Ejecución completada',
          description: 'Workflow ejecutado exitosamente',
        })
        
        // Actualizar estadísticas
        incrementExecutionCount()
        break

      case 'execution_failed':
        setIsExecuting(false)
        setExecuting(false)
        
        if (update.node_id) {
          updateNode(update.node_id, { status: 'failed' })
        }
        
        toast({
          title: '❌ Error en ejecución',
          description: update.error || 'Error desconocido',
          variant: 'destructive',
        })
        break
    }
  }, [currentWorkflowName, nodes, toast, updateNode, setExecuting, incrementExecutionCount, updateNodeUsage])

  // Ejecutar workflow
  const handleExecute = useCallback(async () => {
    if (nodes.length === 0) {
      toast({
        title: 'Workflow vacío',
        description: 'Agrega nodos para ejecutar el workflow',
        variant: 'destructive',
      })
      return
    }

    try {
      setIsExecuting(true)
      setExecuting(true)

      // Resetear estado de nodos
      nodes.forEach(node => {
        updateNode(node.id, { status: 'idle' })
      })

      const startTime = Date.now()

      // Preparar workflow para enviar al backend
      const workflow = {
        name: currentWorkflowName,
        nodes: nodes.map(node => ({
          id: node.id,
          type: node.type || 'custom',
          position: node.position,
          data: node.data,
        })),
        edges: edges.map(edge => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle || undefined,
          targetHandle: edge.targetHandle || undefined,
          label: edge.label as string | undefined,
        })),
      }

      // Ejecutar workflow
      const response = await workflowAPI.execute(workflow, {})
      setExecutionId(response.execution_id)

      const endTime = Date.now()
      const executionTime = (endTime - startTime) / 1000
      updateExecutionTime(executionTime)

      toast({
        title: 'Workflow enviado',
        description: 'Ejecutando en el servidor...',
      })
    } catch (error: any) {
      setIsExecuting(false)
      setExecuting(false)
      
      toast({
        title: 'Error al ejecutar',
        description: error.message || 'Error al comunicarse con el servidor',
        variant: 'destructive',
      })
    }
  }, [nodes, edges, currentWorkflowName, toast, setExecuting, setExecutionId, updateNode, updateExecutionTime])

  // Detener ejecución
  const handleStop = useCallback(() => {
    setIsExecuting(false)
    setExecuting(false)
    
    // Resetear estado de nodos
    nodes.forEach(node => {
      if (node.data.status === 'running') {
        updateNode(node.id, { status: 'idle' })
      }
    })
    
    toast({
      title: 'Ejecución detenida',
      description: 'Workflow detenido por el usuario',
    })
  }, [nodes, setExecuting, updateNode, toast])

  return (
    <ReactFlowProvider>
      <div className="h-screen w-screen flex flex-col bg-slate-50">
        {/* Toolbar superior */}
        <WorkflowToolbar
          onExecute={handleExecute}
          onStop={handleStop}
          isExecuting={isExecuting}
        />

        {/* Contenido principal */}
        <div className="flex-1 flex overflow-hidden">
          {/* Canvas de React Flow */}
          <div className="flex-1 relative">
            <WorkflowCanvas />
          </div>

          {/* Sidebar derecho con biblioteca de nodos */}
          <div className="w-96 border-l border-slate-200 bg-white">
            <NodeLibrary />
          </div>
        </div>

        {/* Sistema de notificaciones */}
        <Toaster />
      </div>
    </ReactFlowProvider>
  )
}

export default App
