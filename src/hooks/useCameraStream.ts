import { useState, useRef, useCallback } from 'react';

interface CameraDevice {
  deviceId: string;
  label: string;
}

export const useCameraStream = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cameras, setCameras] = useState<CameraDevice[]>([]);
  const [currentCameraIndex, setCurrentCameraIndex] = useState(0);
  const streamRef = useRef<MediaStream | null>(null);

  // Get available camera devices
  const getCameraDevices = useCallback(async (): Promise<CameraDevice[]> => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices
        .filter(device => device.kind === 'videoinput')
        .map(device => ({
          deviceId: device.deviceId,
          label: device.label || `Camera ${device.deviceId.slice(0, 8)}...`
        }));
      
      return videoDevices;
    } catch (err) {
      console.error('Error getting camera devices:', err);
      return [];
    }
  }, []);

  // Start camera stream
  const startCamera = useCallback(async (deviceId?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Stop existing stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }

      // Get camera devices
      const availableCameras = await getCameraDevices();
      setCameras(availableCameras);

      // Set up camera constraints
      const constraints: MediaStreamConstraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 960 },
          facingMode: deviceId ? undefined : 'user', // Default to front camera
          deviceId: deviceId ? { exact: deviceId } : undefined
        },
        audio: false
      };

      // Get media stream
      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      streamRef.current = mediaStream;
      setStream(mediaStream);
      setError(null);
    } catch (err) {
      console.error('Error accessing camera:', err);
      
      let errorMessage = 'Unable to access camera';
      if (err instanceof DOMException) {
        switch (err.name) {
          case 'NotAllowedError':
            errorMessage = 'Camera access denied. Please allow camera permissions and refresh the page.';
            break;
          case 'NotFoundError':
            errorMessage = 'No camera found on this device.';
            break;
          case 'NotReadableError':
            errorMessage = 'Camera is already in use by another application.';
            break;
          default:
            errorMessage = `Camera error: ${err.message}`;
        }
      }
      
      setError(errorMessage);
      setStream(null);
    } finally {
      setIsLoading(false);
    }
  }, [getCameraDevices]);

  // Switch between available cameras
  const switchCamera = useCallback(() => {
    if (cameras.length <= 1) return;

    const nextIndex = (currentCameraIndex + 1) % cameras.length;
    setCurrentCameraIndex(nextIndex);
    
    const nextCamera = cameras[nextIndex];
    startCamera(nextCamera.deviceId);
  }, [cameras, currentCameraIndex, startCamera]);

  // Cleanup function
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setStream(null);
    }
  }, []);

  return {
    stream,
    error,
    isLoading,
    cameras,
    hasMultipleCameras: cameras.length > 1,
    currentCameraIndex,
    startCamera,
    switchCamera,
    stopCamera
  };
};