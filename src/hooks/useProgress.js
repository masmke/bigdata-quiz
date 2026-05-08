import { useState, useEffect, useCallback } from 'react'

const isElectron = typeof window !== 'undefined' && window.electronAPI !== undefined

// Fallback to localStorage when running in browser (Vite dev without Electron)
const storage = {
  async get() {
    if (isElectron) return window.electronAPI.getProgress()
    try { return JSON.parse(localStorage.getItem('bigdata-quiz-progress') || '{}') } catch { return {} }
  },
  async set(data) {
    if (isElectron) return window.electronAPI.saveProgress(data)
    localStorage.setItem('bigdata-quiz-progress', JSON.stringify(data))
  },
  async reset() {
    if (isElectron) return window.electronAPI.resetProgress()
    localStorage.removeItem('bigdata-quiz-progress')
  },
}

/**
 * progress shape: { [questionIndex]: 'pass' | 'partial' | 'fail' }
 */
export function useProgress() {
  const [progress, setProgress] = useState({})
  const [loaded, setLoaded] = useState(false)

  // Load on mount
  useEffect(() => {
    storage.get().then(data => {
      setProgress(data || {})
      setLoaded(true)
    })
  }, [])

  const setResult = useCallback((index, result) => {
    setProgress(prev => {
      const next = { ...prev, [index]: result }
      storage.set(next)
      return next
    })
  }, [])

  const resetAll = useCallback(() => {
    storage.reset()
    setProgress({})
  }, [])

  return { progress, setResult, resetAll, loaded }
}
