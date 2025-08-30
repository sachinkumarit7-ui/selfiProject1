export interface CapturedPhoto {
  id: string;
  dataUrl: string;
  timestamp: Date;
  filename: string;
}

export interface CameraError {
  code: string;
  message: string;
}

export interface CameraConstraints {
  video: {
    width?: { ideal: number };
    height?: { ideal: number };
    facingMode?: string;
    deviceId?: { exact: string };
  };
  audio: boolean;
}