/**
 * CUSTOM EDGE - CONEXIONES ANIMADAS Y COLOR-CODED
 * 
 * Componente de edge personalizado para React Flow
 * Conexiones visuales entre nodos con animaciones y colores
 * 
 * CARACTERÍSTICAS:
 * - Colores según tipo de conexión
 * - Animaciones suaves para flujo de datos
 * - Indicador de dirección con flecha
 * - Grosor variable según importancia
 * - Estilo especial para conexiones reutilizables
 * - Hover effects para destacar
 * - Label opcional en el centro
 * 
 * TIPOS DE CONEXIONES:
 * - Default: Gris, flujo normal
 * - Active: Azul, conexión activa durante ejecución
 * - Reusable: Verde con dash, puede ser reutilizada
 * - Error: Rojo, indica error en flujo
 */

import { memo } from 'react'
import { EdgeProps, getBezierPath, EdgeLabelRenderer } from 'reactflow'
import { cn } from '@/lib/utils'

interface CustomEdgeData {
  isActive?: boolean
  isReusable?: boolean
  hasError?: boolean
  label?: string
}

function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps<CustomEdgeData>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  })

  // Determinar estilo según estado
  const getEdgeStyle = () => {
    if (data?.hasError) {
      return {
        stroke: '#ef4444',
        strokeWidth: 3,
        animated: false,
      }
    }
    
    if (data?.isActive) {
      return {
        stroke: '#3b82f6',
        strokeWidth: 3,
        animated: true,
      }
    }
    
    if (data?.isReusable) {
      return {
        stroke: '#10b981',
        strokeWidth: 3,
        animated: true,
        strokeDasharray: '5,5',
      }
    }
    
    return {
      stroke: '#94a3b8',
      strokeWidth: 2,
      animated: false,
    }
  }

  const edgeStyle = getEdgeStyle()

  return (
    <>
      {/* Path principal del edge */}
      <path
        id={id}
        style={{
          ...style,
          ...edgeStyle,
        }}
        className={cn(
          'react-flow__edge-path transition-all duration-300',
          edgeStyle.animated && 'animate-dash',
          'hover:stroke-blue-500 hover:stroke-[4px]'
        )}
        d={edgePath}
        markerEnd={markerEnd}
      />

      {/* Glow effect para conexiones activas */}
      {data?.isActive && (
        <path
          style={{
            stroke: edgeStyle.stroke,
            strokeWidth: 8,
            opacity: 0.2,
            filter: 'blur(4px)',
          }}
          d={edgePath}
          fill="none"
        />
      )}

      {/* Label en el centro del edge */}
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="nodrag nopan"
          >
            <div className="bg-white px-2 py-1 rounded-full text-xs font-medium border border-slate-200 shadow-sm">
              {data.label}
            </div>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

export default memo(CustomEdge)
