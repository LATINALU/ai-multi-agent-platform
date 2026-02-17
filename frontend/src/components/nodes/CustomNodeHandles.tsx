/**
 * CUSTOM NODE HANDLES - HANDLES COLOREADOS PARA MÚLTIPLES CONEXIONES
 * 
 * Handles personalizados con colores para distinguir diferentes tipos de conexiones
 * Permite múltiples conexiones por nodo con identificación visual clara
 * 
 * CARACTERÍSTICAS:
 * - Colores diferentes por tipo de conexión
 * - Indicadores visuales de estado
 * - Hover effects suaves
 * - Soporte para múltiples inputs/outputs
 * - Animaciones cuando está activo
 * 
 * TIPOS DE CONEXIONES:
 * - Primary: Conexión principal (azul)
 * - Secondary: Conexión secundaria (verde)
 * - Tertiary: Conexión terciaria (naranja)
 * - Error: Conexión con error (rojo)
 * - Data: Conexión de datos (púrpura)
 * - Control: Conexión de control (gris)
 */

import { memo } from 'react'
import { Handle, Position } from 'reactflow'
import { cn } from '@/lib/utils'

export interface CustomHandleProps {
  id: string
  type: 'source' | 'target'
  position: Position
  connectionType?: 'primary' | 'secondary' | 'tertiary' | 'error' | 'data' | 'control'
  label?: string
  isConnectable?: boolean
  isAnimated?: boolean
  className?: string
}

const CONNECTION_COLORS = {
  primary: '#3b82f6', // Azul brillante
  secondary: '#10b981', // Verde brillante
  tertiary: '#f97316', // Naranja brillante
  error: '#ef4444', // Rojo brillante
  data: '#8b5cf6', // Púrpura brillante
  control: '#6b7280', // Gris brillante
}

const CONNECTION_GLOW_COLORS = {
  primary: 'rgba(59, 130, 246, 0.3)',
  secondary: 'rgba(16, 185, 129, 0.3)',
  tertiary: 'rgba(249, 115, 22, 0.3)',
  error: 'rgba(239, 68, 68, 0.3)',
  data: 'rgba(139, 92, 246, 0.3)',
  control: 'rgba(107, 114, 128, 0.3)',
}

function CustomHandle({
  id,
  type,
  position,
  connectionType = 'primary',
  label,
  isConnectable = true,
  isAnimated = false,
  className,
}: CustomHandleProps) {
  const color = CONNECTION_COLORS[connectionType]
  const glowColor = CONNECTION_GLOW_COLORS[connectionType]

  return (
    <div className="relative">
      {/* Glow effect */}
      <div
        className={cn(
          'absolute inset-0 rounded-full blur-md transition-all duration-300',
          isAnimated && 'animate-pulse'
        )}
        style={{
          backgroundColor: glowColor,
          transform: 'scale(1.5)',
        }}
      />

      {/* Handle principal */}
      <Handle
        id={id}
        type={type}
        position={position}
        isConnectable={isConnectable}
        className={cn(
          'w-4 h-4 border-2 border-white transition-all duration-200',
          'hover:scale-125 hover:shadow-lg',
          isAnimated && 'animate-pulse',
          className
        )}
        style={{
          backgroundColor: color,
          boxShadow: `0 0 0 3px ${glowColor}`,
        }}
      />

      {/* Label */}
      {label && (
        <div
          className={cn(
            'absolute text-xs font-medium whitespace-nowrap',
            type === 'source' ? 'left-6 top-1/2 -translate-y-1/2' : 'right-6 top-1/2 -translate-y-1/2',
            'bg-white px-2 py-1 rounded-md shadow-sm border',
            'pointer-events-none'
          )}
          style={{
            borderColor: color,
            color: color,
          }}
        >
          {label}
        </div>
      )}
    </div>
  )
}

export default memo(CustomHandle)

/**
 * COMPONENTE DE GRUPO DE HANDLES
 * Para nodos que necesitan múltiples conexiones
 */
export interface HandleGroupProps {
  type: 'source' | 'target'
  position: Position
  handles: Array<{
    id: string
    label: string
    connectionType?: CustomHandleProps['connectionType']
    isConnectable?: boolean
  }>
  className?: string
}

