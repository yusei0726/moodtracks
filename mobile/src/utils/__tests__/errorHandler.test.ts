import {handleError, ErrorType} from '../errorHandler';

// Mock console.error to avoid noise in test output
const originalConsoleError = console.error;
beforeEach(() => {
  console.error = jest.fn();
});

afterEach(() => {
  console.error = originalConsoleError;
});

describe('errorHandler', () => {
  describe('handleError', () => {
    it('returns network error message for NETWORK_ERROR type', () => {
      const error = new Error('Network request failed');
      const message = handleError(error, ErrorType.NETWORK_ERROR);

      expect(message).toBe('ネットワークエラー。再試行してください。');
      expect(console.error).toHaveBeenCalledWith(
        '[NETWORK_ERROR]',
        error.message
      );
    });

    it('returns permission error message for PERMISSION_DENIED type', () => {
      const error = new Error('Camera permission denied');
      const message = handleError(error, ErrorType.PERMISSION_DENIED);

      expect(message).toBe(
        'パーミッションが拒否されました。設定から許可してください。'
      );
      expect(console.error).toHaveBeenCalledWith(
        '[PERMISSION_DENIED]',
        error.message
      );
    });

    it('returns file size error message for FILE_SIZE_EXCEEDED type', () => {
      const error = new Error('File size too large');
      const message = handleError(error, ErrorType.FILE_SIZE_EXCEEDED);

      expect(message).toBe('ファイルサイズは50MB以下にしてください。');
      expect(console.error).toHaveBeenCalledWith(
        '[FILE_SIZE_EXCEEDED]',
        error.message
      );
    });

    it('returns location error message for LOCATION_ERROR type', () => {
      const error = new Error('Location unavailable');
      const message = handleError(error, ErrorType.LOCATION_ERROR);

      expect(message).toBe(
        '位置情報が取得できませんでした。手動で街を選択してください。'
      );
      expect(console.error).toHaveBeenCalledWith(
        '[LOCATION_ERROR]',
        error.message
      );
    });

    it('returns media picker error message for MEDIA_PICKER_ERROR type', () => {
      const error = new Error('Image picker failed');
      const message = handleError(error, ErrorType.MEDIA_PICKER_ERROR);

      expect(message).toBe(
        'メディア選択に失敗しました。もう一度お試しください。'
      );
      expect(console.error).toHaveBeenCalledWith(
        '[MEDIA_PICKER_ERROR]',
        error.message
      );
    });

    it('returns generic error message for UNKNOWN type', () => {
      const error = new Error('Something went wrong');
      const message = handleError(error, ErrorType.UNKNOWN);

      expect(message).toBe('エラーが発生しました。もう一度お試しください。');
      expect(console.error).toHaveBeenCalledWith('[UNKNOWN]', error.message);
    });

    it('defaults to UNKNOWN type when no type is provided', () => {
      const error = new Error('Untyped error');
      const message = handleError(error);

      expect(message).toBe('エラーが発生しました。もう一度お試しください。');
      expect(console.error).toHaveBeenCalledWith('[UNKNOWN]', error.message);
    });

    it('handles Error objects without message', () => {
      const error = new Error();
      const message = handleError(error, ErrorType.NETWORK_ERROR);

      expect(message).toBe('ネットワークエラー。再試行してください。');
      expect(console.error).toHaveBeenCalledWith('[NETWORK_ERROR]', '');
    });

    it('handles string errors', () => {
      const error = 'String error message';
      const message = handleError(error as any, ErrorType.NETWORK_ERROR);

      expect(message).toBe('ネットワークエラー。再試行してください。');
      expect(console.error).toHaveBeenCalledWith(
        '[NETWORK_ERROR]',
        'String error message'
      );
    });
  });
});
