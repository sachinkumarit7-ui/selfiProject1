/**
 * Utility functions for camera operations
 */

// Generate unique filename for captured images
export const generateFilename = (): string => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `selfie-${timestamp}.png`;
};

// Check if device supports camera switching
export const supportsMediaDevices = (): boolean => {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
};

// Get camera permission status
export const getCameraPermission = async (): Promise<PermissionState> => {
  try {
    const permission = await navigator.permissions.query({ name: 'camera' as PermissionName });
    return permission.state;
  } catch (error) {
    console.warn('Permission API not supported:', error);
    return 'granted'; // Assume granted if API not supported
  }
};

// Format error messages for user display
export const formatCameraError = (error: Error | DOMException): string => {
  if (error instanceof DOMException) {
    switch (error.name) {
      case 'NotAllowedError':
        return 'Camera access was denied. Please allow camera permissions in your browser settings.';
      case 'NotFoundError':
        return 'No camera was found on this device.';
      case 'NotReadableError':
        return 'Camera is currently being used by another application.';
      case 'OverconstrainedError':
        return 'Camera constraints could not be satisfied.';
      case 'SecurityError':
        return 'Camera access blocked due to security restrictions.';
      default:
        return `Camera error: ${error.message}`;
    }
  }
  
  return error.message || 'An unknown camera error occurred.';
};

// Convert blob to data URL
export const blobToDataUrl = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};