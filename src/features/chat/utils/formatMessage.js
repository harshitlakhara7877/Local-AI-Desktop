/**
 * @param {string} isoDate
 * @returns {string}
 */
export function formatMessageTime(isoDate) {
  return new Date(isoDate).toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

/**
 * @param {string} content
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(content) {
  try {
    await navigator.clipboard.writeText(content)
    return true
  } catch {
    return false
  }
}
