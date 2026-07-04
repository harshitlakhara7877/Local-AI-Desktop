import { useEffect } from 'react'

/**
 * @param {string} key
 * @param {(event: KeyboardEvent) => void} callback
 */
export function useKeyboardShortcut(key, callback) {
  useEffect(() => {
    function handler(event) {
      const parts = key.toLowerCase().split('+')
      const needsMod = parts.includes('mod')
      const needsShift = parts.includes('shift')
      const mainKey = parts.filter((p) => !['mod', 'shift'].includes(p))[0]

      const modPressed = event.metaKey || event.ctrlKey
      if (needsMod && !modPressed) return
      if (needsShift && !event.shiftKey) return
      if (!needsShift && event.shiftKey && mainKey === 'enter') return
      if (event.key.toLowerCase() !== mainKey) return

      event.preventDefault()
      callback(event)
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [key, callback])
}
