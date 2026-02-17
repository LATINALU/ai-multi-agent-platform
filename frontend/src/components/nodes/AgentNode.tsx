import { memo } from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { NodeData } from '@/types'
import { Bot, Brain, Code, Search, BarChart, CheckSquare } from 'lucide-react'

const iconMap: Record<string, any> = {
  llm_agent: Bot,
  rag_agent: Brain,
  coding_agent: Code,
  research_agent: Search,
  data_analysis_agent: BarChart,
  validation_agent: CheckSquare,
}

function AgentNode({ data }: NodeProps<NodeData>) {
  const Icon = iconMap[data.type] || Bot

  return (
    <div className="px-4 py-3 shadow-lg rounded-lg bg-purple-50 border-2 border-purple-500 min-w-[200px]">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-purple-600" />
        <div className="font-semibold text-purple-900">{data.label}</div>
      </div>
      <div className="text-xs text-purple-700 mt-1">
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
        className="w-3 h-3 !bg-purple-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-purple-500"
      />
    </div>
  )
}

export default memo(AgentNode)
