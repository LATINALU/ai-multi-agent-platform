/**
 * TAREAS COMUNES PREDEFINIDAS
 * 
 * Biblioteca de tareas frecuentes para configuración rápida de nodos
 * Permite a los usuarios seleccionar tareas comunes sin escribir prompts desde cero
 * 
 * CATEGORÍAS:
 * - Generación de Contenido
 * - Análisis de Datos
 * - Programación
 * - Investigación
 * - Validación y QA
 * - Transformación de Datos
 * - Integración
 */

import { CommonTask, NodeType } from '@/types'

export const COMMON_TASKS: CommonTask[] = [
  // ============================================
  // GENERACIÓN DE CONTENIDO
  // ============================================
  {
    id: 'generate-blog-post',
    name: 'Generar Artículo de Blog',
    description: 'Crea un artículo de blog completo sobre un tema específico',
    prompt: 'Escribe un artículo de blog detallado y bien estructurado sobre: {topic}. Incluye introducción, varios puntos clave, ejemplos y conclusión.',
    category: 'Generación de Contenido',
    nodeTypes: [NodeType.LLM_AGENT, NodeType.RESEARCH_AGENT],
    estimatedTokens: 2000,
  },
  {
    id: 'generate-social-media',
    name: 'Crear Posts para Redes Sociales',
    description: 'Genera contenido optimizado para diferentes plataformas sociales',
    prompt: 'Crea {count} posts para {platform} sobre: {topic}. Incluye hashtags relevantes y llamadas a la acción.',
    category: 'Generación de Contenido',
    nodeTypes: [NodeType.LLM_AGENT],
    estimatedTokens: 500,
  },
  {
    id: 'generate-email',
    name: 'Redactar Email Profesional',
    description: 'Crea emails profesionales para diferentes contextos',
    prompt: 'Redacta un email profesional para: {purpose}. Tono: {tone}. Destinatario: {recipient}.',
    category: 'Generación de Contenido',
    nodeTypes: [NodeType.LLM_AGENT],
    estimatedTokens: 300,
  },
  {
    id: 'generate-product-description',
    name: 'Descripción de Producto',
    description: 'Crea descripciones atractivas para productos',
    prompt: 'Escribe una descripción de producto persuasiva para: {product}. Destaca beneficios clave y características únicas.',
    category: 'Generación de Contenido',
    nodeTypes: [NodeType.LLM_AGENT],
    estimatedTokens: 400,
  },

  // ============================================
  // ANÁLISIS DE DATOS
  // ============================================
  {
    id: 'analyze-sentiment',
    name: 'Análisis de Sentimiento',
    description: 'Analiza el sentimiento de textos o comentarios',
    prompt: 'Analiza el sentimiento del siguiente texto y clasifícalo como positivo, negativo o neutral. Proporciona un score de confianza: {text}',
    category: 'Análisis de Datos',
    nodeTypes: [NodeType.DATA_ANALYSIS_AGENT],
    estimatedTokens: 200,
  },
  {
    id: 'analyze-trends',
    name: 'Identificar Tendencias',
    description: 'Identifica patrones y tendencias en datos',
    prompt: 'Analiza los siguientes datos e identifica tendencias clave, patrones y insights: {data}',
    category: 'Análisis de Datos',
    nodeTypes: [NodeType.DATA_ANALYSIS_AGENT],
    estimatedTokens: 800,
  },
  {
    id: 'summarize-data',
    name: 'Resumir Datos',
    description: 'Crea resúmenes ejecutivos de conjuntos de datos',
    prompt: 'Resume los siguientes datos en un formato ejecutivo. Incluye métricas clave y conclusiones: {data}',
    category: 'Análisis de Datos',
    nodeTypes: [NodeType.DATA_ANALYSIS_AGENT],
    estimatedTokens: 500,
  },
  {
    id: 'compare-data',
    name: 'Comparar Datasets',
    description: 'Compara dos o más conjuntos de datos',
    prompt: 'Compara los siguientes datasets e identifica similitudes, diferencias y anomalías: {datasets}',
    category: 'Análisis de Datos',
    nodeTypes: [NodeType.DATA_ANALYSIS_AGENT],
    estimatedTokens: 600,
  },

  // ============================================
  // PROGRAMACIÓN
  // ============================================
  {
    id: 'generate-code',
    name: 'Generar Código',
    description: 'Genera código funcional en cualquier lenguaje',
    prompt: 'Genera código en {language} para: {description}. Incluye comentarios explicativos y manejo de errores.',
    category: 'Programación',
    nodeTypes: [NodeType.CODING_AGENT],
    estimatedTokens: 1000,
  },
  {
    id: 'debug-code',
    name: 'Debuggear Código',
    description: 'Encuentra y corrige errores en código',
    prompt: 'Analiza el siguiente código, identifica errores y proporciona la versión corregida con explicaciones: {code}',
    category: 'Programación',
    nodeTypes: [NodeType.CODING_AGENT],
    estimatedTokens: 800,
  },
  {
    id: 'optimize-code',
    name: 'Optimizar Código',
    description: 'Mejora el rendimiento y eficiencia del código',
    prompt: 'Optimiza el siguiente código para mejor rendimiento, legibilidad y mejores prácticas: {code}',
    category: 'Programación',
    nodeTypes: [NodeType.CODING_AGENT],
    estimatedTokens: 900,
  },
  {
    id: 'write-tests',
    name: 'Escribir Tests',
    description: 'Genera tests unitarios y de integración',
    prompt: 'Escribe tests completos para el siguiente código usando {framework}: {code}',
    category: 'Programación',
    nodeTypes: [NodeType.CODING_AGENT],
    estimatedTokens: 700,
  },
  {
    id: 'document-code',
    name: 'Documentar Código',
    description: 'Genera documentación técnica completa',
    prompt: 'Genera documentación completa para el siguiente código. Incluye descripción, parámetros, retornos y ejemplos: {code}',
    category: 'Programación',
    nodeTypes: [NodeType.CODING_AGENT],
    estimatedTokens: 600,
  },

  // ============================================
  // INVESTIGACIÓN
  // ============================================
  {
    id: 'research-topic',
    name: 'Investigar Tema',
    description: 'Realiza investigación profunda sobre un tema',
    prompt: 'Investiga a fondo el siguiente tema y proporciona un análisis completo con fuentes: {topic}',
    category: 'Investigación',
    nodeTypes: [NodeType.RESEARCH_AGENT, NodeType.RAG_AGENT],
    estimatedTokens: 1500,
  },
  {
    id: 'compare-options',
    name: 'Comparar Opciones',
    description: 'Compara diferentes opciones o alternativas',
    prompt: 'Compara las siguientes opciones considerando pros, contras, costos y casos de uso: {options}',
    category: 'Investigación',
    nodeTypes: [NodeType.RESEARCH_AGENT],
    estimatedTokens: 1000,
  },
  {
    id: 'market-research',
    name: 'Investigación de Mercado',
    description: 'Analiza mercados y competencia',
    prompt: 'Realiza un análisis de mercado para {product/service}. Incluye competencia, oportunidades y amenazas.',
    category: 'Investigación',
    nodeTypes: [NodeType.RESEARCH_AGENT],
    estimatedTokens: 1200,
  },
  {
    id: 'literature-review',
    name: 'Revisión de Literatura',
    description: 'Resume investigaciones y papers académicos',
    prompt: 'Resume las investigaciones clave sobre {topic}. Identifica consensos, debates y gaps en la investigación.',
    category: 'Investigación',
    nodeTypes: [NodeType.RESEARCH_AGENT, NodeType.RAG_AGENT],
    estimatedTokens: 1800,
  },

  // ============================================
  // VALIDACIÓN Y QA
  // ============================================
  {
    id: 'validate-content',
    name: 'Validar Contenido',
    description: 'Revisa contenido por calidad y precisión',
    prompt: 'Revisa el siguiente contenido por precisión, gramática, coherencia y calidad: {content}',
    category: 'Validación y QA',
    nodeTypes: [NodeType.VALIDATION_AGENT],
    estimatedTokens: 500,
  },
  {
    id: 'fact-check',
    name: 'Verificar Hechos',
    description: 'Verifica la veracidad de afirmaciones',
    prompt: 'Verifica los hechos en el siguiente texto. Identifica afirmaciones correctas, incorrectas y dudosas: {text}',
    category: 'Validación y QA',
    nodeTypes: [NodeType.VALIDATION_AGENT, NodeType.RESEARCH_AGENT],
    estimatedTokens: 600,
  },
  {
    id: 'check-compliance',
    name: 'Verificar Cumplimiento',
    description: 'Verifica cumplimiento con estándares o regulaciones',
    prompt: 'Verifica si el siguiente contenido cumple con {standard/regulation}: {content}',
    category: 'Validación y QA',
    nodeTypes: [NodeType.VALIDATION_AGENT],
    estimatedTokens: 700,
  },
  {
    id: 'quality-score',
    name: 'Puntuar Calidad',
    description: 'Asigna score de calidad con criterios específicos',
    prompt: 'Evalúa la calidad del siguiente contenido según {criteria}. Proporciona score y feedback detallado: {content}',
    category: 'Validación y QA',
    nodeTypes: [NodeType.VALIDATION_AGENT],
    estimatedTokens: 400,
  },

  // ============================================
  // TRANSFORMACIÓN DE DATOS
  // ============================================
  {
    id: 'extract-entities',
    name: 'Extraer Entidades',
    description: 'Extrae nombres, fechas, lugares, etc.',
    prompt: 'Extrae todas las entidades (personas, organizaciones, lugares, fechas) del siguiente texto: {text}',
    category: 'Transformación de Datos',
    nodeTypes: [NodeType.TRANSFORM],
    estimatedTokens: 300,
  },
  {
    id: 'format-data',
    name: 'Formatear Datos',
    description: 'Convierte datos entre formatos',
    prompt: 'Convierte los siguientes datos de {format_from} a {format_to}: {data}',
    category: 'Transformación de Datos',
    nodeTypes: [NodeType.TRANSFORM],
    estimatedTokens: 200,
  },
  {
    id: 'clean-data',
    name: 'Limpiar Datos',
    description: 'Limpia y normaliza datos',
    prompt: 'Limpia los siguientes datos: elimina duplicados, normaliza formatos y corrige inconsistencias: {data}',
    category: 'Transformación de Datos',
    nodeTypes: [NodeType.TRANSFORM, NodeType.FILTER],
    estimatedTokens: 400,
  },
  {
    id: 'categorize-data',
    name: 'Categorizar Datos',
    description: 'Clasifica datos en categorías',
    prompt: 'Categoriza los siguientes items en {categories}: {items}',
    category: 'Transformación de Datos',
    nodeTypes: [NodeType.TRANSFORM],
    estimatedTokens: 300,
  },

  // ============================================
  // INTEGRACIÓN
  // ============================================
  {
    id: 'api-integration',
    name: 'Integrar API',
    description: 'Genera código para integración con APIs',
    prompt: 'Genera código para integrar con la API {api_name}. Incluye autenticación, manejo de errores y ejemplos.',
    category: 'Integración',
    nodeTypes: [NodeType.API, NodeType.CODING_AGENT],
    estimatedTokens: 800,
  },
  {
    id: 'database-query',
    name: 'Generar Query SQL',
    description: 'Crea queries SQL optimizadas',
    prompt: 'Genera una query SQL para: {description}. Base de datos: {db_type}. Optimiza para rendimiento.',
    category: 'Integración',
    nodeTypes: [NodeType.DATABASE, NodeType.CODING_AGENT],
    estimatedTokens: 400,
  },
  {
    id: 'web-scraping',
    name: 'Extraer Datos Web',
    description: 'Genera script para web scraping',
    prompt: 'Genera un script de web scraping para extraer {data_type} de {website}. Incluye manejo de errores.',
    category: 'Integración',
    nodeTypes: [NodeType.WEB_SCRAPER, NodeType.CODING_AGENT],
    estimatedTokens: 700,
  },
  {
    id: 'file-processing',
    name: 'Procesar Archivos',
    description: 'Lee y procesa diferentes tipos de archivos',
    prompt: 'Genera código para leer y procesar archivos {file_type}. Extrae {data_to_extract}.',
    category: 'Integración',
    nodeTypes: [NodeType.FILE, NodeType.CODING_AGENT],
    estimatedTokens: 500,
  },
]

/**
 * HELPER: Obtener tareas por categoría
 */
export const getTasksByCategory = (category: string): CommonTask[] => {
  return COMMON_TASKS.filter(task => task.category === category)
}

/**
 * HELPER: Obtener tareas por tipo de nodo
 */
export const getTasksByNodeType = (nodeType: NodeType): CommonTask[] => {
  return COMMON_TASKS.filter(task => task.nodeTypes.includes(nodeType))
}

/**
 * HELPER: Obtener categorías únicas
 */
export const getTaskCategories = (): string[] => {
  return Array.from(new Set(COMMON_TASKS.map(task => task.category)))
}

/**
 * HELPER: Buscar tareas por texto
 */
export const searchTasks = (query: string): CommonTask[] => {
  const lowerQuery = query.toLowerCase()
  return COMMON_TASKS.filter(task => 
    task.name.toLowerCase().includes(lowerQuery) ||
    task.description.toLowerCase().includes(lowerQuery) ||
    task.category.toLowerCase().includes(lowerQuery)
  )
}
