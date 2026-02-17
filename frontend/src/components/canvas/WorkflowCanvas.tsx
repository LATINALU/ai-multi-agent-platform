/**
 * WORKFLOW CANVAS - COMPONENTE PRINCIPAL DE REACT FLOW
 * 
 * Canvas principal donde los usuarios crean y editan workflows visuales
 * Integra React Flow con todos los componentes personalizados
 * 
 * CARACTERÍSTICAS:
 * - Drag & Drop de nodos desde sidebar
 * - Conexión visual de nodos con edges animados
 * - Zoom y pan ilimitado
 * - Grid con snap opcional
 * - Minimap para navegación
 * - Controls (zoom in/out, fit view)
 * - Background con patrón de puntos
 * - Selección múltiple de nodos
 * - Undo/Redo (futuro)
 * - Auto-layout (futuro)
 * 
 * INTERACCIONES:
 * - Click: Seleccionar nodo
 * - Double-click: Abrir configuración
 * - Drag: Mover nodos
 * - Shift+Drag: Selección múltiple
 * - Delete: Eliminar nodos seleccionados
 * - Ctrl+C/V: Copiar/Pegar (futuro)
 */

import { useCallback, useRef, DragEvent } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  Connection,
  NodeTypes,
  EdgeTypes,
  BackgroundVariant,
  Panel,
} from 'reactflow'
import 'reactflow/dist/style.css'

import { useWorkflowStore } from '@/store/workflowStore'
import { useSettingsStore } from '@/store/settingsStore'
import { NodeData, NodeType } from '@/types'
import { NODE_STYLES } from '@/constants/nodeStyles'
import CustomNode from '@/components/nodes/CustomNode'
import CustomEdge from '@/components/edges/CustomEdge'
import { NodeConfigPanel } from '@/components/config/NodeConfigPanel'

// Registrar tipos de nodos personalizados
const nodeTypes: NodeTypes = {
  custom: CustomNode,
}

// Registrar tipos de edges personalizados
const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
}

export function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
    updateNode,
    deleteNode,
  } = useWorkflowStore()
  
  const { gridSnap, gridSize, connectionAnimations } = useSettingsStore()

  // Manejar drop de nodos desde sidebar
  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault()

      const type = event.dataTransfer.getData('application/reactflow') as NodeType
      if (!type) return

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect()
      if (!reactFlowBounds) return

      // Calcular posición en el canvas
      const position = {
        x: event.clientX - reactFlowBounds.left - 110, // Centrar nodo
        y: event.clientY - reactFlowBounds.top - 75,
      }

      // Obtener estilo del nodo
      const style = NODE_STYLES[type]
      
      // Crear nuevo nodo
      const newNode: Node<NodeData> = {
        id: `node-${Date.now()}`,
        type: 'custom',
        position,
        data: {
          label: style.name,
          type,
          config: {
            maxTokens: 2000,
            temperature: 0.7,
          },
        },
      }

      addNode(newNode)
    },
    [addNode]
  )

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  // Manejar selección de nodo
  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node<NodeData>) => {
      selectNode(node)
    },
    [selectNode]
  )

  // Manejar doble click en nodo (abrir configuración)
  const onNodeDoubleClick = useCallback(
    (_event: React.MouseEvent, node: Node<NodeData>) => {
      selectNode(node)
      // El panel de configuración se abrirá automáticamente
    },
    [selectNode]
  )

  // Manejar conexión de nodos
  const onConnectHandler = useCallback(
    (connection: Connection) => {
      // Validar que source y target no sean null
      if (!connection.source || !connection.target) {
        console.error('Invalid connection: source or target is null')
        return
      }

      // Crear edge personalizado con tipos correctos
      const edge: Edge = {
        id: `edge-${Date.now()}`,
        source: connection.source,
        target: connection.target,
        sourceHandle: connection.sourceHandle || undefined,
        targetHandle: connection.targetHandle || undefined,
        type: 'custom',
        animated: connectionAnimations,
      }
      onConnect(edge as Connection)
    },
    [onConnect, connectionAnimations]
  )

  // Manejar tecla Delete
  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Delete' && selectedNode) {
        deleteNode(selectedNode.id)
        selectNode(null)
      }
    },
    [selectedNode, deleteNode, selectNode]
  )

  // Cerrar panel de configuración
  const closeConfigPanel = useCallback(() => {
    selectNode(null)
  }, [selectNode])

  // Actualizar configuración de nodo
  const updateNodeConfig = useCallback(
    (config: any) => {
      if (selectedNode) {
        updateNode(selectedNode.id, { config })
      }
    },
    [selectedNode, updateNode]
  )

  return (
    <div className="relative w-full h-full" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnectHandler}
        onNodeClick={onNodeClick}
        onNodeDoubleClick={onNodeDoubleClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        snapToGrid={gridSnap}
        snapGrid={[gridSize, gridSize]}
        fitView
        attributionPosition="bottom-left"
        className="bg-slate-50"
        onKeyDown={onKeyDown}
        deleteKeyCode="Delete"
      >
        {/* Background con patrón de puntos */}
        <Background
          variant={BackgroundVariant.Dots}
          gap={gridSize}
          size={1}
          color="#cbd5e1"
        />

        {/* Controles de zoom y fit view */}
        <Controls
          showZoom
          showFitView
          showInteractive
          className="bg-white border border-slate-200 rounded-lg shadow-lg"
        />

        {/* Minimap para navegación */}
        <MiniMap
          nodeColor={(node) => {
            const nodeData = node.data as NodeData
            const style = NODE_STYLES[nodeData.type]
            return style.borderColor
          }}
          className="bg-white border border-slate-200 rounded-lg shadow-lg"
          maskColor="rgba(0, 0, 0, 0.1)"
        />

        {/* Panel de información en canvas */}
        <Panel position="top-left" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4 border border-slate-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-slate-700 font-medium">
                {nodes.length} nodos
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-slate-700 font-medium">
                {edges.length} conexiones
              </span>
            </div>
          </div>
        </Panel>

        {/* Ayuda rápida */}
        <Panel position="bottom-right" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-3 border border-slate-200">
          <div className="text-xs text-slate-600 space-y-1">
            <div><kbd className="px-1 py-0.5 bg-slate-100 rounded">Drag</kbd> Mover nodos</div>
            <div><kbd className="px-1 py-0.5 bg-slate-100 rounded">Delete</kbd> Eliminar</div>
            <div><kbd className="px-1 py-0.5 bg-slate-100 rounded">Double-click</kbd> Configurar</div>
          </div>
        </Panel>
      </ReactFlow>

      {/* Panel de configuración lateral */}
      {selectedNode && (
        <div className="absolute top-0 right-0 w-96 h-full bg-white shadow-2xl z-50 border-l border-slate-200">
          <NodeConfigPanel
            node={selectedNode.data}
            onUpdate={updateNodeConfig}
            onClose={closeConfigPanel}
          />
        </div>
      )}
    </div>
  )
}
