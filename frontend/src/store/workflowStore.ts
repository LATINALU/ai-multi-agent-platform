/**
 * WORKFLOW STORE - GESTIÓN DE ESTADO GLOBAL DE WORKFLOWS
 * 
 * Store principal usando Zustand para gestionar el estado de workflows
 * Incluye persistencia en localStorage para guardar workflows entre sesiones
 * 
 * FUNCIONALIDADES:
 * - Gestión de nodos y edges (agregar, actualizar, eliminar)
 * - Selección de nodos para configuración
 * - Ejecución de workflows con tracking de estado
 * - Guardar/Cargar workflows en localStorage
 * - Importar/Exportar workflows como JSON
 * - Aplicar plantillas predefinidas
 * - Historial de workflows guardados
 * - Auto-guardado opcional
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Node, Edge, Connection, addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow'
import { NodeData, Workflow, WorkflowTemplate } from '@/types'

interface SavedWorkflow {
  id: string
  name: string
  description?: string
  nodes: Node<NodeData>[]
  edges: Edge[]
  createdAt: string
  updatedAt: string
}

interface WorkflowState {
  // Estado actual del workflow
  nodes: Node<NodeData>[]
  edges: Edge[]
  selectedNode: Node<NodeData> | null
  isExecuting: boolean
  executionId: string | null
  
  // Metadata del workflow actual
  currentWorkflowId: string | null
  currentWorkflowName: string
  isDirty: boolean // Indica si hay cambios sin guardar
  
  // Workflows guardados
  savedWorkflows: SavedWorkflow[]
  
  // Acciones básicas de nodos y edges
  setNodes: (nodes: Node<NodeData>[]) => void
  setEdges: (edges: Edge[]) => void
  onNodesChange: (changes: any) => void
  onEdgesChange: (changes: any) => void
  onConnect: (connection: Connection) => void
  addNode: (node: Node<NodeData>) => void
  updateNode: (nodeId: string, data: Partial<NodeData>) => void
  deleteNode: (nodeId: string) => void
  selectNode: (node: Node<NodeData> | null) => void
  
  // Acciones de ejecución
  setExecuting: (executing: boolean) => void
  setExecutionId: (id: string | null) => void
  
  // Acciones de workflow
  clearWorkflow: () => void
  setWorkflowName: (name: string) => void
  
  // Guardar/Cargar workflows
  saveWorkflow: (name?: string, description?: string) => string
  loadWorkflow: (id: string) => void
  deleteWorkflow: (id: string) => void
  duplicateWorkflow: (id: string) => void
  
  // Importar/Exportar
  exportWorkflow: () => string
  importWorkflow: (json: string) => void
  
  // Plantillas
  applyTemplate: (template: WorkflowTemplate) => void
  
  // Utilidades
  markDirty: () => void
  markClean: () => void
}

export const useWorkflowStore = create<WorkflowState>(
  persist(
    (set, get) => ({
      // Estado inicial
      nodes: [],
      edges: [],
      selectedNode: null,
      isExecuting: false,
      executionId: null,
      currentWorkflowId: null,
      currentWorkflowName: 'Nuevo Workflow',
      isDirty: false,
      savedWorkflows: [],

      // Acciones básicas
      setNodes: (nodes) => set({ nodes, isDirty: true }),
      
      setEdges: (edges) => set({ edges, isDirty: true }),
      
      onNodesChange: (changes) => {
        set({
          nodes: applyNodeChanges(changes, get().nodes),
          isDirty: true,
        })
      },
      
      onEdgesChange: (changes) => {
        set({
          edges: applyEdgeChanges(changes, get().edges),
          isDirty: true,
        })
      },
      
      onConnect: (connection) => {
        set({
          edges: addEdge(connection, get().edges),
          isDirty: true,
        })
      },
      
      addNode: (node) => {
        set({
          nodes: [...get().nodes, node],
          isDirty: true,
        })
      },
      
      updateNode: (nodeId, data) => {
        set({
          nodes: get().nodes.map((node) =>
            node.id === nodeId
              ? { ...node, data: { ...node.data, ...data } }
              : node
          ),
          isDirty: true,
        })
      },
      
      deleteNode: (nodeId) => {
        set({
          nodes: get().nodes.filter((node) => node.id !== nodeId),
          edges: get().edges.filter(
            (edge) => edge.source !== nodeId && edge.target !== nodeId
          ),
          isDirty: true,
        })
      },
      
      selectNode: (node) => set({ selectedNode: node }),
      
      setExecuting: (executing) => set({ isExecuting: executing }),
      
      setExecutionId: (id) => set({ executionId: id }),
      
      clearWorkflow: () => set({ 
        nodes: [], 
        edges: [], 
        selectedNode: null,
        currentWorkflowId: null,
        currentWorkflowName: 'Nuevo Workflow',
        isDirty: false,
      }),
      
      setWorkflowName: (name) => set({ currentWorkflowName: name, isDirty: true }),
      
      // Guardar workflow
      saveWorkflow: (name, description) => {
        const state = get()
        const workflowId = state.currentWorkflowId || `workflow-${Date.now()}`
        const now = new Date().toISOString()
        
        const workflow: SavedWorkflow = {
          id: workflowId,
          name: name || state.currentWorkflowName,
          description,
          nodes: state.nodes,
          edges: state.edges,
          createdAt: state.savedWorkflows.find(w => w.id === workflowId)?.createdAt || now,
          updatedAt: now,
        }
        
        const existingIndex = state.savedWorkflows.findIndex(w => w.id === workflowId)
        const newWorkflows = existingIndex >= 0
          ? state.savedWorkflows.map((w, i) => i === existingIndex ? workflow : w)
          : [...state.savedWorkflows, workflow]
        
        set({
          savedWorkflows: newWorkflows,
          currentWorkflowId: workflowId,
          currentWorkflowName: workflow.name,
          isDirty: false,
        })
        
        return workflowId
      },
      
      // Cargar workflow
      loadWorkflow: (id) => {
        const workflow = get().savedWorkflows.find(w => w.id === id)
        if (workflow) {
          set({
            nodes: workflow.nodes,
            edges: workflow.edges,
            currentWorkflowId: workflow.id,
            currentWorkflowName: workflow.name,
            selectedNode: null,
            isDirty: false,
          })
        }
      },
      
      // Eliminar workflow
      deleteWorkflow: (id) => {
        set({
          savedWorkflows: get().savedWorkflows.filter(w => w.id !== id),
        })
        
        // Si es el workflow actual, limpiar
        if (get().currentWorkflowId === id) {
          get().clearWorkflow()
        }
      },
      
      // Duplicar workflow
      duplicateWorkflow: (id) => {
        const workflow = get().savedWorkflows.find(w => w.id === id)
        if (workflow) {
          const now = new Date().toISOString()
          const newWorkflow: SavedWorkflow = {
            ...workflow,
            id: `workflow-${Date.now()}`,
            name: `${workflow.name} (Copia)`,
            createdAt: now,
            updatedAt: now,
          }
          
          set({
            savedWorkflows: [...get().savedWorkflows, newWorkflow],
          })
        }
      },
      
      // Exportar workflow como JSON
      exportWorkflow: () => {
        const state = get()
        const workflow: Workflow = {
          name: state.currentWorkflowName,
          nodes: state.nodes.map(node => ({
            id: node.id,
            type: node.type,
            position: node.position,
            data: node.data,
          })),
          edges: state.edges.map(edge => ({
            id: edge.id,
            source: edge.source,
            target: edge.target,
            sourceHandle: edge.sourceHandle,
            targetHandle: edge.targetHandle,
            label: edge.label,
          })),
        }
        
        return JSON.stringify(workflow, null, 2)
      },
      
      // Importar workflow desde JSON
      importWorkflow: (json) => {
        try {
          const workflow: Workflow = JSON.parse(json)
          
          set({
            nodes: workflow.nodes as Node<NodeData>[],
            edges: workflow.edges as Edge[],
            currentWorkflowName: workflow.name,
            currentWorkflowId: null,
            selectedNode: null,
            isDirty: true,
          })
        } catch (error) {
          console.error('Error importando workflow:', error)
          throw new Error('JSON inválido')
        }
      },
      
      // Aplicar plantilla
      applyTemplate: (template) => {
        set({
          nodes: template.nodes as Node<NodeData>[],
          edges: template.edges as Edge[],
          currentWorkflowName: template.name,
          currentWorkflowId: null,
          selectedNode: null,
          isDirty: true,
        })
      },
      
      // Utilidades
      markDirty: () => set({ isDirty: true }),
      markClean: () => set({ isDirty: false }),
    }),
    {
      name: 'workflow-storage',
      partialize: (state) => ({
        savedWorkflows: state.savedWorkflows,
      }),
    }
  )
)
