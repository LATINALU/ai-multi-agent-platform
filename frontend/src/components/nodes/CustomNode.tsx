/**
 * CUSTOM NODE COMPONENT - DISEÑO UI/UX PROFESIONAL
 * 
 * Componente de nodo personalizado con diseño moderno y vibrante
 * 
 * CARACTERÍSTICAS:
 * - Gradientes dinámicos según tipo de nodo
 * - Iconos Lucide para identificación visual
 * - Badges de estado con colores (idle, running, completed, failed)
 * - Indicador de uso de tokens en tiempo real
 * - Animaciones suaves en hover y estados
 * - Handles personalizados para conexiones
 * - Panel de configuración expandible
 * 
 * INTERACCIONES:
 * - Click: Seleccionar nodo
 * - Double-click: Abrir configuración
 * - Hover: Mostrar información adicional
 * - Drag: Mover nodo en canvas
 */

import { memo, useState } from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { NodeData } from '@/types'
import { getNodeStyle } from '@/constants/nodeStyles'
import { getNodeHandles } from './CustomNodeHandles'
import * as Icons from 'lucide-react'
import { cn } from '@/lib/utils'

interface CustomNodeProps extends NodeProps {
  data: NodeData
}

function CustomNode({ data, selected }: CustomNodeProps) {
  const [isHovered, setIsHovered] = useState(false)
  const style = getNodeStyle(data.type)
  
  // Obtener icono dinámicamente
  const IconComponent = (Icons as any)[style.icon] || Icons.Circle
  
  // Determinar color de estado
  const getStatusColor = () => {
    switch (data.status) {
      case 'running':
        return style.runningColor
      case 'completed':
        return style.completedColor
      case 'failed':
        return style.failedColor
      default:
        return style.idleColor
    }
  }

  // Determinar texto de estado
  const getStatusText = () => {
    switch (data.status) {
      case 'running':
        return 'Ejecutando...'
      case 'completed':
        return 'Completado'
      case 'failed':
        return 'Error'
      default:
        return 'Listo'
    }
  }

  return (
    <div
      className={cn(
        'relative rounded-xl shadow-lg transition-all duration-300',
        'min-w-[220px] max-w-[280px]',
        selected && 'ring-4 ring-blue-400 ring-opacity-50',
        isHovered && 'scale-105 shadow-2xl',
        style.pulseAnimation && data.status === 'running' && 'animate-pulse'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: style.gradient,
        borderColor: style.borderColor,
        borderWidth: '2px',
        borderStyle: 'solid',
      }}
    >
      {/* Glow effect cuando está seleccionado o ejecutando */}
      {(selected || data.status === 'running') && (
        <div
          className="absolute inset-0 rounded-xl blur-xl opacity-50 -z-10"
          style={{
            background: style.glowColor,
          }}
        />
      )}

      {/* Header del nodo */}
      <div className="px-4 py-3 border-b border-white/20">
        <div className="flex items-center gap-3">
          {/* Icono */}
          <div
            className="p-2 rounded-lg bg-white/20 backdrop-blur-sm"
            style={{ color: 'white' }}
          >
            <IconComponent className="w-5 h-5" />
          </div>

          {/* Label y tipo */}
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-white text-sm truncate">
              {data.label}
            </div>
            <div className="text-xs text-white/70 truncate">
              {style.name}
            </div>
          </div>

          {/* Badge de estado */}
          <div
            className="px-2 py-1 rounded-full text-xs font-medium"
            style={{
              backgroundColor: getStatusColor(),
              color: 'white',
            }}
          >
            {data.status === 'running' ? (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                <span>Run</span>
              </div>
            ) : (
              getStatusText()
            )}
          </div>
        </div>
      </div>

      {/* Body del nodo - Información adicional */}
      <div className="px-4 py-3 space-y-2">
        {/* Descripción */}
        <div className="text-xs text-white/80 line-clamp-2">
          {style.description}
        </div>

        {/* Token usage si está disponible */}
        {data.tokenUsage && (
          <div className="flex items-center justify-between text-xs bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Icons.Zap className="w-3 h-3 text-yellow-300" />
              <span className="text-white/90">Tokens</span>
            </div>
            <div className="font-mono text-white font-medium">
              {data.tokenUsage.totalTokens.toLocaleString()}
            </div>
          </div>
        )}

        {/* Configuración rápida */}
        {data.config.model && (
          <div className="flex items-center justify-between text-xs bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Icons.Cpu className="w-3 h-3 text-blue-300" />
              <span className="text-white/90">Modelo</span>
            </div>
            <div className="text-white font-medium truncate max-w-[100px]">
              {data.config.model}
            </div>
          </div>
        )}

        {/* Última ejecución */}
        {data.lastExecuted && (
          <div className="text-xs text-white/60 flex items-center gap-1">
            <Icons.Clock className="w-3 h-3" />
            <span>Última: {new Date(data.lastExecuted).toLocaleTimeString()}</span>
          </div>
        )}
      </div>

      {/* Footer - Categoría */}
      <div className="px-4 py-2 border-t border-white/20 bg-black/10">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/70">{style.category}</span>
          {isHovered && (
            <Icons.Settings className="w-4 h-4 text-white/70 cursor-pointer hover:text-white transition-colors" />
          )}
        </div>
      </div>

      {/* Colored Input Handles */}
      {getNodeHandles(data.type).target.map((handle, index) => (
        <Handle
          key={handle.id}
          id={handle.id}
          type="target"
          position={Position.Left}
          className="w-4 h-4 !border-2 !border-white transition-all duration-200 hover:scale-125"
          style={{
            backgroundColor: handle.connectionType === 'primary' ? '#3b82f6' :
                           handle.connectionType === 'secondary' ? '#10b981' :
                           handle.connectionType === 'tertiary' ? '#f97316' :
                           handle.connectionType === 'error' ? '#ef4444' :
                           handle.connectionType === 'data' ? '#8b5cf6' :
                           '#6b7280',
            left: '-8px',
            top: `${50 + (index - 1) * 30}%`,
          }}
        />
      ))}

      {/* Colored Output Handles */}
      {getNodeHandles(data.type).source.map((handle, index) => (
        <Handle
          key={handle.id}
          id={handle.id}
          type="source"
          position={Position.Right}
          className="w-4 h-4 !border-2 !border-white transition-all duration-200 hover:scale-125"
          style={{
            backgroundColor: handle.connectionType === 'primary' ? '#3b82f6' :
                           handle.connectionType === 'secondary' ? '#10b981' :
                           handle.connectionType === 'tertiary' ? '#f97316' :
                           handle.connectionType === 'error' ? '#ef4444' :
                           handle.connectionType === 'data' ? '#8b5cf6' :
                           '#6b7280',
            right: '-8px',
            top: `${50 + (index - 1) * 30}%`,
          }}
        />
      ))}

      {/* Indicador de error si hay */}
      {data.status === 'failed' && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1">
          <Icons.AlertCircle className="w-4 h-4" />
        </div>
      )}

      {/* Indicador de completado */}
      {data.status === 'completed' && (
        <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1">
          <Icons.CheckCircle className="w-4 h-4" />
        </div>
      )}
    </div>
  )
}

export default memo(CustomNode)
