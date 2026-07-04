/**
 * @template T
 * @param {T} data
 * @returns {import('@/types/api.types').ApiResponse & { data: T }}
 */
export function createSuccessResponse(data) {
  return { success: true, data, error: null }
}

/**
 * @param {string} code
 * @param {string} message
 * @param {string} [action]
 * @returns {import('@/types/api.types').ApiResponse}
 */
export function createErrorResponse(code, message, action) {
  return {
    success: false,
    data: null,
    error: { code, message, action },
  }
}
