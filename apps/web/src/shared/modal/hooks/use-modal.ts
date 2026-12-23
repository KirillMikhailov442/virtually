import { modalParamsAtom, openModalIdsAtom } from '../model';
import type { ModalId } from '../model';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMemo } from 'react';

export const useModal = <TParams = unknown>(id: ModalId) => {
  const openIds = useAtomValue(openModalIdsAtom);
  const params = useAtomValue(modalParamsAtom)[id] as TParams | undefined;
  const setOpenIds = useSetAtom(openModalIdsAtom);
  const setParams = useSetAtom(modalParamsAtom);

  return useMemo(
    () => ({
      isOpen: openIds.includes(id),
      params,
      open: (modalParams?: TParams) => {
        if (modalParams !== undefined) {
          setParams((prev) => ({ ...prev, [id]: modalParams }));
        }

        setOpenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      },
      close: () => setOpenIds((prev) => prev.filter((modalId) => modalId !== id)),
    }),
    [openIds, params, id, setOpenIds, setParams],
  );
};
