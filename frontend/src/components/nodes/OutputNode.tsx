import { memo } from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { NodeData } from '@/types'
import { CheckCircle } from 'lucide-react'

function OutputNode({ data }: NodeProps<NodeData>) {
  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-blue-50 border-2 border-blue-500 min-w-[180px]">
      <div className="flex items-center gap-2">
        <CheckCircle className="w-4 h-4 text-blue-600" />
        <div className="font-semibold text-blue-900">{data.label}</div>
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
      {data.output && (
        <div className="text-xs mt-2 p-2 bg-white rounded border border-blue-200 max-w-xs overflow-hidden">
          <pre className="whitespace-pre-wrap break-words">
            {JSON.stringify(data.output, null, 2)}
          </pre>
        </div>
      )}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-blue-500"
      />
    </div>
  )
}

export default memo(OutputNode)
