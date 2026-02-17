/**
 * CONFIGURACIÓN DE SERVICIOS DE IA COMUNES
 * 
 * Pre-configuraciones para los servicios de IA más populares
 * Facilita la configuración rápida de agentes de IA
 * 
 * SERVICIOS INCLUIDOS:
 * - OpenAI (GPT-3.5, GPT-4, GPT-4 Turbo)
 * - Anthropic (Claude Instant, Claude 2, Claude 3)
 * - Google (Gemini Pro, Gemini Ultra)
 * - Azure OpenAI
 * - Hugging Face (Transformers)
 * - Cohere (Command, Command Light)
 */

import { AIServiceConfig } from '@/types'

export const AI_SERVICES: AIServiceConfig = {
  // OpenAI Configuration
  openai: {
    models: [
      'gpt-4-turbo-preview',
      'gpt-4-1106-preview',
      'gpt-4',
      'gpt-3.5-turbo',
      'gpt-3.5-turbo-16k',
      'text-davinci-003',
      'text-curie-001',
      'text-babbage-001',
      'text-ada-001',
    ],
    defaultModel: 'gpt-4-turbo-preview',
    maxTokens: 128000,
    temperature: 0.7,
  },

  // Anthropic Configuration
  anthropic: {
    models: [
      'claude-3-opus-20240229',
      'claude-3-sonnet-20240229',
      'claude-3-haiku-20240307',
      'claude-2.1',
      'claude-2.0',
      'claude-instant-1.2',
    ],
    defaultModel: 'claude-3-sonnet-20240229',
    maxTokens: 200000,
    temperature: 0.7,
  },

  // Google Configuration
  google: {
    models: [
      'gemini-1.5-pro-latest',
      'gemini-1.5-flash-latest',
      'gemini-1.0-pro',
      'gemini-pro-vision',
      'text-bison-001',
      'chat-bison-001',
    ],
    defaultModel: 'gemini-1.5-pro-latest',
    maxTokens: 32768,
    temperature: 0.7,
  },

  // Azure OpenAI Configuration
  azure: {
    deploymentName: 'gpt-4',
    apiVersion: '2024-02-15-preview',
    endpoint: 'https://your-resource.openai.azure.com',
  },

  // Hugging Face Configuration
  huggingface: {
    models: [
      'meta-llama/Llama-2-70b-chat-hf',
      'mistralai/Mixtral-8x7B-Instruct-v0.1',
      'google/gemma-7b-it',
      'microsoft/DialoGPT-medium',
      'facebook/bart-large-cnn',
      't5-large',
      'gpt2-xl',
    ],
    defaultModel: 'meta-llama/Llama-2-70b-chat-hf',
    task: 'text-generation',
  },

  // Cohere Configuration
  cohere: {
    models: [
      'command',
      'command-nightly',
      'command-light',
      'command-light-nightly',
    ],
    defaultModel: 'command',
    maxTokens: 4096,
    temperature: 0.7,
  },
}

/**
 * ENDPOINTS POR DEFECTO PARA CADA SERVICIO
 */
export const AI_ENDPOINTS = {
  openai: 'https://api.openai.com/v1',
  anthropic: 'https://api.anthropic.com/v1',
  google: 'https://generativelanguage.googleapis.com/v1beta',
  azure: '', // Configurable por usuario
  huggingface: 'https://api-inference.huggingface.co/models',
  cohere: 'https://api.cohere.ai/v1',
}

/**
 * COSTOS POR 1K TOKENS (USD)
 * Precios aproximados para cálculo de costos
 */
export const AI_COSTS = {
  openai: {
    'gpt-4-turbo-preview': { input: 0.01, output: 0.03 },
    'gpt-4': { input: 0.03, output: 0.06 },
    'gpt-3.5-turbo': { input: 0.0005, output: 0.0015 },
    'text-davinci-003': { input: 0.02, output: 0.02 },
  },
  anthropic: {
    'claude-3-opus-20240229': { input: 0.015, output: 0.075 },
    'claude-3-sonnet-20240229': { input: 0.003, output: 0.015 },
    'claude-3-haiku-20240307': { input: 0.00025, output: 0.00125 },
    'claude-2.1': { input: 0.008, output: 0.024 },
    'claude-instant-1.2': { input: 0.0008, output: 0.0024 },
  },
  google: {
    'gemini-1.5-pro-latest': { input: 0.0035, output: 0.0105 },
    'gemini-1.5-flash-latest': { input: 0.00015, output: 0.0006 },
    'gemini-1.0-pro': { input: 0.0005, output: 0.0015 },
  },
  cohere: {
    'command': { input: 0.0003, output: 0.0006 },
    'command-light': { input: 0.00015, output: 0.0003 },
  },
}

/**
 * CAPACIDADES POR MODELO
 */
export const AI_CAPABILITIES = {
  'gpt-4-turbo-preview': ['text', 'code', 'analysis', 'vision', 'function-calling'],
  'gpt-4': ['text', 'code', 'analysis'],
  'gpt-3.5-turbo': ['text', 'code'],
  'claude-3-opus-20240229': ['text', 'code', 'analysis', 'vision', 'long-context'],
  'claude-3-sonnet-20240229': ['text', 'code', 'analysis', 'vision'],
  'claude-3-haiku-20240307': ['text', 'code', 'analysis'],
  'gemini-1.5-pro-latest': ['text', 'code', 'analysis', 'vision', 'long-context'],
  'gemini-1.5-flash-latest': ['text', 'code', 'analysis', 'vision'],
  'command': ['text', 'code', 'analysis'],
  'command-light': ['text', 'code'],
}

/**
 * HELPER: Obtener configuración por servicio
 */
export const getAIServiceConfig = (service: keyof AIServiceConfig) => {
  return AI_SERVICES[service]
}

/**
 * HELPER: Obtener endpoint por servicio
 */
export const getAIServiceEndpoint = (service: keyof typeof AI_ENDPOINTS) => {
  return AI_ENDPOINTS[service]
}

/**
 * HELPER: Obtener costos por modelo
 */
export const getModelCosts = (provider: string, model: string) => {
  const providerCosts = AI_COSTS[provider as keyof typeof AI_COSTS]
  return providerCosts?.[model as keyof typeof providerCosts] || { input: 0, output: 0 }
}

/**
 * HELPER: Obtener capacidades por modelo
 */
export const getModelCapabilities = (model: string) => {
  return AI_CAPABILITIES[model as keyof typeof AI_CAPABILITIES] || []
}

/**
 * HELPER: Verificar si modelo soporta una capacidad específica
 */
export const modelSupportsCapability = (model: string, capability: string) => {
  const capabilities = getModelCapabilities(model)
  return capabilities.includes(capability)
}

/**
 * HELPER: Obtener todos los modelos de un servicio
 */
export const getServiceModels = (service: keyof AIServiceConfig) => {
  const config = AI_SERVICES[service]
  return 'models' in config ? config.models : []
}

/**
 * HELPER: Obtener modelo por defecto de un servicio
 */
export const getServiceDefaultModel = (service: keyof AIServiceConfig) => {
  const config = AI_SERVICES[service]
  return 'defaultModel' in config ? config.defaultModel : null
}
