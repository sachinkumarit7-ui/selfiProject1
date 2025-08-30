import React, { useState } from 'react';
import CameraView from './CameraView';
import Header from './Header';

const CameraApp: React.FC = () => {
  const [capturedImages, setCapturedImages] = useState<string[]>([]);

  // Handle adding new captured image to gallery
  const handleImageCapture = (imageDataUrl: string) => {
    setCapturedImages(prev => [imageDataUrl, ...prev.slice(0, 9)]); // Keep last 10 images
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md mx-auto">
            <CameraView 
              onImageCapture={handleImageCapture}
              capturedImages={capturedImages}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CameraApp;