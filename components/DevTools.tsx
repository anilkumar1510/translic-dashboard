'use client'

import { useEffect, useState } from 'react'
import { Bug, X, ChevronUp, ChevronDown } from 'lucide-react'

export function DevTools() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  useEffect(() => {
    // Only show in development
    if (process.env.NODE_ENV !== 'development') return

    // Capture console logs
    const originalLog = console.log
    console.log = (...args) => {
      setLogs(prev => [...prev, `[LOG] ${args.join(' ')}`])
      originalLog(...args)
    }

    return () => {
      console.log = originalLog
    }
  }, [])

  if (process.env.NODE_ENV !== 'development') return null

  return (
    <>
      {/* Floating Debug Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 transition-all"
      >
        <Bug className="h-5 w-5" />
      </button>

      {/* Debug Panel */}
      {isOpen && (
        <div className={`fixed bottom-0 left-0 right-0 bg-gray-900 text-white z-40 transition-all ${
          isMinimized ? 'h-12' : 'h-64'
        }`}>
          <div className="flex justify-between items-center p-3 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <Bug className="h-4 w-4" />
              <span className="font-semibold">Dev Tools</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hover:bg-gray-800 p-1 rounded"
              >
                {isMinimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-gray-800 p-1 rounded"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {!isMinimized && (
            <div className="p-4 overflow-y-auto h-52">
              <div className="space-y-2">
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-400">Environment:</span>
                  <span className="text-green-400">{process.env.NODE_ENV}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-400">Next.js Version:</span>
                  <span className="text-blue-400">15.5.0</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-400">React Version:</span>
                  <span className="text-blue-400">19.1.0</span>
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold mb-2">Console Logs:</h3>
                  <div className="bg-black rounded p-2 max-h-24 overflow-y-auto">
                    {logs.length === 0 ? (
                      <span className="text-gray-500 text-xs">No logs yet...</span>
                    ) : (
                      logs.map((log, i) => (
                        <div key={i} className="text-xs text-green-400 font-mono">{log}</div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}