import { useState } from 'react'

// Test imports one by one using dynamic imports
const testImports = async () => {
  try {
    // Test 1: Try importing stores
    const workflowStore = await import('@/store/workflowStore')
    console.log('✅ Workflow store imported')
  } catch (error: any) {
    console.log('❌ Workflow store failed:', error?.message || 'Unknown error')
  }

  try {
    // Test 2: Try importing types
    const types = await import('@/types')
    console.log('✅ Types imported')
  } catch (error: any) {
    console.log('❌ Types failed:', error?.message || 'Unknown error')
  }

  try {
    // Test 3: Try importing UI components
    const Button = await import('@/components/ui/button')
    console.log('✅ Button component imported')
  } catch (error: any) {
    console.log('❌ Button component failed:', error?.message || 'Unknown error')
  }

  try {
    // Test 4: Try importing utils
    const utils = await import('@/lib/utils')
    console.log('✅ Utils imported')
  } catch (error: any) {
    console.log('❌ Utils failed:', error?.message || 'Unknown error')
  }

  try {
    // Test 5: Try importing React Flow
    const ReactFlow = await import('reactflow')
    console.log('✅ React Flow imported')
  } catch (error: any) {
    console.log('❌ React Flow failed:', error?.message || 'Unknown error')
  }
}

// Run tests
testImports()

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>AI Multi-Agent Platform - Debug Mode</h1>
      <p>Testing components step by step...</p>
      
      <div style={{ marginTop: '20px' }}>
        <h2>✅ React Working</h2>
        <p>Counter: {count}</p>
        <button 
          onClick={() => setCount(count + 1)}
          style={{ 
            padding: '10px 20px', 
            background: '#3b82f6', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Click me
        </button>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h2>🔍 Testing Imports</h2>
        <p>Check browser console (F12) for import test results...</p>
        <p>Open console to see which imports are failing</p>
      </div>
    </div>
  )
}

export default App
