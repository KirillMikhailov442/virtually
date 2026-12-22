import type { IMediaDevices, MediaDeviceStatus } from '../types';
import { useCallback, useEffect, useRef, useState } from 'react';

export const useMediaDevices = (): IMediaDevices => {
  const [status, setStatus] = useState<MediaDeviceStatus>('idle');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const request = useCallback(async (): Promise<void> => {
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      streamRef.current = media;
      setStream(media);
      setMicEnabled(media.getAudioTracks().some((track) => track.enabled));
      setCameraEnabled(media.getVideoTracks().some((track) => track.enabled));
      setStatus('ready');
    } catch {
      setStatus('denied');
    }
  }, []);

  const toggleMic = useCallback((): void => {
    const next = !micEnabled;

    streamRef.current?.getAudioTracks().forEach((track) => {
      track.enabled = next;
    });
    setMicEnabled(next);
  }, [micEnabled]);

  const toggleCamera = useCallback((): void => {
    const next = !cameraEnabled;

    streamRef.current?.getVideoTracks().forEach((track) => {
      track.enabled = next;
    });
    setCameraEnabled(next);
  }, [cameraEnabled]);

  return { status, stream, micEnabled, cameraEnabled, request, toggleMic, toggleCamera };
};
