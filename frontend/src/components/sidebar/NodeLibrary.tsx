/**
 * NODE LIBRARY SIDEBAR - BIBLIOTECA DE NODOS ARRASTRABLES
 * 
 * Sidebar derecho con todos los nodos disponibles organizados por categoría
 * Los usuarios pueden arrastrar nodos al canvas para crear workflows
 * 
 * CARACTERÍSTICAS:
 * - Organización por categorías colapsables
 * - Búsqueda en tiempo real de nodos
 * - Vista previa con descripción y configuración
 * - Drag & Drop al canvas
 * - Filtros por tipo de nodo
 * - Acceso rápido a plantillas de workflows
 * - Acceso a tareas comunes
 * 
 * CATEGORÍAS:
 * - Input/Output
 * - AI Agents
 * - Logic Nodes
 * - Data Nodes
 * - Integration Nodes
 */

import { useState } from 'react'
import { NodeType } from '@/types'
import { NODE_STYLES, getCategoryColor } from '@/constants/nodeStyles'
import { COMMON_TASKS, getTaskCategories } from '@/constants/commonTasks'
import { WORKFLOW_TEMPLATES, getTemplateCategories } from '@/constants/workflowTemplates'
import { useWorkflowStore } from '@/store/workflowStore'
import * as Icons from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

type TabType = 'nodes' | 'templates' | 'tasks'

export function NodeLibrary() {
  const [activeTab, setActiveTab] = useState<TabType>('nodes')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(['AI Agents', 'Input/Output'])
  )
  const { applyTemplate } = useWorkflowStore()

  // Agrupar nodos por categoría
  const nodesByCategory = Object.values(NODE_STYLES).reduce((acc, style) => {
    const category = style.category
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(style)
    return acc
  }, {} as Record<string, typeof NODE_STYLES[NodeType][]>)

  // Filtrar nodos por búsqueda
  const filteredNodes = Object.entries(nodesByCategory).reduce((acc, [category, nodes]) => {
    const filtered = nodes.filter(node =>
      node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    if (filtered.length > 0) {
      acc[category] = filtered
    }
    return acc
  }, {} as Record<string, typeof NODE_STYLES[NodeType][]>)

  // Toggle categoría
  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories)
    if (newExpanded.has(category)) {
      newExpanded.delete(category)
    } else {
      newExpanded.add(category)
    }
    setExpandedCategories(newExpanded)
  }

  // Iniciar drag de nodo
  const onDragStart = (event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-50 to-slate-100 border-l border-slate-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-white/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-4">
          <Icons.Library className="w-5 h-5 text-slate-700" />
          <h2 className="text-lg font-bold text-slate-800">Biblioteca</h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <Button
            variant={activeTab === 'nodes' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('nodes')}
            className="flex-1"
          >
            <Icons.Box className="w-4 h-4 mr-2" />
            Nodos
          </Button>
          <Button
            variant={activeTab === 'templates' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('templates')}
            className="flex-1"
          >
            <Icons.Layout className="w-4 h-4 mr-2" />
            Plantillas
          </Button>
          <Button
            variant={activeTab === 'tasks' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveTab('tasks')}
            className="flex-1"
          >
            <Icons.Sparkles className="w-4 h-4 mr-2" />
            Tareas
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Buscar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        {activeTab === 'nodes' && (
          <div className="p-4 space-y-4">
            {Object.entries(filteredNodes).map(([category, nodes]) => (
              <div key={category} className="space-y-2">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category)}
                  className="w-full flex items-center justify-between p-3 rounded-lg bg-white hover:bg-slate-50 transition-colors border border-slate-200"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getCategoryColor(category) }}
                    />
                    <span className="font-semibold text-slate-700">{category}</span>
                    <span className="text-xs text-slate-500">({nodes.length})</span>
                  </div>
                  {expandedCategories.has(category) ? (
                    <Icons.ChevronDown className="w-4 h-4 text-slate-500" />
                  ) : (
                    <Icons.ChevronRight className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {/* Nodes in Category */}
                {expandedCategories.has(category) && (
                  <div className="space-y-2 pl-2">
                    {nodes.map((node) => {
                      const IconComponent = (Icons as any)[node.icon] || Icons.Circle
                      return (
                        <div
                          key={node.type}
                          draggable
                          onDragStart={(e) => onDragStart(e, node.type)}
                          className={cn(
                            'p-3 rounded-lg cursor-move transition-all duration-200',
                            'hover:scale-105 hover:shadow-lg',
                            'bg-white border-2'
                          )}
                          style={{
                            borderColor: node.borderColor,
                          }}
                        >
                          <div className="flex items-start gap-3">
                            {/* Icon */}
                            <div
                              className="p-2 rounded-lg flex-shrink-0"
                              style={{
                                background: node.gradient,
                              }}
                            >
                              <IconComponent className="w-4 h-4 text-white" />
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-sm text-slate-800 mb-1">
                                {node.name}
                              </div>
                              <div className="text-xs text-slate-600 line-clamp-2">
                                {node.description}
                              </div>
                            </div>

                            {/* Drag indicator */}
                            <Icons.GripVertical className="w-4 h-4 text-slate-400 flex-shrink-0" />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}

            {Object.keys(filteredNodes).length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <Icons.Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No se encontraron nodos</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'templates' && (
          <div className="p-4 space-y-3">
            {getTemplateCategories().map((category) => (
              <div key={category} className="space-y-2">
                <h3 className="font-semibold text-sm text-slate-700 px-2">{category}</h3>
                {WORKFLOW_TEMPLATES.filter(t => t.category === category).map((template) => {
                  const IconComponent = (Icons as any)[template.icon] || Icons.Layout
                  return (
                    <div
                      key={template.id}
                      className="p-4 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer"
                      onClick={() => applyTemplate(template)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm text-slate-800 mb-1">
                            {template.name}
                          </div>
                          <div className="text-xs text-slate-600 mb-2 line-clamp-2">
                            {template.description}
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            {template.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 rounded-full bg-slate-100 text-xs text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="p-4 space-y-3">
            {getTaskCategories().map((category) => (
              <div key={category} className="space-y-2">
                <h3 className="font-semibold text-sm text-slate-700 px-2">{category}</h3>
                {COMMON_TASKS.filter(t => t.category === category).map((task) => (
                  <div
                    key={task.id}
                    className="p-3 rounded-lg bg-white border border-slate-200 hover:border-green-400 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => {
                      // TODO: Apply task to selected node or create new node with task
                      console.log('Applying task:', task.id)
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="font-semibold text-sm text-slate-800">
                        {task.name}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Icons.Zap className="w-3 h-3" />
                        <span>{task.estimatedTokens}</span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-600 mb-2">
                      {task.description}
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                      {task.nodeTypes.slice(0, 2).map((nodeType) => {
                        const style = NODE_STYLES[nodeType]
                        const IconComponent = (Icons as any)[style.icon] || Icons.Circle
                        return (
                          <div
                            key={nodeType}
                            className="flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                            style={{
                              backgroundColor: `${style.borderColor}20`,
                              color: style.borderColor,
                            }}
                          >
                            <IconComponent className="w-3 h-3" />
                            <span>{style.name}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Footer con tips */}
      <div className="p-4 border-t border-slate-200 bg-white/50 backdrop-blur-sm">
        <div className="flex items-start gap-2 text-xs text-slate-600">
          <Icons.Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <strong>Tip:</strong> Arrastra nodos al canvas para crear tu workflow.
            Conecta los handles para definir el flujo de datos.
          </div>
        </div>
      </div>
    </div>
  )
}
