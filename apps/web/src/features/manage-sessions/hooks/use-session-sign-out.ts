import { getSessionTitle } from '../lib/get-session-title';
import type { IUseSessionSignOutResult } from '../types';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useSetAtom } from 'jotai';

import { clearAccessToken } from '@shared/api';
import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { askConfirm, ModalId, useModal } from '@shared/modal';
import { toaster } from '@shared/ui';

import { resetSessionAtom, useRevokeSession, type ISessionResponse } from '@entities/session';

export const useSessionSignOut = (session: ISessionResponse): IUseSessionSignOutResult => {
  const t = useTranslations();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const resetSession = useSetAtom(resetSessionAtom);
  const { close } = useModal(ModalId.Sessions);
  const revokeMutation = useRevokeSession();

  const signOut = async (): Promise<void> => {
    const result = await askConfirm({
      title: t('sessions.confirmSignOutTitle'),
      description: t('sessions.confirmSignOutDescription', { device: getSessionTitle(session, t) }),
      apply: t('sessions.signOut'),
    });

    if (result !== 'ok') {
      return;
    }

    try {
      await revokeMutation.mutateAsync(session.sessionId);
    } catch {
      toaster.create({ title: t('sessions.signOutFailed'), type: 'error' });

      return;
    }

    if (session.current) {
      close();
      clearAccessToken();
      resetSession();
      queryClient.clear();
      void navigate({ to: RoutePath.SignIn, replace: true });

      return;
    }

    toaster.create({ title: t('sessions.signedOut'), type: 'success' });
  };

  return { signOut, isPending: revokeMutation.isPending };
};
