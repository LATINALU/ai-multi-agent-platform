export enum NodeType {
  INPUT = 'input',
  OUTPUT = 'output',
  LLM_AGENT = 'llm_agent',
  RAG_AGENT = 'rag_agent',
  CODING_AGENT = 'coding_agent',
  RESEARCH_AGENT = 'research_agent',
  DATA_ANALYSIS_AGENT = 'data_analysis_agent',
  VALIDATION_AGENT = 'validation_agent',
  ROUTER = 'router',
  LOOP = 'loop',
  MERGE = 'merge',
  SPLIT = 'split',
  TRANSFORM = 'transform',
  FILTER = 'filter',
  AGGREGATE = 'aggregate',
  CACHE = 'cache',
  API = 'api',
  DATABASE = 'database',
  FILE = 'file',
  WEB_SCRAPER = 'web_scraper',
}

/**
 * CONFIGURACIÓN DE DATOS DEL NODO
 * Cada nodo tiene configuración específica según su tipo
 * - API keys y endpoints para agentes IA
 * - Límites de tokens por ejecución
 * - Modelos seleccionados y habilitados
 * - Configuraciones personalizadas por tipo de nodo
 */
export interface NodeData {
  label: string
  type: NodeType
  config: NodeConfig
  status?: 'idle' | 'running' | 'completed' | 'failed'
  output?: any
  tokenUsage?: TokenUsage
  lastExecuted?: string
}

export interface WorkflowNode {
  id: string
  type: string
  position: { x: number; y: number }
  data: NodeData
}

export interface WorkflowEdge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
  label?: string
}

export interface Workflow {
  id?: string
  name: string
  description?: string
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
}

export interface ExecutionUpdate {
  type: 'execution_started' | 'node_started' | 'node_completed' | 'execution_completed' | 'execution_failed'
  execution_id: string
  node_id?: string
  node_label?: string
  output?: any
  error?: string
}

export interface NodeTypeInfo {
  type: NodeType
  name: string
  description: string
  color: string
  icon: string
  category: string
  gradient?: string
  borderColor?: string
}

/**
 * CONFIGURACIÓN ESPECÍFICA POR TIPO DE NODO
 * Cada tipo de nodo tiene sus propias opciones de configuración
 */
export interface NodeConfig {
  // Configuración General (todos los nodos)
  timeout?: number
  retries?: number
  cacheEnabled?: boolean
  
  // Configuración para Agentes de IA (LLM_AGENT, RAG_AGENT, CODING_AGENT, RESEARCH_AGENT, DATA_ANALYSIS_AGENT, VALIDATION_AGENT)
  apiProvider?: 'openai' | 'anthropic' | 'google' | 'azure' | 'huggingface' | 'cohere' | 'custom'
  apiKey?: string
  apiEndpoint?: string
  model?: string
  maxTokens?: number
  temperature?: number
  topP?: number
  frequencyPenalty?: number
  presencePenalty?: number
  systemPrompt?: string
  userPrompt?: string
  taskTemplate?: string
  
  // Configuración RAG (solo RAG_AGENT)
  ragCollection?: string
  ragTopK?: number
  ragThreshold?: number
  
  // Configuración de Lógica (ROUTER, LOOP, MERGE, SPLIT, TRANSFORM, FILTER, AGGREGATE)
  condition?: string
  loopCount?: number
  splitStrategy?: 'parallel' | 'sequential'
  transformType?: 'map' | 'filter' | 'reduce' | 'format'
  filterCondition?: string
  aggregateFunction?: 'sum' | 'avg' | 'count' | 'min' | 'max'
  
  // Configuración de Integración (API, DATABASE, FILE, WEB_SCRAPER)
  webhookUrl?: string
  databaseConnection?: string
  fileFormat?: 'pdf' | 'docx' | 'txt' | 'csv' | 'json'
  scrapingUrl?: string
  scrapingSelector?: string
  
  // Configuración Personalizada
  [key: string]: any
}

/**
 * SEGUIMIENTO DE USO DE TOKENS
 * Rastrea el consumo de tokens por nodo y workflow
 */
export interface TokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
  cost?: number
  timestamp: string
}

/**
 * CONFIGURACIÓN DE API PROVIDER
 * Gestiona las claves API y modelos disponibles
 */
export interface APIProvider {
  id: string
  name: string
  type: 'openai' | 'anthropic' | 'google' | 'azure' | 'huggingface' | 'cohere' | 'custom'
  apiKey: string
  endpoint?: string
  models: AIModel[]
  isActive: boolean
  createdAt: string
  lastVerified?: string
}

/**
 * MODELO DE IA DISPONIBLE
 * Información sobre modelos disponibles en cada provider
 */
export interface AIModel {
  id: string
  name: string
  displayName: string
  provider: string
  maxTokens: number
  costPer1kTokens: {
    input: number
    output: number
  }
  capabilities: string[]
  isEnabled: boolean
  isAvailable: boolean
}

/**
 * CONFIGURACIÓN DE SERVICIOS DE IA COMUNES
 * Pre-configuraciones para servicios populares
 */
export interface AIServiceConfig {
  openai: {
    models: string[]
    defaultModel: string
    maxTokens: number
    temperature: number
  }
  anthropic: {
    models: string[]
    defaultModel: string
    maxTokens: number
    temperature: number
  }
  google: {
    models: string[]
    defaultModel: string
    maxTokens: number
    temperature: number
  }
  azure: {
    deploymentName: string
    apiVersion: string
    endpoint: string
  }
  huggingface: {
    models: string[]
    defaultModel: string
    task: 'text-generation' | 'text2text-generation' | 'summarization'
  }
  cohere: {
    models: string[]
    defaultModel: string
    maxTokens: number
    temperature: number
  }
}

/**
 * PLANTILLA DE WORKFLOW
 * Workflows predefinidos para tareas comunes
 */
export interface WorkflowTemplate {
  id: string
  name: string
  description: string
  category: string
  icon: string
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  thumbnail?: string
  tags: string[]
  usageCount: number
  rating?: number
}

/**
 * TAREA COMÚN PREDEFINIDA
 * Tareas frecuentes para configuración rápida
 */
export interface CommonTask {
  id: string
  name: string
  description: string
  prompt: string
  category: string
  nodeTypes: NodeType[]
  estimatedTokens: number
}

/**
 * CONFIGURACIÓN GLOBAL DE LA APP
 * Configuraciones que persisten entre sesiones
 */
export interface AppSettings {
  apiProviders: APIProvider[]
  defaultModel: string
  defaultTokenLimit: number
  autoSave: boolean
  theme: 'light' | 'dark' | 'auto'
  showTokenUsage: boolean
  showCosts: boolean
  connectionAnimations: boolean
  gridSnap: boolean
  gridSize: number
}

/**
 * ESTADÍSTICAS DE USO
 * Métricas de uso de la aplicación
 */
export interface UsageStats {
  totalWorkflows: number
  totalExecutions: number
  totalTokensUsed: number
  totalCost: number
  mostUsedNodes: { type: NodeType; count: number }[]
  averageExecutionTime: number
}
