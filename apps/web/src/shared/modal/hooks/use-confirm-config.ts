import { confirmConfigAtom } from '../model';
import type { IConfirmConfig } from '../types';
import { useAtomValue } from 'jotai';

export const useConfirmConfig = (): IConfirmConfig | null => {
  return useAtomValue(confirmConfigAtom);
};