export function HandleGroup({
  type,
  position,
  handles,
  className,
}: HandleGroupProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {handles.map((handle) => (
        <CustomHandle
          key={handle.id}
          id={handle.id}
          type={type}
          position={position}
          connectionType={handle.connectionType}
          label={handle.label}
          isConnectable={handle.isConnectable}
        />
      ))}
    </div>
  )
}

/**
 * HANDLES PREDEFINIDOS POR TIPO DE NODO
 */
export const getNodeHandles = (nodeType: string) => {
  switch (nodeType) {
    case 'input':
      return {
        source: [
          { id: 'data', label: 'Data', connectionType: 'data' },
        ],
        target: [],
      }

    case 'output':
      return {
        source: [],
        target: [
          { id: 'data', label: 'Data', connectionType: 'data' },
        ],
      }

    case 'llm_agent':
    case 'rag_agent':
    case 'coding_agent':
    case 'research_agent':
    case 'data_analysis_agent':
    case 'validation_agent':
      return {
        source: [
          { id: 'output', label: 'Output', connectionType: 'primary' },
          { id: 'error', label: 'Error', connectionType: 'error' },
        ],
        target: [
          { id: 'input', label: 'Input', connectionType: 'primary' },
          { id: 'context', label: 'Context', connectionType: 'secondary' },
        ],
      }

    case 'router':
      return {
        source: [
          { id: 'branch1', label: 'Branch 1', connectionType: 'primary' },
          { id: 'branch2', label: 'Branch 2', connectionType: 'secondary' },
          { id: 'default', label: 'Default', connectionType: 'control' },
        ],
        target: [
          { id: 'input', label: 'Input', connectionType: 'primary' },
        ],
      }

    case 'split':
      return {
        source: [
          { id: 'output1', label: 'Output 1', connectionType: 'primary' },
          { id: 'output2', label: 'Output 2', connectionType: 'secondary' },
          { id: 'output3', label: 'Output 3', connectionType: 'tertiary' },
        ],
        target: [
          { id: 'input', label: 'Input', connectionType: 'primary' },
        ],
      }

    case 'merge':
      return {
        source: [
          { id: 'output', label: 'Merged', connectionType: 'primary' },
        ],
        target: [
          { id: 'input1', label: 'Input 1', connectionType: 'primary' },
          { id: 'input2', label: 'Input 2', connectionType: 'secondary' },
          { id: 'input3', label: 'Input 3', connectionType: 'tertiary' },
        ],
      }

    case 'filter':
      return {
        source: [
          { id: 'passed', label: 'Passed', connectionType: 'primary' },
          { id: 'filtered', label: 'Filtered', connectionType: 'secondary' },
        ],
        target: [
          { id: 'input', label: 'Input', connectionType: 'primary' },
        ],
      }

    case 'transform':
      return {
        source: [
          { id: 'output', label: 'Transformed', connectionType: 'primary' },
        ],
        target: [
          { id: 'input', label: 'Input', connectionType: 'primary' },
        ],
      }

    case 'api':
      return {
        source: [
          { id: 'response', label: 'Response', connectionType: 'primary' },
          { id: 'error', label: 'Error', connectionType: 'error' },
        ],
        target: [
          { id: 'request', label: 'Request', connectionType: 'primary' },
        ],
      }

    case 'database':
      return {
        source: [
          { id: 'data', label: 'Data', connectionType: 'data' },
          { id: 'error', label: 'Error', connectionType: 'error' },
        ],
        target: [
          { id: 'query', label: 'Query', connectionType: 'primary' },
        ],
      }

    case 'file':
      return {
        source: [
          { id: 'content', label: 'Content', connectionType: 'data' },
        ],
        target: [
          { id: 'file', label: 'File', connectionType: 'primary' },
        ],
      }

    case 'web_scraper':
      return {
        source: [
          { id: 'data', label: 'Scraped', connectionType: 'data' },
          { id: 'error', label: 'Error', connectionType: 'error' },
        ],
        target: [
          { id: 'url', label: 'URL', connectionType: 'primary' },
        ],
      }

    default:
      return {
        source: [
          { id: 'output', label: 'Output', connectionType: 'primary' },
        ],
        target: [
          { id: 'input', label: 'Input', connectionType: 'primary' },
        ],
      }
  }
}
