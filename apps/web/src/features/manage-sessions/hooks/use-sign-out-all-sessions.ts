import type { IUseSignOutAllSessionsResult } from '../types';
import { useNavigate } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { askConfirm, ModalId, useModal } from '@shared/modal';

import { useLogoutAll } from '@entities/session';

export const useSignOutAllSessions = (): IUseSignOutAllSessionsResult => {
  const t = useTranslations();
  const navigate = useNavigate();
  const { close } = useModal(ModalId.Sessions);
  const logoutAllMutation = useLogoutAll();

  const signOutAll = async (): Promise<void> => {
    const result = await askConfirm({
      title: t('sessions.confirmSignOutAllTitle'),
      description: t('sessions.confirmSignOutAllDescription'),
      apply: t('sessions.signOutAll'),
    });

    if (result !== 'ok') {
      return;
    }

    logoutAllMutation.mutate(undefined, {
      onSettled: () => {
        close();
        void navigate({ to: RoutePath.SignIn, replace: true });
      },
    });
  };

  return { signOutAll, isPending: logoutAllMutation.isPending };
};
