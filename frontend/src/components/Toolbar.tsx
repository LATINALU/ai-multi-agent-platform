import { Menu, Workflow, Settings, HelpCircle } from 'lucide-react'
import { Button } from './ui/button'

interface ToolbarProps {
  onToggleSidebar: () => void
}

export default function Toolbar({ onToggleSidebar }: ToolbarProps) {
  return (
    <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar}>
          <Menu className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2">
          <Workflow className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-800">
            AI Multi-Agent Platform
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Settings className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <HelpCircle className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
