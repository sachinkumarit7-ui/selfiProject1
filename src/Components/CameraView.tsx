import React, { useRef, useEffect, useState } from 'react';
import { Camera, X} from 'lucide-react';
import { useCameraStream } from '../hooks/useCameraStream';
import CameraControls from './CameraControls';
import ImageGallery from './ImageGallery';
import CaptureButton from './CaptureButton';

interface CameraViewProps {
  onImageCapture: (imageDataUrl: string) => void;
  capturedImages: string[];
}

const CameraView: React.FC<CameraViewProps> = ({ onImageCapture, capturedImages }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [captureEffect, setCaptureEffect] = useState(false);
  
  const { 
    stream, 
    error, 
    isLoading, 
    hasMultipleCameras,  
    switchCamera, 
    startCamera 
  } = useCameraStream();

  // Initialize camera stream
  useEffect(() => {
    startCamera();
  }, [startCamera]);

  // Connect video stream to video element
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  // Capture photo function
  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get image data as base64
    const imageDataUrl = canvas.toDataURL('image/png');

    // Add capture effect
    setCaptureEffect(true);
    setTimeout(() => setCaptureEffect(false), 200);

    // Call parent callback with captured image
    onImageCapture(imageDataUrl);
  };

  // Download image function
  const downloadImage = (imageDataUrl: string, index: number) => {
    const link = document.createElement('a');
    link.download = `selfie-${Date.now()}-${index}.png`;
    link.href = imageDataUrl;
    link.click();
  };

  if (error) {
    return (
      <div className="bg-gray-800 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
          <X className="w-8 h-8 text-red-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Camera Access Denied</h3>
        <p className="text-gray-400 mb-4">{error}</p>
        <button
          onClick={ () => startCamera ()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-gray-800 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-blue-500/20 rounded-full flex items-center justify-center">
          <Camera className="w-8 h-8 text-blue-400 animate-pulse" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Initializing Camera</h3>
        <p className="text-gray-400">Please wait while we access your camera...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Camera View */}
      <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
        {captureEffect && (
          <div className="absolute inset-0 bg-white z-20 animate-ping opacity-75 rounded-2xl" />
        )}
        
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full aspect-[3/4] object-cover"
        />

        {/* Camera Controls Overlay */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <CameraControls
            hasMultipleCameras={hasMultipleCameras}
            onSwitchCamera={switchCamera}
            onToggleGallery={() => setShowGallery(!showGallery)}
            imageCount={capturedImages.length}
          />
        </div>

        {/* Capture Button */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
          <CaptureButton onClick={capturePhoto} />
        </div>
      </div>

      {/* Image Gallery */}
      {showGallery && (
        <ImageGallery
          images={capturedImages}
          onDownload={downloadImage}
          onClose={() => setShowGallery(false)}
        />
      )}

      {/* Hidden canvas for photo capture */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraView;