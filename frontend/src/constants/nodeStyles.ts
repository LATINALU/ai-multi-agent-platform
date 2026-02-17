/**
 * ESTILOS VISUALES DE NODOS - DISEÑO UI/UX PROFESIONAL
 * 
 * Sistema de diseño con colores vibrantes y gradientes modernos
 * Cada tipo de nodo tiene su propia identidad visual única
 * 
 * PALETA DE COLORES:
 * - Agentes IA: Gradientes púrpura/azul (inteligencia)
 * - Lógica: Gradientes naranja/rojo (control de flujo)
 * - Datos: Gradientes verde/esmeralda (procesamiento)
 * - Integración: Gradientes cyan/azul (conectividad)
 * - Input/Output: Gradientes gris/slate (entrada/salida)
 * 
 * CARACTERÍSTICAS VISUALES:
 * - Gradientes suaves para profundidad
 * - Bordes brillantes para destacar
 * - Sombras para elevación
 * - Iconos Lucide para claridad
 * - Animaciones en hover
 */

import { NodeType } from '@/types'

export interface NodeStyle {
  type: NodeType
  name: string
  description: string
  category: string
  icon: string
  
  // Colores principales
  backgroundColor: string
  gradient: string
  borderColor: string
  textColor: string
  
  // Colores de estado
  idleColor: string
  runningColor: string
  completedColor: string
  failedColor: string
  
  // Estilos de conexión
  handleColor: string
  connectionColor: string
  connectionWidth: number
  
  // Animaciones
  glowColor: string
  pulseAnimation: boolean
}

/**
 * CONFIGURACIÓN COMPLETA DE ESTILOS POR TIPO DE NODO
 * Cada nodo tiene su identidad visual única y memorable
 */
