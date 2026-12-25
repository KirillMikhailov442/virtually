import { useSignOutAllSessions } from '../../hooks/use-sign-out-all-sessions';
import { SessionsList } from '../sessions-list';
import { Button } from '@chakra-ui/react';
import { LogOut } from 'lucide-react';

import { useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';

export const SessionsModal = () => {
  const t = useTranslations();
  const { isOpen, close } = useModal(ModalId.Sessions);
  const { signOutAll, isPending } = useSignOutAllSessions();

  return (
    <Modal
      closeLabel={t('modal.close')}
      footer={
        <Button
          _hover={{ bg: 'app.hover', borderColor: 'app.danger' }}
          bg="transparent"
          borderColor="app.line"
          borderRadius="var(--v-radius-control)"
          borderWidth="1px"
          color="app.danger"
          disabled={isPending}
          fontSize="14px"
          fontWeight="600"
          gap="8px"
          height="var(--v-control)"
          loading={isPending}
          onClick={() => {
            void signOutAll();
          }}
          whiteSpace="nowrap"
          width="100%"
        >
          <LogOut aria-hidden="true" size={16} strokeWidth={1.8} />
          <span>{t('sessions.signOutAll')}</span>
        </Button>
      }
      onClose={close}
      open={isOpen}
      pending={isPending}
      title={t('sessions.title')}
    >
      <SessionsList enabled={isOpen} />
    </Modal>
  );
};
