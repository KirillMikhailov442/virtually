import type { IConfirmConfig, ModalParams } from '../types/modal.types';
import type { ModalId } from './modal.const';
import { atom } from 'jotai';

export const openModalIdsAtom = atom<ModalId[]>([]);
export const modalParamsAtom = atom<ModalParams>({});
export const confirmConfigAtom = atom<IConfirmConfig | null>(null);
