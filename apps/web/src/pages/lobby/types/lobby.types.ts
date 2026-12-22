export type MediaDeviceStatus = 'idle' | 'ready' | 'denied';

export interface IMediaDevices {
  status: MediaDeviceStatus;
  stream: MediaStream | null;
  micEnabled: boolean;
  cameraEnabled: boolean;
  request: () => Promise<void>;
  toggleMic: () => void;
  toggleCamera: () => void;
}
