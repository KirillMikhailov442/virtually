import type { CallSubmitMode } from '../types';

export const toCallSubmitMode = (value: string): CallSubmitMode => {
  if (value === 'now') {
    return 'now';
  }

  return 'schedule';
};
