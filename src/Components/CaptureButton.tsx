import React, { useState } from 'react';
import { Camera } from 'lucide-react';

interface CaptureButtonProps {
  onClick: () => void;
}

const CaptureButton: React.FC<CaptureButtonProps> = ({ onClick }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleCapture = () => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);
    onClick();
  };

  return (
    <button
      onClick={handleCapture}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={`
        relative w-20 h-20 bg-white rounded-full shadow-2xl 
        hover:shadow-blue-500/20 hover:scale-105 
        active:scale-95 transition-all duration-200
        ${isPressed ? 'scale-95' : ''}
      `}
      title="Take Photo"
    >
      {/* Outer ring */}
      <div className="absolute inset-2 border-4 border-blue-500 rounded-full animate-pulse opacity-60" />
      
      {/* Inner button */}
      <div className="absolute inset-3 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
        <Camera className="w-8 h-8 text-white" />
      </div>
    </button>
  );
};

export default CaptureButton;