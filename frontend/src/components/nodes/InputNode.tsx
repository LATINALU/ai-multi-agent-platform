import { memo } from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { NodeData } from '@/types'
import { ArrowRight } from 'lucide-react'

function InputNode({ data }: NodeProps<NodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-green-50 border-2 border-green-500 min-w-[180px]">
      <div className="flex items-center gap-2">
        <ArrowRight className="w-4 h-4 text-green-600" />
        <div className="font-semibold text-green-900">{data.label}</div>
      </div>
      {data.status && (
        <div className={`text-xs mt-2 px-2 py-1 rounded ${
          data.status === 'running' ? 'bg-yellow-100 text-yellow-800' :
          data.status === 'completed' ? 'bg-green-100 text-green-800' :
          data.status === 'failed' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {data.status}
        </div>
      )}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-green-500"
      />
    </div>
  )
}

export default memo(InputNode)