export const NODE_STYLES: Record<NodeType, NodeStyle> = {
  // ============================================
  // NODOS DE ENTRADA/SALIDA
  // ============================================
  [NodeType.INPUT]: {
    type: NodeType.INPUT,
    name: 'Input',
    description: 'Punto de entrada de datos al workflow',
    category: 'Input/Output',
    icon: 'ArrowDownCircle',
    backgroundColor: '#f8fafc',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderColor: '#8b5cf6',
    textColor: '#1e293b',
    idleColor: '#cbd5e1',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#8b5cf6',
    connectionColor: '#8b5cf6',
    connectionWidth: 2,
    glowColor: '#8b5cf6',
    pulseAnimation: false,
  },
  
  [NodeType.OUTPUT]: {
    type: NodeType.OUTPUT,
    name: 'Output',
    description: 'Punto de salida de resultados del workflow',
    category: 'Input/Output',
    icon: 'ArrowUpCircle',
    backgroundColor: '#f8fafc',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    borderColor: '#ec4899',
    textColor: '#1e293b',
    idleColor: '#cbd5e1',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#ec4899',
    connectionColor: '#ec4899',
    connectionWidth: 2,
    glowColor: '#ec4899',
    pulseAnimation: false,
  },

  // ============================================
  // AGENTES DE IA - Gradientes Púrpura/Azul
  // ============================================
  [NodeType.LLM_AGENT]: {
    type: NodeType.LLM_AGENT,
    name: 'LLM Agent',
    description: 'Agente de lenguaje general con GPT/Claude',
    category: 'AI Agents',
    icon: 'Bot',
    backgroundColor: '#faf5ff',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderColor: '#a855f7',
    textColor: '#581c87',
    idleColor: '#e9d5ff',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#a855f7',
    connectionColor: '#a855f7',
    connectionWidth: 3,
    glowColor: '#a855f7',
    pulseAnimation: true,
  },

  [NodeType.RAG_AGENT]: {
    type: NodeType.RAG_AGENT,
    name: 'RAG Agent',
    description: 'Agente con recuperación de documentos',
    category: 'AI Agents',
    icon: 'Brain',
    backgroundColor: '#faf5ff',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderColor: '#9333ea',
    textColor: '#581c87',
    idleColor: '#e9d5ff',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#9333ea',
    connectionColor: '#9333ea',
    connectionWidth: 3,
    glowColor: '#9333ea',
    pulseAnimation: true,
  },

  [NodeType.CODING_AGENT]: {
    type: NodeType.CODING_AGENT,
    name: 'Coding Agent',
    description: 'Asistente especializado en programación',
    category: 'AI Agents',
    icon: 'Code',
    backgroundColor: '#eff6ff',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    borderColor: '#3b82f6',
    textColor: '#1e3a8a',
    idleColor: '#dbeafe',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#3b82f6',
    connectionColor: '#3b82f6',
    connectionWidth: 3,
    glowColor: '#3b82f6',
    pulseAnimation: true,
  },

  [NodeType.RESEARCH_AGENT]: {
    type: NodeType.RESEARCH_AGENT,
    name: 'Research Agent',
    description: 'Investigación y síntesis de información',
    category: 'AI Agents',
    icon: 'Search',
    backgroundColor: '#f0f9ff',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    borderColor: '#06b6d4',
    textColor: '#164e63',
    idleColor: '#cffafe',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#06b6d4',
    connectionColor: '#06b6d4',
    connectionWidth: 3,
    glowColor: '#06b6d4',
    pulseAnimation: true,
  },

  [NodeType.DATA_ANALYSIS_AGENT]: {
    type: NodeType.DATA_ANALYSIS_AGENT,
    name: 'Data Analysis Agent',
    description: 'Análisis de datos y estadísticas',
    category: 'AI Agents',
    icon: 'BarChart',
    backgroundColor: '#f0fdfa',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    borderColor: '#14b8a6',
    textColor: '#134e4a',
    idleColor: '#ccfbf1',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#14b8a6',
    connectionColor: '#14b8a6',
    connectionWidth: 3,
    glowColor: '#14b8a6',
    pulseAnimation: true,
  },

  [NodeType.VALIDATION_AGENT]: {
    type: NodeType.VALIDATION_AGENT,
    name: 'Validation Agent',
    description: 'Validación de calidad y QA',
    category: 'AI Agents',
    icon: 'CheckSquare',
    backgroundColor: '#fefce8',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    borderColor: '#eab308',
    textColor: '#713f12',
    idleColor: '#fef3c7',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#eab308',
    connectionColor: '#eab308',
    connectionWidth: 3,
    glowColor: '#eab308',
    pulseAnimation: true,
  },

  // ============================================
  // NODOS DE LÓGICA - Gradientes Naranja/Rojo
  // ============================================
  [NodeType.ROUTER]: {
    type: NodeType.ROUTER,
    name: 'Router',
    description: 'Enruta flujo según condiciones',
    category: 'Logic Nodes',
    icon: 'GitBranch',
    backgroundColor: '#fff7ed',
    gradient: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
    borderColor: '#f97316',
    textColor: '#7c2d12',
    idleColor: '#fed7aa',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#f97316',
    connectionColor: '#f97316',
    connectionWidth: 2,
    glowColor: '#f97316',
    pulseAnimation: false,
  },

  [NodeType.LOOP]: {
    type: NodeType.LOOP,
    name: 'Loop',
    description: 'Repite operaciones múltiples veces',
    category: 'Logic Nodes',
    icon: 'Repeat',
    backgroundColor: '#fff7ed',
    gradient: 'linear-gradient(135deg, #ff6a00 0%, #ee0979 100%)',
    borderColor: '#ea580c',
    textColor: '#7c2d12',
    idleColor: '#fed7aa',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#ea580c',
    connectionColor: '#ea580c',
    connectionWidth: 2,
    glowColor: '#ea580c',
    pulseAnimation: false,
  },

  [NodeType.MERGE]: {
    type: NodeType.MERGE,
    name: 'Merge',
    description: 'Combina múltiples flujos en uno',
    category: 'Logic Nodes',
    icon: 'Merge',
    backgroundColor: '#fef2f2',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    borderColor: '#ef4444',
    textColor: '#7f1d1d',
    idleColor: '#fecaca',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#ef4444',
    connectionColor: '#ef4444',
    connectionWidth: 2,
    glowColor: '#ef4444',
    pulseAnimation: false,
  },

  [NodeType.SPLIT]: {
    type: NodeType.SPLIT,
    name: 'Split',
    description: 'Divide flujo en múltiples ramas',
    category: 'Logic Nodes',
    icon: 'Split',
    backgroundColor: '#fef2f2',
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
    borderColor: '#dc2626',
    textColor: '#7f1d1d',
    idleColor: '#fecaca',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#dc2626',
    connectionColor: '#dc2626',
    connectionWidth: 2,
    glowColor: '#dc2626',
    pulseAnimation: false,
  },

  // ============================================
  // NODOS DE DATOS - Gradientes Verde/Esmeralda
  // ============================================
  [NodeType.TRANSFORM]: {
    type: NodeType.TRANSFORM,
    name: 'Transform',
    description: 'Transforma y mapea datos',
    category: 'Data Nodes',
    icon: 'Zap',
    backgroundColor: '#f0fdf4',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    borderColor: '#22c55e',
    textColor: '#14532d',
    idleColor: '#bbf7d0',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#22c55e',
    connectionColor: '#22c55e',
    connectionWidth: 2,
    glowColor: '#22c55e',
    pulseAnimation: false,
  },

  [NodeType.FILTER]: {
    type: NodeType.FILTER,
    name: 'Filter',
    description: 'Filtra datos según criterios',
    category: 'Data Nodes',
    icon: 'Filter',
    backgroundColor: '#f0fdf4',
    gradient: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
    borderColor: '#16a34a',
    textColor: '#14532d',
    idleColor: '#bbf7d0',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#16a34a',
    connectionColor: '#16a34a',
    connectionWidth: 2,
    glowColor: '#16a34a',
    pulseAnimation: false,
  },

  [NodeType.AGGREGATE]: {
    type: NodeType.AGGREGATE,
    name: 'Aggregate',
    description: 'Agrega y resume datos',
    category: 'Data Nodes',
    icon: 'Layers',
    backgroundColor: '#ecfdf5',
    gradient: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',
    borderColor: '#059669',
    textColor: '#064e3b',
    idleColor: '#a7f3d0',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#059669',
    connectionColor: '#059669',
    connectionWidth: 2,
    glowColor: '#059669',
    pulseAnimation: false,
  },

  [NodeType.CACHE]: {
    type: NodeType.CACHE,
    name: 'Cache',
    description: 'Cachea resultados para reutilización',
    category: 'Data Nodes',
    icon: 'Database',
    backgroundColor: '#ecfdf5',
    gradient: 'linear-gradient(135deg, #02aab0 0%, #00cdac 100%)',
    borderColor: '#10b981',
    textColor: '#064e3b',
    idleColor: '#a7f3d0',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#10b981',
    connectionColor: '#10b981',
    connectionWidth: 2,
    glowColor: '#10b981',
    pulseAnimation: false,
  },

  // ============================================
  // NODOS DE INTEGRACIÓN - Gradientes Cyan/Azul
  // ============================================
  [NodeType.API]: {
    type: NodeType.API,
    name: 'API Call',
    description: 'Llama a APIs externas',
    category: 'Integration Nodes',
    icon: 'Globe',
    backgroundColor: '#f0f9ff',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    borderColor: '#0ea5e9',
    textColor: '#0c4a6e',
    idleColor: '#bae6fd',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#0ea5e9',
    connectionColor: '#0ea5e9',
    connectionWidth: 2,
    glowColor: '#0ea5e9',
    pulseAnimation: false,
  },

  [NodeType.DATABASE]: {
    type: NodeType.DATABASE,
    name: 'Database',
    description: 'Consulta bases de datos',
    category: 'Integration Nodes',
    icon: 'Database',
    backgroundColor: '#eff6ff',
    gradient: 'linear-gradient(135deg, #2e3192 0%, #1bffff 100%)',
    borderColor: '#3b82f6',
    textColor: '#1e3a8a',
    idleColor: '#dbeafe',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#3b82f6',
    connectionColor: '#3b82f6',
    connectionWidth: 2,
    glowColor: '#3b82f6',
    pulseAnimation: false,
  },

  [NodeType.FILE]: {
    type: NodeType.FILE,
    name: 'File Operations',
    description: 'Lee y escribe archivos',
    category: 'Integration Nodes',
    icon: 'FileText',
    backgroundColor: '#eff6ff',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderColor: '#6366f1',
    textColor: '#312e81',
    idleColor: '#e0e7ff',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#6366f1',
    connectionColor: '#6366f1',
    connectionWidth: 2,
    glowColor: '#6366f1',
    pulseAnimation: false,
  },

  [NodeType.WEB_SCRAPER]: {
    type: NodeType.WEB_SCRAPER,
    name: 'Web Scraper',
    description: 'Extrae datos de sitios web',
    category: 'Integration Nodes',
    icon: 'Globe',
    backgroundColor: '#f5f3ff',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    borderColor: '#8b5cf6',
    textColor: '#4c1d95',
    idleColor: '#ddd6fe',
    runningColor: '#fbbf24',
    completedColor: '#10b981',
    failedColor: '#ef4444',
    handleColor: '#8b5cf6',
    connectionColor: '#8b5cf6',
    connectionWidth: 2,
    glowColor: '#8b5cf6',
    pulseAnimation: false,
  },
}

/**
 * ESTILOS DE CONEXIONES REUTILIZABLES
 * Conexiones que pueden ser reutilizadas tienen estilos especiales
 */
export const CONNECTION_STYLES = {
  default: {
    stroke: '#94a3b8',
    strokeWidth: 2,
    animated: false,
  },
  active: {
    stroke: '#3b82f6',
    strokeWidth: 3,
    animated: true,
  },
  reusable: {
    stroke: '#10b981',
    strokeWidth: 3,
    animated: true,
    strokeDasharray: '5,5',
  },
  error: {
    stroke: '#ef4444',
    strokeWidth: 3,
    animated: false,
  },
}

/**
 * HELPER: Obtener estilo de nodo por tipo
 */
export const getNodeStyle = (type: NodeType): NodeStyle => {
  return NODE_STYLES[type]
}

/**
 * HELPER: Obtener color de categoría
 */
export const getCategoryColor = (category: string): string => {
  const categoryColors: Record<string, string> = {
    'Input/Output': '#8b5cf6',
    'AI Agents': '#a855f7',
    'Logic Nodes': '#f97316',
    'Data Nodes': '#22c55e',
    'Integration Nodes': '#0ea5e9',
  }
  return categoryColors[category] || '#64748b'
}
