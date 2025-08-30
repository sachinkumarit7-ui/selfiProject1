import React from 'react';
import { RotateCcw, Image as ImageIcon } from 'lucide-react';

interface CameraControlsProps {
  hasMultipleCameras: boolean;
  onSwitchCamera: () => void;
  onToggleGallery: () => void;
  imageCount: number;
}

const CameraControls: React.FC<CameraControlsProps> = ({
  hasMultipleCameras,
  onSwitchCamera,
  onToggleGallery,
  imageCount
}) => {
  return (
    <div className="flex items-center space-x-3">
      {/* Switch Camera Button */}
      {hasMultipleCameras && (
        <button
          onClick={onSwitchCamera}
          className="w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-all duration-200 hover:scale-105"
          title="Switch Camera"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      )}

      {/* Gallery Button */}
      <button
        onClick={onToggleGallery}
        className="relative w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-all duration-200 hover:scale-105"
        title="View Gallery"
      >
        <ImageIcon className="w-5 h-5" />
        {imageCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
            {imageCount > 9 ? '9+' : imageCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default CameraControls;