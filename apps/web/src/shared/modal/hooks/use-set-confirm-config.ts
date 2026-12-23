import { confirmConfigAtom } from '../model';
import type { IConfirmConfig } from '../types';
import { useSetAtom } from 'jotai';

export const useSetConfirmConfig = (): ((config: IConfirmConfig | null) => void) => {
  return useSetAtom(confirmConfigAtom);
};
