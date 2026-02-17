/**
 * SETTINGS STORE - GESTIÓN DE CONFIGURACIÓN GLOBAL
 * 
 * Store para gestionar configuraciones de la aplicación y API providers
 * Persiste en localStorage para mantener configuraciones entre sesiones
 * 
 * FUNCIONALIDADES:
 * - Gestión de API providers (OpenAI, Anthropic, Custom)
 * - Verificación de API keys y obtención de modelos
 * - Configuración de modelos habilitados/deshabilitados
 * - Configuración de límites de tokens por defecto
 * - Preferencias de UI (tema, animaciones, grid)
 * - Tracking de uso de tokens y costos
 * - Estadísticas de uso de la aplicación
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APIProvider, AIModel, AppSettings, UsageStats } from '@/types'

interface SettingsState extends AppSettings {
  // Estadísticas de uso
  usageStats: UsageStats
  
  // Acciones para API Providers
  addAPIProvider: (provider: Omit<APIProvider, 'id' | 'createdAt'>) => void
  updateAPIProvider: (id: string, updates: Partial<APIProvider>) => void
  deleteAPIProvider: (id: string) => void
  verifyAPIProvider: (id: string) => Promise<boolean>
  
  // Acciones para modelos
  toggleModel: (providerId: string, modelId: string) => void
  updateModelAvailability: (providerId: string, models: AIModel[]) => void
  
  // Acciones para configuración
  updateSettings: (settings: Partial<AppSettings>) => void
  
  // Acciones para estadísticas
  incrementWorkflowCount: () => void
  incrementExecutionCount: () => void
  addTokenUsage: (tokens: number, cost: number) => void
  updateNodeUsage: (nodeType: string) => void
  updateExecutionTime: (time: number) => void
  
  // Utilidades
  getActiveProvider: () => APIProvider | undefined
  getEnabledModels: () => AIModel[]
  getTotalCost: () => number
}

const defaultSettings: AppSettings = {
  apiProviders: [],
  defaultModel: 'gpt-4-turbo-preview',
  defaultTokenLimit: 2000,
  autoSave: true,
  theme: 'light',
  showTokenUsage: true,
  showCosts: true,
  connectionAnimations: true,
  gridSnap: true,
  gridSize: 20,
}

const defaultStats: UsageStats = {
  totalWorkflows: 0,
  totalExecutions: 0,
  totalTokensUsed: 0,
  totalCost: 0,
  mostUsedNodes: [],
  averageExecutionTime: 0,
}

export const useSettingsStore = create<SettingsState>(
  persist(
    (set, get) => ({
      ...defaultSettings,
      usageStats: defaultStats,

      // Agregar API Provider
      addAPIProvider: (provider) => {
        const newProvider: APIProvider = {
          ...provider,
          id: `provider-${Date.now()}`,
          createdAt: new Date().toISOString(),
          isActive: get().apiProviders.length === 0, // Primer provider es activo por defecto
        }
        
        set({
          apiProviders: [...get().apiProviders, newProvider],
        })
      },

      // Actualizar API Provider
      updateAPIProvider: (id, updates) => {
        set({
          apiProviders: get().apiProviders.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })
      },

      // Eliminar API Provider
      deleteAPIProvider: (id) => {
        set({
          apiProviders: get().apiProviders.filter((p) => p.id !== id),
        })
      },

      // Verificar API Provider y obtener modelos
      verifyAPIProvider: async (id) => {
        const provider = get().apiProviders.find((p) => p.id === id)
        if (!provider) return false

        try {
          // Aquí iría la llamada real a la API
          // Por ahora, simulamos la verificación
          const mockModels: AIModel[] = [
            {
              id: 'gpt-4-turbo',
              name: 'gpt-4-turbo-preview',
              displayName: 'GPT-4 Turbo',
              provider: provider.type,
              maxTokens: 128000,
              costPer1kTokens: { input: 0.01, output: 0.03 },
              capabilities: ['text', 'code', 'analysis'],
              isEnabled: true,
              isAvailable: true,
            },
            {
              id: 'gpt-4',
              name: 'gpt-4',
              displayName: 'GPT-4',
              provider: provider.type,
              maxTokens: 8192,
              costPer1kTokens: { input: 0.03, output: 0.06 },
              capabilities: ['text', 'code'],
              isEnabled: true,
              isAvailable: true,
            },
          ]

          get().updateAPIProvider(id, {
            models: mockModels,
            lastVerified: new Date().toISOString(),
          })

          return true
        } catch (error) {
          console.error('Error verificando API:', error)
          return false
        }
      },

      // Toggle modelo habilitado/deshabilitado
      toggleModel: (providerId, modelId) => {
        const provider = get().apiProviders.find((p) => p.id === providerId)
        if (!provider) return

        const updatedModels = provider.models.map((m) =>
          m.id === modelId ? { ...m, isEnabled: !m.isEnabled } : m
        )

        get().updateAPIProvider(providerId, { models: updatedModels })
      },

      // Actualizar disponibilidad de modelos
      updateModelAvailability: (providerId, models) => {
        get().updateAPIProvider(providerId, { models })
      },

      // Actualizar configuración
      updateSettings: (settings) => {
        set(settings)
      },

      // Incrementar contador de workflows
      incrementWorkflowCount: () => {
        set({
          usageStats: {
            ...get().usageStats,
            totalWorkflows: get().usageStats.totalWorkflows + 1,
          },
        })
      },

      // Incrementar contador de ejecuciones
      incrementExecutionCount: () => {
        set({
          usageStats: {
            ...get().usageStats,
            totalExecutions: get().usageStats.totalExecutions + 1,
          },
        })
      },

      // Agregar uso de tokens
      addTokenUsage: (tokens, cost) => {
        set({
          usageStats: {
            ...get().usageStats,
            totalTokensUsed: get().usageStats.totalTokensUsed + tokens,
            totalCost: get().usageStats.totalCost + cost,
          },
        })
      },

      // Actualizar uso de nodos
      updateNodeUsage: (nodeType) => {
        const stats = get().usageStats
        const existingNode = stats.mostUsedNodes.find((n) => n.type === nodeType as any)

        const updatedNodes = existingNode
          ? stats.mostUsedNodes.map((n) =>
              n.type === nodeType ? { ...n, count: n.count + 1 } : n
            )
          : [...stats.mostUsedNodes, { type: nodeType as any, count: 1 }]

        set({
          usageStats: {
            ...stats,
            mostUsedNodes: updatedNodes.sort((a, b) => b.count - a.count).slice(0, 10),
          },
        })
      },

      // Actualizar tiempo promedio de ejecución
      updateExecutionTime: (time) => {
        const stats = get().usageStats
        const totalExecutions = stats.totalExecutions
        const currentAverage = stats.averageExecutionTime
        const newAverage =
          (currentAverage * totalExecutions + time) / (totalExecutions + 1)

        set({
          usageStats: {
            ...stats,
            averageExecutionTime: newAverage,
          },
        })
      },

      // Obtener provider activo
      getActiveProvider: () => {
        return get().apiProviders.find((p) => p.isActive)
      },

      // Obtener modelos habilitados
      getEnabledModels: () => {
        const activeProvider = get().getActiveProvider()
        if (!activeProvider) return []
        return activeProvider.models.filter((m) => m.isEnabled && m.isAvailable)
      },

      // Obtener costo total
      getTotalCost: () => {
        return get().usageStats.totalCost
      },
    }),
    {
      name: 'app-settings',
      partialize: (state) => ({
        apiProviders: state.apiProviders,
        defaultModel: state.defaultModel,
        defaultTokenLimit: state.defaultTokenLimit,
        autoSave: state.autoSave,
        theme: state.theme,
        showTokenUsage: state.showTokenUsage,
        showCosts: state.showCosts,
        connectionAnimations: state.connectionAnimations,
        gridSnap: state.gridSnap,
        gridSize: state.gridSize,
        usageStats: state.usageStats,
      }),
    }
  )
)
