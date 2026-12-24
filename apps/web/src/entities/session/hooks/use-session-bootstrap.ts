import { restoreSession } from '../lib/restore-session';
import { useEffect } from 'react';

export const useSessionBootstrap = (): void => {
  useEffect(() => {
    void restoreSession();
  }, []);
};
