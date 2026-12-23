import { confirmConfigAtom, ModalId, modalParamsAtom, openModalIdsAtom } from '../model';
import type { IConfirmConfig } from '../types';
import { getDefaultStore } from 'jotai';

const confirmResolvers = new Set<(value: 'ok' | null) => void>();

export const openModal = (id: ModalId, params?: unknown): void => {
  const store = getDefaultStore();

  if (params !== undefined) {
    store.set(modalParamsAtom, (prev) => ({ ...prev, [id]: params }));
  }

  store.set(openModalIdsAtom, (prev) => (prev.includes(id) ? prev : [...prev, id]));
};

export const closeModal = (id: ModalId): void => {
  getDefaultStore().set(openModalIdsAtom, (prev) => prev.filter((modalId) => modalId !== id));
};

export const askConfirm = (config: IConfirmConfig): Promise<'ok' | null> =>
  new Promise((resolve) => {
    confirmResolvers.add(resolve);
    getDefaultStore().set(confirmConfigAtom, config);
    openModal(ModalId.Confirm);
  });

export const resolveConfirm = (result: 'ok' | null): void => {
  for (const resolve of confirmResolvers) {
    resolve(result);
  }

  confirmResolvers.clear();
  closeModal(ModalId.Confirm);
};
