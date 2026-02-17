import { useState, useEffect } from 'react'
import { nodesAPI } from '@/services/api'
import { NodeType } from '@/types'
import { useWorkflowStore } from '@/store/workflowStore'
import { ScrollArea } from './ui/scroll-area'
import { Input } from './ui/input'
import { Search } from 'lucide-react'

interface NodeCategory {
  category: string
  nodes: Array<{
    type: NodeType
    name: string
    description: string
    color: string
  }>
}

export default function Sidebar() {
  const [nodeCategories, setNodeCategories] = useState<NodeCategory[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const { addNode } = useWorkflowStore()

  useEffect(() => {
    loadNodeTypes()
  }, [])

  const loadNodeTypes = async () => {
    try {
      const response = await nodesAPI.getTypes()
      setNodeCategories(response.node_types)
    } catch (error) {
      console.error('Failed to load node types:', error)
    }
  }

  const handleDragStart = (event: React.DragEvent, nodeType: NodeType, nodeName: string, color: string) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({
      type: nodeType,
      name: nodeName,
      color,
    }))
    event.dataTransfer.effectAllowed = 'move'
  }

  const filteredCategories = nodeCategories.map(category => ({
    ...category,
    nodes: category.nodes.filter(node =>
      node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.nodes.length > 0)

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold mb-3">Node Library</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search nodes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {filteredCategories.map((category) => (
            <div key={category.category}>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                {category.category}
              </h3>
              <div className="space-y-2">
                {category.nodes.map((node) => (
                  <div
                    key={node.type}
                    draggable
                    onDragStart={(e) => handleDragStart(e, node.type, node.name, node.color)}
                    className="p-3 rounded-lg border-2 border-gray-200 bg-white hover:border-blue-400 hover:shadow-md cursor-move transition-all"
                    style={{
                      borderLeftColor: node.color,
                      borderLeftWidth: '4px',
                    }}
                  >
                    <div className="font-medium text-sm">{node.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {node.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
