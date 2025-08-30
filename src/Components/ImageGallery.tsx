import React from 'react';
import { Download, X, Camera } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  onDownload: (imageDataUrl: string, index: number) => void;
  onClose: () => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onDownload, onClose }) => {
  if (images.length === 0) {
    return (
      <div className="bg-gray-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Photo Gallery</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
            <Camera className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-400">No photos yet</p>
          <p className="text-sm text-gray-500 mt-1">Capture your first selfie!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-2xl p-6 animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Photo Gallery</h3>
        <button
          onClick={onClose}
          className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-gray-300 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 max-h-60 overflow-y-auto">
        {images.map((image, index) => (
          <div key={index} className="relative group aspect-square">
            <img
              src={image}
              alt={`Captured photo ${index + 1}`}
              className="w-full h-full object-cover rounded-lg"
            />
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center">
              <button
                onClick={() => onDownload(image, index)}
                className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-colors"
                title="Download Photo"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {images.length > 0 && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-400">
            {images.length} photo{images.length !== 1 ? 's' : ''} captured
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;