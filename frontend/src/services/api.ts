import axios from 'axios'
import { Workflow } from '@/types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const workflowAPI = {
  execute: async (workflow: Workflow, inputData: any) => {
    const response = await api.post('/api/workflows/execute', {
      workflow,
      input_data: inputData,
    })
    return response.data
  },

  getExecution: async (executionId: string) => {
    const response = await api.get(`/api/workflows/executions/${executionId}`)
    return response.data
  },

  validate: async (workflow: Workflow) => {
    const response = await api.post('/api/workflows/validate', workflow)
    return response.data
  },
}

export const agentAPI = {
  getTypes: async () => {
    const response = await api.get('/api/agents/types')
    return response.data
  },

  execute: async (agentType: string, config: any, input: string) => {
    const response = await api.post('/api/agents/execute', {
      agent_type: agentType,
      config,
      input,
    })
    return response.data
  },
}

export const ragAPI = {
  getTypes: async () => {
    const response = await api.get('/api/rag/types')
    return response.data
  },

  index: async (ragType: string, collectionName: string, documents: any[]) => {
    const response = await api.post('/api/rag/index', {
      rag_type: ragType,
      collection_name: collectionName,
      documents,
    })
    return response.data
  },

  query: async (ragType: string, collectionName: string, query: string, topK: number = 5) => {
    const response = await api.post('/api/rag/query', {
      rag_type: ragType,
      collection_name: collectionName,
      query,
      top_k: topK,
    })
    return response.data
  },

  listCollections: async (ragType: string) => {
    const response = await api.get(`/api/rag/collections/${ragType}`)
    return response.data
  },
}

export const nodesAPI = {
  getTypes: async () => {
    const response = await api.get('/api/nodes/types')
    return response.data
  },
}

export default api
