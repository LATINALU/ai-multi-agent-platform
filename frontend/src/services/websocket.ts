import { ExecutionUpdate } from '@/types'

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000'

class WebSocketService {
  private ws: WebSocket | null = null
  private clientId: string
  private listeners: ((update: ExecutionUpdate) => void)[] = []

  constructor() {
    this.clientId = Math.random().toString(36).substring(7)
  }

  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return
    }

    try {
      console.log(`Connecting to WebSocket at: ${WS_URL}/ws/${this.clientId}`)
      this.ws = new WebSocket(`${WS_URL}/ws/${this.clientId}`)

      this.ws.onopen = () => {
        console.log('✅ WebSocket connected successfully')
      }

      this.ws.onmessage = (event) => {
        try {
          const update: ExecutionUpdate = JSON.parse(event.data)
          this.listeners.forEach((listener) => listener(update))
        } catch (error) {
          console.error('Error parsing WebSocket message:', error)
        }
      }

      this.ws.onerror = (error) => {
        console.warn('⚠️ WebSocket connection error - this is expected if backend is not running')
        console.log('WebSocket error details:', error)
      }

      this.ws.onclose = (event) => {
        console.log('🔌 WebSocket disconnected, attempting reconnect in 3 seconds...')
        console.log('Close event:', event)
        setTimeout(() => this.connect(), 3000)
      }
    } catch (error) {
      console.error('❌ Failed to create WebSocket connection:', error)
      console.log('🔄 Will attempt to reconnect in 5 seconds...')
      setTimeout(() => this.connect(), 5000)
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  subscribe(listener: (update: ExecutionUpdate) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  send(message: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message))
    }
  }
}

export const wsService = new WebSocketService()
