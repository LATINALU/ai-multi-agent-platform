/**
 * PLANTILLAS DE WORKFLOWS PREDEFINIDAS
 * 
 * Workflows completos listos para usar en tareas comunes
 * Los usuarios pueden importar estas plantillas y personalizarlas
 * 
 * CATEGORÍAS:
 * - Generación de Contenido
 * - Análisis de Datos
 * - Automatización de Código
 * - Investigación y Síntesis
 * - Procesamiento de Documentos
 * - Integración de APIs
 */

import { WorkflowTemplate, NodeType } from '@/types'

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  // ============================================
  // GENERACIÓN DE CONTENIDO
  // ============================================
  {
    id: 'blog-post-generator',
    name: 'Generador de Artículos de Blog',
    description: 'Workflow completo para generar artículos de blog con investigación, escritura y validación',
    category: 'Generación de Contenido',
    icon: 'FileText',
    thumbnail: '/templates/blog-generator.png',
    tags: ['contenido', 'blog', 'escritura', 'seo'],
    usageCount: 0,
    rating: 4.8,
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 200 },
        data: {
          label: 'Tema del Blog',
          type: NodeType.INPUT,
          config: {},
        },
      },
      {
        id: 'research-1',
        type: 'custom',
        position: { x: 300, y: 200 },
        data: {
          label: 'Investigar Tema',
          type: NodeType.RESEARCH_AGENT,
          config: {
            taskTemplate: 'research-topic',
            maxTokens: 2000,
          },
        },
      },
      {
        id: 'llm-1',
        type: 'custom',
        position: { x: 500, y: 200 },
        data: {
          label: 'Escribir Artículo',
          type: NodeType.LLM_AGENT,
          config: {
            taskTemplate: 'generate-blog-post',
            maxTokens: 3000,
          },
        },
      },
      {
        id: 'validation-1',
        type: 'custom',
        position: { x: 700, y: 200 },
        data: {
          label: 'Validar Calidad',
          type: NodeType.VALIDATION_AGENT,
          config: {
            taskTemplate: 'validate-content',
            maxTokens: 500,
          },
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 900, y: 200 },
        data: {
          label: 'Artículo Final',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'research-1' },
      { id: 'e2-3', source: 'research-1', target: 'llm-1' },
      { id: 'e3-4', source: 'llm-1', target: 'validation-1' },
      { id: 'e4-5', source: 'validation-1', target: 'output-1' },
    ],
  },

  {
    id: 'social-media-campaign',
    name: 'Campaña de Redes Sociales',
    description: 'Genera contenido para múltiples plataformas sociales simultáneamente',
    category: 'Generación de Contenido',
    icon: 'Share2',
    thumbnail: '/templates/social-campaign.png',
    tags: ['social media', 'marketing', 'contenido'],
    usageCount: 0,
    rating: 4.6,
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 300 },
        data: {
          label: 'Tema de Campaña',
          type: NodeType.INPUT,
          config: {},
        },
      },
      {
        id: 'split-1',
        type: 'custom',
        position: { x: 300, y: 300 },
        data: {
          label: 'Dividir por Plataforma',
          type: NodeType.SPLIT,
          config: { splitStrategy: 'parallel' },
        },
      },
      {
        id: 'llm-twitter',
        type: 'custom',
        position: { x: 500, y: 150 },
        data: {
          label: 'Post Twitter',
          type: NodeType.LLM_AGENT,
          config: { maxTokens: 200 },
        },
      },
      {
        id: 'llm-linkedin',
        type: 'custom',
        position: { x: 500, y: 300 },
        data: {
          label: 'Post LinkedIn',
          type: NodeType.LLM_AGENT,
          config: { maxTokens: 500 },
        },
      },
      {
        id: 'llm-instagram',
        type: 'custom',
        position: { x: 500, y: 450 },
        data: {
          label: 'Post Instagram',
          type: NodeType.LLM_AGENT,
          config: { maxTokens: 300 },
        },
      },
      {
        id: 'merge-1',
        type: 'custom',
        position: { x: 700, y: 300 },
        data: {
          label: 'Combinar Posts',
          type: NodeType.MERGE,
          config: {},
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 900, y: 300 },
        data: {
          label: 'Campaña Completa',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'split-1' },
      { id: 'e2-3', source: 'split-1', target: 'llm-twitter' },
      { id: 'e2-4', source: 'split-1', target: 'llm-linkedin' },
      { id: 'e2-5', source: 'split-1', target: 'llm-instagram' },
      { id: 'e3-6', source: 'llm-twitter', target: 'merge-1' },
      { id: 'e4-6', source: 'llm-linkedin', target: 'merge-1' },
      { id: 'e5-6', source: 'llm-instagram', target: 'merge-1' },
      { id: 'e6-7', source: 'merge-1', target: 'output-1' },
    ],
  },

  // ============================================
  // ANÁLISIS DE DATOS
  // ============================================
  {
    id: 'data-analysis-pipeline',
    name: 'Pipeline de Análisis de Datos',
    description: 'Limpia, analiza y genera insights de datos',
    category: 'Análisis de Datos',
    icon: 'BarChart',
    thumbnail: '/templates/data-analysis.png',
    tags: ['datos', 'análisis', 'insights'],
    usageCount: 0,
    rating: 4.9,
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 250 },
        data: {
          label: 'Datos Crudos',
          type: NodeType.INPUT,
          config: {},
        },
      },
      {
        id: 'filter-1',
        type: 'custom',
        position: { x: 300, y: 250 },
        data: {
          label: 'Limpiar Datos',
          type: NodeType.FILTER,
          config: {},
        },
      },
      {
        id: 'transform-1',
        type: 'custom',
        position: { x: 500, y: 250 },
        data: {
          label: 'Transformar',
          type: NodeType.TRANSFORM,
          config: {},
        },
      },
      {
        id: 'analysis-1',
        type: 'custom',
        position: { x: 700, y: 250 },
        data: {
          label: 'Analizar',
          type: NodeType.DATA_ANALYSIS_AGENT,
          config: {
            taskTemplate: 'analyze-trends',
            maxTokens: 1500,
          },
        },
      },
      {
        id: 'aggregate-1',
        type: 'custom',
        position: { x: 900, y: 250 },
        data: {
          label: 'Resumir Insights',
          type: NodeType.AGGREGATE,
          config: {},
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 1100, y: 250 },
        data: {
          label: 'Reporte Final',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'filter-1' },
      { id: 'e2-3', source: 'filter-1', target: 'transform-1' },
      { id: 'e3-4', source: 'transform-1', target: 'analysis-1' },
      { id: 'e4-5', source: 'analysis-1', target: 'aggregate-1' },
      { id: 'e5-6', source: 'aggregate-1', target: 'output-1' },
    ],
  },

  // ============================================
  // AUTOMATIZACIÓN DE CÓDIGO
  // ============================================
  {
    id: 'code-review-automation',
    name: 'Revisión Automática de Código',
    description: 'Revisa código, encuentra bugs, optimiza y genera tests',
    category: 'Automatización de Código',
    icon: 'Code',
    thumbnail: '/templates/code-review.png',
    tags: ['código', 'qa', 'testing', 'optimización'],
    usageCount: 0,
    rating: 4.7,
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 300 },
        data: {
          label: 'Código a Revisar',
          type: NodeType.INPUT,
          config: {},
        },
      },
      {
        id: 'split-1',
        type: 'custom',
        position: { x: 300, y: 300 },
        data: {
          label: 'Dividir Análisis',
          type: NodeType.SPLIT,
          config: { splitStrategy: 'parallel' },
        },
      },
      {
        id: 'coding-debug',
        type: 'custom',
        position: { x: 500, y: 150 },
        data: {
          label: 'Encontrar Bugs',
          type: NodeType.CODING_AGENT,
          config: {
            taskTemplate: 'debug-code',
            maxTokens: 1000,
          },
        },
      },
      {
        id: 'coding-optimize',
        type: 'custom',
        position: { x: 500, y: 300 },
        data: {
          label: 'Optimizar',
          type: NodeType.CODING_AGENT,
          config: {
            taskTemplate: 'optimize-code',
            maxTokens: 1000,
          },
        },
      },
      {
        id: 'coding-tests',
        type: 'custom',
        position: { x: 500, y: 450 },
        data: {
          label: 'Generar Tests',
          type: NodeType.CODING_AGENT,
          config: {
            taskTemplate: 'write-tests',
            maxTokens: 800,
          },
        },
      },
      {
        id: 'merge-1',
        type: 'custom',
        position: { x: 700, y: 300 },
        data: {
          label: 'Combinar Resultados',
          type: NodeType.MERGE,
          config: {},
        },
      },
      {
        id: 'validation-1',
        type: 'custom',
        position: { x: 900, y: 300 },
        data: {
          label: 'Validar Calidad',
          type: NodeType.VALIDATION_AGENT,
          config: { maxTokens: 500 },
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 1100, y: 300 },
        data: {
          label: 'Reporte de Revisión',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'split-1' },
      { id: 'e2-3', source: 'split-1', target: 'coding-debug' },
      { id: 'e2-4', source: 'split-1', target: 'coding-optimize' },
      { id: 'e2-5', source: 'split-1', target: 'coding-tests' },
      { id: 'e3-6', source: 'coding-debug', target: 'merge-1' },
      { id: 'e4-6', source: 'coding-optimize', target: 'merge-1' },
      { id: 'e5-6', source: 'coding-tests', target: 'merge-1' },
      { id: 'e6-7', source: 'merge-1', target: 'validation-1' },
      { id: 'e7-8', source: 'validation-1', target: 'output-1' },
    ],
  },

  // ============================================
  // INVESTIGACIÓN Y SÍNTESIS
  // ============================================
  {
    id: 'research-synthesis',
    name: 'Investigación y Síntesis',
    description: 'Investiga múltiples fuentes y sintetiza información',
    category: 'Investigación y Síntesis',
    icon: 'Search',
    thumbnail: '/templates/research.png',
    tags: ['investigación', 'análisis', 'síntesis'],
    usageCount: 0,
    rating: 4.8,
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 300 },
        data: {
          label: 'Pregunta de Investigación',
          type: NodeType.INPUT,
          config: {},
        },
      },
      {
        id: 'research-1',
        type: 'custom',
        position: { x: 300, y: 300 },
        data: {
          label: 'Investigar',
          type: NodeType.RESEARCH_AGENT,
          config: {
            taskTemplate: 'research-topic',
            maxTokens: 2000,
          },
        },
      },
      {
        id: 'rag-1',
        type: 'custom',
        position: { x: 500, y: 300 },
        data: {
          label: 'Consultar Base de Conocimiento',
          type: NodeType.RAG_AGENT,
          config: {
            ragTopK: 5,
            maxTokens: 1500,
          },
        },
      },
      {
        id: 'analysis-1',
        type: 'custom',
        position: { x: 700, y: 300 },
        data: {
          label: 'Analizar Fuentes',
          type: NodeType.DATA_ANALYSIS_AGENT,
          config: {
            taskTemplate: 'compare-data',
            maxTokens: 1000,
          },
        },
      },
      {
        id: 'llm-1',
        type: 'custom',
        position: { x: 900, y: 300 },
        data: {
          label: 'Sintetizar',
          type: NodeType.LLM_AGENT,
          config: { maxTokens: 2000 },
        },
      },
      {
        id: 'validation-1',
        type: 'custom',
        position: { x: 1100, y: 300 },
        data: {
          label: 'Verificar Hechos',
          type: NodeType.VALIDATION_AGENT,
          config: {
            taskTemplate: 'fact-check',
            maxTokens: 800,
          },
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 1300, y: 300 },
        data: {
          label: 'Reporte de Investigación',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'research-1' },
      { id: 'e2-3', source: 'research-1', target: 'rag-1' },
      { id: 'e3-4', source: 'rag-1', target: 'analysis-1' },
      { id: 'e4-5', source: 'analysis-1', target: 'llm-1' },
      { id: 'e5-6', source: 'llm-1', target: 'validation-1' },
      { id: 'e6-7', source: 'validation-1', target: 'output-1' },
    ],
  },

  // ============================================
  // PROCESAMIENTO DE DOCUMENTOS
  // ============================================
  {
    id: 'document-processor',
    name: 'Procesador de Documentos',
    description: 'Lee, extrae, transforma y analiza documentos',
    category: 'Procesamiento de Documentos',
    icon: 'FileText',
    thumbnail: '/templates/doc-processor.png',
    tags: ['documentos', 'extracción', 'análisis'],
    usageCount: 0,
    rating: 4.5,
    nodes: [
      {
        id: 'file-1',
        type: 'custom',
        position: { x: 100, y: 250 },
        data: {
          label: 'Leer Documento',
          type: NodeType.FILE,
          config: { fileFormat: 'pdf' },
        },
      },
      {
        id: 'transform-1',
        type: 'custom',
        position: { x: 300, y: 250 },
        data: {
          label: 'Extraer Entidades',
          type: NodeType.TRANSFORM,
          config: {
            taskTemplate: 'extract-entities',
          },
        },
      },
      {
        id: 'analysis-1',
        type: 'custom',
        position: { x: 500, y: 250 },
        data: {
          label: 'Analizar Contenido',
          type: NodeType.DATA_ANALYSIS_AGENT,
          config: {
            taskTemplate: 'summarize-data',
            maxTokens: 1000,
          },
        },
      },
      {
        id: 'llm-1',
        type: 'custom',
        position: { x: 700, y: 250 },
        data: {
          label: 'Generar Resumen',
          type: NodeType.LLM_AGENT,
          config: { maxTokens: 800 },
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 900, y: 250 },
        data: {
          label: 'Documento Procesado',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'file-1', target: 'transform-1' },
      { id: 'e2-3', source: 'transform-1', target: 'analysis-1' },
      { id: 'e3-4', source: 'analysis-1', target: 'llm-1' },
      { id: 'e4-5', source: 'llm-1', target: 'output-1' },
    ],
  },

  // ============================================
  // INTEGRACIÓN DE APIs
  // ============================================
  {
    id: 'api-data-enrichment',
    name: 'Enriquecimiento de Datos con APIs',
    description: 'Consulta múltiples APIs y enriquece datos',
    category: 'Integración de APIs',
    icon: 'Globe',
    thumbnail: '/templates/api-integration.png',
    tags: ['api', 'integración', 'datos'],
    usageCount: 0,
    rating: 4.6,
    nodes: [
      {
        id: 'input-1',
        type: 'custom',
        position: { x: 100, y: 300 },
        data: {
          label: 'Datos Base',
          type: NodeType.INPUT,
          config: {},
        },
      },
      {
        id: 'split-1',
        type: 'custom',
        position: { x: 300, y: 300 },
        data: {
          label: 'Dividir Consultas',
          type: NodeType.SPLIT,
          config: { splitStrategy: 'parallel' },
        },
      },
      {
        id: 'api-1',
        type: 'custom',
        position: { x: 500, y: 150 },
        data: {
          label: 'API 1',
          type: NodeType.API,
          config: {},
        },
      },
      {
        id: 'api-2',
        type: 'custom',
        position: { x: 500, y: 300 },
        data: {
          label: 'API 2',
          type: NodeType.API,
          config: {},
        },
      },
      {
        id: 'api-3',
        type: 'custom',
        position: { x: 500, y: 450 },
        data: {
          label: 'API 3',
          type: NodeType.API,
          config: {},
        },
      },
      {
        id: 'merge-1',
        type: 'custom',
        position: { x: 700, y: 300 },
        data: {
          label: 'Combinar Datos',
          type: NodeType.MERGE,
          config: {},
        },
      },
      {
        id: 'transform-1',
        type: 'custom',
        position: { x: 900, y: 300 },
        data: {
          label: 'Normalizar',
          type: NodeType.TRANSFORM,
          config: {},
        },
      },
      {
        id: 'cache-1',
        type: 'custom',
        position: { x: 1100, y: 300 },
        data: {
          label: 'Cachear Resultados',
          type: NodeType.CACHE,
          config: { cacheEnabled: true },
        },
      },
      {
        id: 'output-1',
        type: 'custom',
        position: { x: 1300, y: 300 },
        data: {
          label: 'Datos Enriquecidos',
          type: NodeType.OUTPUT,
          config: {},
        },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'input-1', target: 'split-1' },
      { id: 'e2-3', source: 'split-1', target: 'api-1' },
      { id: 'e2-4', source: 'split-1', target: 'api-2' },
      { id: 'e2-5', source: 'split-1', target: 'api-3' },
      { id: 'e3-6', source: 'api-1', target: 'merge-1' },
      { id: 'e4-6', source: 'api-2', target: 'merge-1' },
      { id: 'e5-6', source: 'api-3', target: 'merge-1' },
      { id: 'e6-7', source: 'merge-1', target: 'transform-1' },
      { id: 'e7-8', source: 'transform-1', target: 'cache-1' },
      { id: 'e8-9', source: 'cache-1', target: 'output-1' },
    ],
  },
]

/**
 * HELPER: Obtener plantillas por categoría
 */
export const getTemplatesByCategory = (category: string): WorkflowTemplate[] => {
  return WORKFLOW_TEMPLATES.filter(template => template.category === category)
}

/**
 * HELPER: Obtener categorías únicas
 */
export const getTemplateCategories = (): string[] => {
  return Array.from(new Set(WORKFLOW_TEMPLATES.map(template => template.category)))
}

/**
 * HELPER: Buscar plantillas
 */
export const searchTemplates = (query: string): WorkflowTemplate[] => {
  const lowerQuery = query.toLowerCase()
  return WORKFLOW_TEMPLATES.filter(template =>
    template.name.toLowerCase().includes(lowerQuery) ||
    template.description.toLowerCase().includes(lowerQuery) ||
    template.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

/**
 * HELPER: Obtener plantillas más usadas
 */
export const getPopularTemplates = (limit: number = 5): WorkflowTemplate[] => {
  return [...WORKFLOW_TEMPLATES]
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, limit)
}

/**
 * HELPER: Obtener plantillas mejor calificadas
 */
export const getTopRatedTemplates = (limit: number = 5): WorkflowTemplate[] => {
  return [...WORKFLOW_TEMPLATES]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, limit)
}
