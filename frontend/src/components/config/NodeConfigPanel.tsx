/**
 * NODE CONFIGURATION PANEL - PANEL DE CONFIGURACIÓN AVANZADA
 * 
 * Panel lateral que aparece al seleccionar un nodo para configurarlo
 * Configuración dinámica según el tipo de nodo seleccionado
 * 
 * CARACTERÍSTICAS:
 * - Configuración de API keys y endpoints
 * - Selector de modelos disponibles con verificación
 * - Configuración de tokens y parámetros LLM
 * - Selector de tareas comunes predefinidas
 * - Editor de prompts con plantillas
 * - Configuración de RAG (colecciones, top-k, threshold)
 * - Configuración de integraciones (API, DB, Files)
 * - Configuración de lógica (condiciones, loops, splits)
 * - Historial de ejecuciones y uso de tokens
 * - Validación en tiempo real
 * 
 * SECCIONES:
 * - Información General
 * - Configuración de Modelo
 * - Configuración de Prompts
 * - Configuración Específica por Tipo
 * - Límites y Restricciones
 * - Estadísticas y Uso
 */

import { useState, useEffect } from 'react'
import { NodeData, NodeType, NodeConfig, AIModel, CommonTask } from '@/types'
import { NODE_STYLES } from '@/constants/nodeStyles'
import { COMMON_TASKS, getTasksByNodeType } from '@/constants/commonTasks'
import { AI_SERVICES, getAIServiceConfig } from '@/constants/aiServices'
import { getPromptsByLevel, PromptTemplate } from '@/constants/promptLibrary'
import * as Icons from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

interface NodeConfigPanelProps {
  node: NodeData | null
  onUpdate: (config: NodeConfig) => void
  onClose: () => void
}

