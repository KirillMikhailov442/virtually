import { parseRoomId } from '../../lib/parse-room-id';
import { useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';
import { Field, Input } from '@shared/ui';

export const JoinCallModal = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const { isOpen, close } = useModal(ModalId.CallJoin);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (isOpen) {
      setCode('');
      setError(undefined);
    }
  }, [isOpen]);

  const join = (): void => {
    const roomId = parseRoomId(code);

    if (roomId === null) {
      setError(t('join.invalid'));

      return;
    }

    close();
    void navigate({ to: RoutePath.Lobby, params: { callId: roomId } });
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
      <Field error={error} htmlFor="join-call-code" label={t('join.codeLabel')}>
        <Input
          id="join-call-code"
          onChange={(value) => {
            setCode(value);
            setError(undefined);
          }}
          placeholder={t('join.codePlaceholder')}
          value={code}
        />
      </Field>
    </Modal>
  );
};
