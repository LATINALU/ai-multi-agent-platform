/**
 * WORKFLOW TOOLBAR - BARRA DE HERRAMIENTAS PRINCIPAL
 * 
 * Toolbar superior con todos los controles del workflow
 * 
 * CARACTERÍSTICAS:
 * - Controles de ejecución (Play, Stop, Pause)
 * - Guardar/Cargar workflows
 * - Importar/Exportar JSON
 * - Nuevo workflow
 * - Deshacer/Rehacer (futuro)
 * - Estadísticas en tiempo real
 * - Indicador de cambios sin guardar
 * - Selector de workflows guardados
 * - Configuración rápida
 * 
 * SECCIONES:
 * - Left: Logo y nombre del workflow
 * - Center: Controles de ejecución
 * - Right: Guardar, exportar, estadísticas
 */

import { useState, useRef } from 'react'
import { useWorkflowStore } from '@/store/workflowStore'
import { useSettingsStore } from '@/store/settingsStore'
import * as Icons from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface WorkflowToolbarProps {
  onExecute: () => void
  onStop: () => void
  isExecuting: boolean
}

export function WorkflowToolbar({ onExecute, onStop, isExecuting }: WorkflowToolbarProps) {
  const {
    currentWorkflowName,
    isDirty,
    nodes,
    edges,
    savedWorkflows,
    saveWorkflow,
    loadWorkflow,
    clearWorkflow,
    exportWorkflow,
    importWorkflow,
    setWorkflowName,
  } = useWorkflowStore()

  const { usageStats, showTokenUsage, showCosts } = useSettingsStore()
  const { toast } = useToast()

  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [showLoadDialog, setShowLoadDialog] = useState(false)
  const [workflowNameInput, setWorkflowNameInput] = useState(currentWorkflowName)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Guardar workflow
  const handleSave = () => {
    if (!workflowNameInput.trim()) {
      toast({
        title: 'Error',
        description: 'El nombre del workflow no puede estar vacío',
        variant: 'destructive',
      })
      return
    }

    const id = saveWorkflow(workflowNameInput)
    setShowSaveDialog(false)
    
    toast({
      title: 'Workflow guardado',
      description: `"${workflowNameInput}" se guardó correctamente`,
    })
  }

  // Guardar rápido (sin diálogo)
  const handleQuickSave = () => {
    if (currentWorkflowName === 'Nuevo Workflow') {
      setShowSaveDialog(true)
    } else {
      saveWorkflow()
      toast({
        title: 'Guardado',
        description: 'Workflow actualizado',
      })
    }
  }

  // Cargar workflow
  const handleLoad = (id: string) => {
    loadWorkflow(id)
    setShowLoadDialog(false)
    toast({
      title: 'Workflow cargado',
      description: 'Workflow cargado correctamente',
    })
  }

  // Nuevo workflow
  const handleNew = () => {
    if (isDirty) {
      const confirm = window.confirm('¿Descartar cambios sin guardar?')
      if (!confirm) return
    }
    clearWorkflow()
    toast({
      title: 'Nuevo workflow',
      description: 'Canvas limpio listo para crear',
    })
  }

  // Exportar workflow
  const handleExport = () => {
    try {
      const json = exportWorkflow()
      const blob = new Blob([json], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${currentWorkflowName.replace(/\s+/g, '-')}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: 'Exportado',
        description: 'Workflow exportado como JSON',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Error al exportar workflow',
        variant: 'destructive',
      })
    }
  }

  // Importar workflow
  const handleImport = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string
        importWorkflow(json)
        toast({
          title: 'Importado',
          description: 'Workflow importado correctamente',
        })
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Archivo JSON inválido',
          variant: 'destructive',
        })
      }
    }
    reader.readAsText(file)
    
    // Reset input
    event.target.value = ''
  }

  return (
    <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 shadow-sm">
      {/* Left Section - Logo y nombre */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Icons.Workflow className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-slate-800">AI Agents</span>
        </div>

        <div className="h-8 w-px bg-slate-200" />

        <div className="flex items-center gap-2">
          <Input
            value={workflowNameInput}
            onChange={(e) => {
              setWorkflowNameInput(e.target.value)
              setWorkflowName(e.target.value)
            }}
            className="w-64 h-9"
            placeholder="Nombre del workflow"
          />
          {isDirty && (
            <div className="flex items-center gap-1 text-xs text-orange-600">
              <Icons.Circle className="w-2 h-2 fill-current" />
              <span>Sin guardar</span>
            </div>
          )}
        </div>
      </div>

      {/* Center Section - Controles de ejecución */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onExecute}
          disabled={isExecuting || nodes.length === 0}
          className={cn(
            'gap-2',
            isExecuting && 'animate-pulse'
          )}
          size="lg"
        >
          {isExecuting ? (
            <>
              <Icons.Loader2 className="w-5 h-5 animate-spin" />
              Ejecutando...
            </>
          ) : (
            <>
              <Icons.Play className="w-5 h-5" />
              Ejecutar
            </>
          )}
        </Button>

        {isExecuting && (
          <Button
            onClick={onStop}
            variant="destructive"
            size="lg"
            className="gap-2"
          >
            <Icons.Square className="w-5 h-5" />
            Detener
          </Button>
        )}

        <div className="h-8 w-px bg-slate-200 mx-2" />

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Icons.Box className="w-4 h-4" />
          <span>{nodes.length} nodos</span>
          <Icons.GitBranch className="w-4 h-4 ml-2" />
          <span>{edges.length} conexiones</span>
        </div>
      </div>

      {/* Right Section - Acciones y estadísticas */}
      <div className="flex items-center gap-2">
        {/* Estadísticas */}
        {showTokenUsage && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
            <Icons.Zap className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              {usageStats.totalTokensUsed.toLocaleString()} tokens
            </span>
          </div>
        )}

        {showCosts && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-lg border border-green-200">
            <Icons.DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-900">
              ${usageStats.totalCost.toFixed(4)}
            </span>
          </div>
        )}

        <div className="h-8 w-px bg-slate-200" />

        {/* Botones de acción */}
        <Button variant="outline" size="sm" onClick={handleNew}>
          <Icons.FilePlus className="w-4 h-4 mr-2" />
          Nuevo
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowSaveDialog(true)}
        >
          <Icons.Save className="w-4 h-4 mr-2" />
          Guardar como
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleQuickSave}
          disabled={!isDirty}
        >
          <Icons.Save className="w-4 h-4 mr-2" />
          Guardar
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowLoadDialog(true)}
        >
          <Icons.FolderOpen className="w-4 h-4 mr-2" />
          Cargar
        </Button>

        <div className="h-8 w-px bg-slate-200" />

        <Button variant="outline" size="sm" onClick={handleExport}>
          <Icons.Download className="w-4 h-4 mr-2" />
          Exportar
        </Button>

        <Button variant="outline" size="sm" onClick={handleImport}>
          <Icons.Upload className="w-4 h-4 mr-2" />
          Importar
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Diálogo de guardar */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-2xl p-6 w-96">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              Guardar Workflow
            </h3>
            <Input
              value={workflowNameInput}
              onChange={(e) => setWorkflowNameInput(e.target.value)}
              placeholder="Nombre del workflow"
              className="mb-4"
              autoFocus
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowSaveDialog(false)}
              >
                Cancelar
              </Button>
              <Button onClick={handleSave}>
                <Icons.Save className="w-4 h-4 mr-2" />
                Guardar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Diálogo de cargar */}
      {showLoadDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-2xl p-6 w-[500px] max-h-[600px] overflow-hidden flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              Cargar Workflow
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2">
              {savedWorkflows.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <Icons.FolderOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No hay workflows guardados</p>
                </div>
              ) : (
                savedWorkflows.map((workflow) => (
                  <button
                    key={workflow.id}
                    onClick={() => handleLoad(workflow.id)}
                    className="w-full p-4 text-left border border-slate-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors"
                  >
                    <div className="font-semibold text-slate-800 mb-1">
                      {workflow.name}
                    </div>
                    <div className="text-xs text-slate-600 flex items-center gap-4">
                      <span>{workflow.nodes.length} nodos</span>
                      <span>{workflow.edges.length} conexiones</span>
                      <span>
                        {new Date(workflow.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setShowLoadDialog(false)}
                className="w-full"
              >
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