export function NodeConfigPanel({ node, onUpdate, onClose }: NodeConfigPanelProps) {
  const [config, setConfig] = useState<NodeConfig>(node?.config || {})
  const [activeSection, setActiveSection] = useState<string>('general')
  const [availableModels, setAvailableModels] = useState<AIModel[]>([])
  const [isVerifyingAPI, setIsVerifyingAPI] = useState(false)
  const [showPromptLibrary, setShowPromptLibrary] = useState(false)
  const [promptLevel, setPromptLevel] = useState<'basic' | 'expert' | 'professional'>('basic')

  useEffect(() => {
    if (node) {
      setConfig(node.config)
    }
  }, [node])

  if (!node) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500">
        <div className="text-center">
          <Icons.Settings className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Selecciona un nodo para configurar</p>
        </div>
      </div>
    )
  }

  const style = NODE_STYLES[node.type]
  const IconComponent = (Icons as any)[style.icon] || Icons.Circle
  const commonTasks = getTasksByNodeType(node.type)

  // Actualizar configuración
  const updateConfig = (key: string, value: any) => {
    const newConfig = { ...config, [key]: value }
    setConfig(newConfig)
    onUpdate(newConfig)
  }

  // Verificar API y obtener modelos disponibles
  const verifyAPIAndGetModels = async () => {
    setIsVerifyingAPI(true)
    try {
      const provider = config.apiProvider || 'openai'
      const serviceConfig = getAIServiceConfig(provider as keyof typeof AI_SERVICES)
      
      // Simulación de verificación con modelos reales del servicio
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      let mockModels: AIModel[] = []
      
      // Solo procesar servicios que tienen models array
      if ('models' in serviceConfig) {
        mockModels = serviceConfig.models.map((modelName: string) => ({
          id: modelName,
          name: modelName,
          displayName: modelName,
          provider,
          maxTokens: ('maxTokens' in serviceConfig) ? serviceConfig.maxTokens : 4096,
          costPer1kTokens: { input: 0.01, output: 0.03 },
          capabilities: ['text', 'code'],
          isEnabled: true,
          isAvailable: true,
        }))
      }
      
      setAvailableModels(mockModels)
      updateConfig('availableModels', mockModels.map(m => m.name))
    } catch (error) {
      console.error('Error verificando API:', error)
    } finally {
      setIsVerifyingAPI(false)
    }
  }

  // Aplicar tarea común
  const applyCommonTask = (task: CommonTask) => {
    updateConfig('taskTemplate', task.id)
    updateConfig('systemPrompt', task.prompt)
    updateConfig('maxTokens', task.estimatedTokens)
  }

  // Secciones de configuración dinámicas según tipo de nodo
  const getSectionsForNodeType = (nodeType: NodeType) => {
    const baseSections = [
      { id: 'general', label: 'General', icon: 'Info' },
    ]

    // Agentes de IA necesitan configuración de modelo y prompts
    if ([
      NodeType.LLM_AGENT,
      NodeType.RAG_AGENT,
      NodeType.CODING_AGENT,
      NodeType.RESEARCH_AGENT,
      NodeType.DATA_ANALYSIS_AGENT,
      NodeType.VALIDATION_AGENT,
    ].includes(nodeType)) {
      baseSections.push(
        { id: 'model', label: 'Modelo', icon: 'Cpu' },
        { id: 'prompts', label: 'Prompts', icon: 'MessageSquare' }
      )
    }

    // Configuración específica según tipo
    baseSections.push({ id: 'specific', label: 'Específico', icon: 'Settings' })

    // Todos los nodos pueden tener límites y estadísticas
    baseSections.push(
      { id: 'limits', label: 'Límites', icon: 'Shield' },
      { id: 'stats', label: 'Estadísticas', icon: 'BarChart' }
    )

    return baseSections
  }

  const sections = getSectionsForNodeType(node.type)

  return (
    <div className="h-full flex flex-col bg-white border-l border-slate-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg"
              style={{ background: style.gradient }}
            >
              <IconComponent className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800">{node.label}</h2>
              <p className="text-sm text-slate-600">{style.name}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <Icons.X className="w-4 h-4" />
          </Button>
        </div>

        {/* Section tabs */}
        <div className="flex gap-1 overflow-x-auto">
          {sections.map((section) => {
            const SectionIcon = (Icons as any)[section.icon]
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap',
                  activeSection === section.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                <SectionIcon className="w-4 h-4" />
                {section.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* SECCIÓN: GENERAL */}
          {activeSection === 'general' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nombre del Nodo
                </label>
                <Input
                  value={node.label}
                  onChange={() => {
                    // Actualizar label del nodo
                  }}
                  placeholder="Nombre descriptivo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Descripción
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe qué hace este nodo..."
                  defaultValue={style.description}
                />
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Icons.Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Categoría:</strong> {style.category}
                    <br />
                    <strong>Tipo:</strong> {node.type}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECCIÓN: MODELO */}
          {activeSection === 'model' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Proveedor de API
                </label>
                <select
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={config.apiProvider || 'openai'}
                  onChange={(e) => updateConfig('apiProvider', e.target.value)}
                >
                  <option value="openai">OpenAI</option>
                  <option value="anthropic">Anthropic (Claude)</option>
                  <option value="custom">Custom API</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  API Key
                </label>
                <div className="flex gap-2">
                  <Input
                    type="password"
                    value={config.apiKey || ''}
                    onChange={(e) => updateConfig('apiKey', e.target.value)}
                    placeholder="sk-..."
                  />
                  <Button
                    onClick={verifyAPIAndGetModels}
                    disabled={isVerifyingAPI}
                    size="sm"
                  >
                    {isVerifyingAPI ? (
                      <Icons.Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Icons.Check className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Haz clic en verificar para obtener modelos disponibles
                </p>
              </div>

              {config.apiProvider === 'custom' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Endpoint Personalizado
                  </label>
                  <Input
                    value={config.apiEndpoint || ''}
                    onChange={(e) => updateConfig('apiEndpoint', e.target.value)}
                    placeholder="https://api.example.com/v1"
                  />
                </div>
              )}

              {availableModels.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Modelos Disponibles
                  </label>
                  <div className="space-y-2">
                    {availableModels.map((model) => (
                      <div
                        key={model.id}
                        className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-blue-400 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={model.isEnabled}
                            onChange={() => {
                              // Toggle modelo
                            }}
                            className="w-4 h-4 text-blue-600"
                          />
                          <div>
                            <div className="font-medium text-sm text-slate-800">
                              {model.displayName}
                            </div>
                            <div className="text-xs text-slate-500">
                              Max tokens: {model.maxTokens.toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-slate-600">
                          ${model.costPer1kTokens.input}/1k in
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Modelo Seleccionado
                </label>
                <select
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={config.model || ''}
                  onChange={(e) => updateConfig('model', e.target.value)}
                >
                  <option value="">Selecciona un modelo</option>
                  {availableModels.map((model) => (
                    <option key={model.id} value={model.name}>
                      {model.displayName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* SECCIÓN: PROMPTS */}
          {activeSection === 'prompts' && (
            <div className="space-y-4">
              {/* Biblioteca de Prompts */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-medium text-slate-700">
                    Biblioteca de Prompts
                  </label>
                  <Button
                    onClick={() => setShowPromptLibrary(!showPromptLibrary)}
                    size="sm"
                    variant="outline"
                  >
                    <Icons.Library className="w-4 h-4 mr-2" />
                    {showPromptLibrary ? 'Ocultar' : 'Ver Biblioteca'}
                  </Button>
                </div>

                {showPromptLibrary && (
                  <div className="border border-slate-200 rounded-lg p-4 space-y-4 bg-slate-50">
                    {/* Selector de Nivel */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setPromptLevel('basic')}
                        className={cn(
                          'flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                          promptLevel === 'basic'
                            ? 'bg-blue-500 text-white shadow-md'
                            : 'bg-white text-slate-700 hover:bg-slate-100'
                        )}
                      >
                        <Icons.Sparkles className="w-4 h-4 inline mr-1" />
                        Básico
                      </button>
                      <button
                        onClick={() => setPromptLevel('expert')}
                        className={cn(
                          'flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                          promptLevel === 'expert'
                            ? 'bg-purple-500 text-white shadow-md'
                            : 'bg-white text-slate-700 hover:bg-slate-100'
                        )}
                      >
                        <Icons.Zap className="w-4 h-4 inline mr-1" />
                        Experto
                      </button>
                      <button
                        onClick={() => setPromptLevel('professional')}
                        className={cn(
                          'flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                          promptLevel === 'professional'
                            ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                            : 'bg-white text-slate-700 hover:bg-slate-100'
                        )}
                      >
                        <Icons.Crown className="w-4 h-4 inline mr-1" />
                        Profesional
                      </button>
                    </div>

                    {/* Lista de Prompts */}
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {getPromptsByLevel(promptLevel)
                        .filter((p: PromptTemplate) => p.nodeTypes.includes(node.type))
                        .map((prompt: PromptTemplate) => (
                          <button
                            key={prompt.id}
                            onClick={() => {
                              updateConfig('systemPrompt', prompt.prompt)
                              setShowPromptLibrary(false)
                            }}
                            className="w-full p-3 text-left border border-slate-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all bg-white"
                          >
                            <div className="flex items-start justify-between mb-1">
                              <span className="font-semibold text-sm text-slate-800">
                                {prompt.name}
                              </span>
                              <span className="text-xs text-slate-500 flex items-center gap-1">
                                <Icons.Zap className="w-3 h-3" />
                                {prompt.estimatedTokens}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 mb-2">{prompt.description}</p>
                            <div className="flex gap-1 flex-wrap">
                              {prompt.tags.slice(0, 3).map((tag: string) => (
                                <span
                                  key={tag}
                                  className="px-2 py-0.5 rounded-full bg-slate-100 text-xs text-slate-600"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {commonTasks.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tareas Comunes
                  </label>
                  <div className="space-y-2">
                    {commonTasks.slice(0, 5).map((task) => (
                      <button
                        key={task.id}
                        onClick={() => applyCommonTask(task)}
                        className="w-full p-3 text-left border border-slate-200 rounded-lg hover:border-green-400 hover:bg-green-50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm text-slate-800">
                            {task.name}
                          </span>
                          <span className="text-xs text-slate-500">
                            ~{task.estimatedTokens} tokens
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">{task.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  System Prompt
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                  rows={6}
                  value={config.systemPrompt || ''}
                  onChange={(e) => updateConfig('systemPrompt', e.target.value)}
                  placeholder="Eres un asistente experto en..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  User Prompt Template
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                  rows={4}
                  value={config.userPrompt || ''}
                  onChange={(e) => updateConfig('userPrompt', e.target.value)}
                  placeholder="Usa {variable} para variables dinámicas"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Variables disponibles: {'{input}'}, {'{context}'}, {'{data}'}
                </p>
              </div>
            </div>
          )}

          {/* SECCIÓN: ESPECÍFICO */}
          {activeSection === 'specific' && (
            <div className="space-y-4">
              {/* Configuración RAG */}
              {node.type === NodeType.RAG_AGENT && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Colección RAG
                    </label>
                    <Input
                      value={config.ragCollection || ''}
                      onChange={(e) => updateConfig('ragCollection', e.target.value)}
                      placeholder="nombre-coleccion"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Top-K Documentos: {config.ragTopK || 5}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={config.ragTopK || 5}
                      onChange={(e) => updateConfig('ragTopK', parseInt(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Threshold de Similitud: {config.ragThreshold || 0.7}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={config.ragThreshold || 0.7}
                      onChange={(e) => updateConfig('ragThreshold', parseFloat(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </>
              )}

              {/* Configuración de Loop */}
              {node.type === NodeType.LOOP && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Número de Iteraciones
                  </label>
                  <Input
                    type="number"
                    value={config.loopCount || 1}
                    onChange={(e) => updateConfig('loopCount', parseInt(e.target.value))}
                    min="1"
                  />
                </div>
              )}

              {/* Configuración de Split */}
              {node.type === NodeType.SPLIT && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Estrategia de División
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    value={config.splitStrategy || 'parallel'}
                    onChange={(e) => updateConfig('splitStrategy', e.target.value)}
                  >
                    <option value="parallel">Paralelo</option>
                    <option value="sequential">Secuencial</option>
                  </select>
                </div>
              )}

              {/* Configuración de API */}
              {node.type === NodeType.API && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Webhook URL
                    </label>
                    <Input
                      value={config.webhookUrl || ''}
                      onChange={(e) => updateConfig('webhookUrl', e.target.value)}
                      placeholder="https://api.example.com/webhook"
                    />
                  </div>
                </>
              )}

              {/* Configuración de Database */}
              {node.type === NodeType.DATABASE && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Connection String
                  </label>
                  <Input
                    type="password"
                    value={config.databaseConnection || ''}
                    onChange={(e) => updateConfig('databaseConnection', e.target.value)}
                    placeholder="postgresql://..."
                  />
                </div>
              )}

              {/* Configuración de File */}
              {node.type === NodeType.FILE && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Formato de Archivo
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    value={config.fileFormat || 'pdf'}
                    onChange={(e) => updateConfig('fileFormat', e.target.value)}
                  >
                    <option value="pdf">PDF</option>
                    <option value="docx">DOCX</option>
                    <option value="txt">TXT</option>
                    <option value="csv">CSV</option>
                    <option value="json">JSON</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {/* SECCIÓN: LÍMITES */}
          {activeSection === 'limits' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Max Tokens: {config.maxTokens || 2000}
                </label>
                <input
                  type="range"
                  min="100"
                  max="128000"
                  step="100"
                  value={config.maxTokens || 2000}
                  onChange={(e) => updateConfig('maxTokens', parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Temperature: {config.temperature || 0.7}
                </label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={config.temperature || 0.7}
                  onChange={(e) => updateConfig('temperature', parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Top P: {config.topP || 1}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={config.topP || 1}
                  onChange={(e) => updateConfig('topP', parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Timeout (segundos)
                </label>
                <Input
                  type="number"
                  value={config.timeout || 30}
                  onChange={(e) => updateConfig('timeout', parseInt(e.target.value))}
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Reintentos en caso de error
                </label>
                <Input
                  type="number"
                  value={config.retries || 3}
                  onChange={(e) => updateConfig('retries', parseInt(e.target.value))}
                  min="0"
                  max="10"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <div className="font-medium text-sm text-slate-800">Cache Habilitado</div>
                  <div className="text-xs text-slate-600">Cachea resultados para reutilización</div>
                </div>
                <input
                  type="checkbox"
                  checked={config.cacheEnabled || false}
                  onChange={(e) => updateConfig('cacheEnabled', e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
              </div>
            </div>
          )}

          {/* SECCIÓN: ESTADÍSTICAS */}
          {activeSection === 'stats' && (
            <div className="space-y-4">
              {node.tokenUsage ? (
                <>
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Icons.Zap className="w-5 h-5 text-blue-600" />
                      <h3 className="font-semibold text-slate-800">Uso de Tokens</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Prompt:</span>
                        <span className="font-mono font-medium">
                          {node.tokenUsage.promptTokens.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Completion:</span>
                        <span className="font-mono font-medium">
                          {node.tokenUsage.completionTokens.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-semibold pt-2 border-t">
                        <span className="text-slate-800">Total:</span>
                        <span className="font-mono">
                          {node.tokenUsage.totalTokens.toLocaleString()}
                        </span>
                      </div>
                      {node.tokenUsage.cost && (
                        <div className="flex justify-between text-sm pt-2 border-t">
                          <span className="text-slate-600">Costo:</span>
                          <span className="font-mono font-medium text-green-600">
                            ${node.tokenUsage.cost.toFixed(4)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {node.lastExecuted && (
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Icons.Clock className="w-4 h-4 text-slate-600" />
                        <span className="text-sm font-medium text-slate-700">
                          Última Ejecución
                        </span>
                      </div>
                      <div className="text-sm text-slate-600">
                        {new Date(node.lastExecuted).toLocaleString()}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <Icons.BarChart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No hay estadísticas disponibles</p>
                  <p className="text-sm">Ejecuta el nodo para ver estadísticas</p>
                </div>
              )}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer con acciones */}
      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button className="flex-1" onClick={() => onUpdate(config)}>
            <Icons.Save className="w-4 h-4 mr-2" />
            Guardar
          </Button>
        </div>
      </div>
    </div>
  )
}
