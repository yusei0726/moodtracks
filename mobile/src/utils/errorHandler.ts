/**
 * Error types for categorized error handling
 */
export enum ErrorType {
  NETWORK_ERROR = 'NETWORK_ERROR',
  PERMISSION_DENIED = 'PERMISSION_DENIED',
  FILE_SIZE_EXCEEDED = 'FILE_SIZE_EXCEEDED',
  LOCATION_ERROR = 'LOCATION_ERROR',
  MEDIA_PICKER_ERROR = 'MEDIA_PICKER_ERROR',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Error message mapping for user-friendly error messages
 */
const ERROR_MESSAGES: Record<ErrorType, string> = {
  [ErrorType.NETWORK_ERROR]: 'ネットワークエラー。再試行してください。',
  [ErrorType.PERMISSION_DENIED]:
    'パーミッションが拒否されました。設定から許可してください。',
  [ErrorType.FILE_SIZE_EXCEEDED]: 'ファイルサイズは50MB以下にしてください。',
  [ErrorType.LOCATION_ERROR]:
    '位置情報が取得できませんでした。手動で街を選択してください。',
  [ErrorType.MEDIA_PICKER_ERROR]:
    'メディア選択に失敗しました。もう一度お試しください。',
  [ErrorType.UNKNOWN]: 'エラーが発生しました。もう一度お試しください。',
};

/**
 * Handles errors by logging to console and returning user-friendly message
 *
 * @param error - Error object or string
 * @param type - Type of error for categorization
 * @returns User-friendly error message
 */
export function handleError(
  error: Error | string,
  type: ErrorType = ErrorType.UNKNOWN
): string {
  // Extract error message
  const errorMessage = typeof error === 'string' ? error : error.message || '';

  // Log error to console for debugging
  console.error(`[${type}]`, errorMessage);

  // Return user-friendly message
  return ERROR_MESSAGES[type];
}
