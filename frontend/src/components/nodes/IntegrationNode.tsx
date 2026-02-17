import { memo } from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { NodeData } from '@/types'
import { Globe, Database, FileText, Download } from 'lucide-react'

const iconMap: Record<string, any> = {
  api: Globe,
  database: Database,
  file: FileText,
  web_scraper: Download,
}

function IntegrationNode({ data }: NodeProps<NodeData>) {
  const Icon = iconMap[data.type] || Globe

  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-amber-50 border-2 border-amber-500 min-w-[180px]">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-amber-600" />
        <div className="font-semibold text-amber-900">{data.label}</div>
      </div>
      <div className="text-xs text-amber-700 mt-1">
        {data.type.replace('_', ' ').toUpperCase()}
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
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-amber-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-amber-500"
      />
    </div>
  )
}

export default memo(IntegrationNode)
