import { useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';
import { Field, Input } from '@shared/ui';

import { DEFAULT_LOBBY_ID } from '@entities/call';

export const JoinCallModal = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const { isOpen, close } = useModal(ModalId.CallJoin);
  const [code, setCode] = useState('');

  useEffect(() => {
    if (isOpen) {
      setCode('');
    }
  }, [isOpen]);

  const join = (): void => {
    close();
    void navigate({ to: RoutePath.Lobby, params: { callId: code.trim() || DEFAULT_LOBBY_ID } });
  };

  return (
    <Modal
      closeLabel={t('modal.close')}
      footer={{
        applyText: t('join.action'),
        cancelText: t('confirm.cancel'),
        onApply: join,
        onCancel: close,
      }}
      onClose={close}
      open={isOpen}
      title={t('join.title')}
    >
      <Field htmlFor="join-call-code" label={t('join.codeLabel')}>
        <Input id="join-call-code" onChange={setCode} placeholder={t('join.codePlaceholder')} value={code} />
      </Field>
    </Modal>
  );
};
