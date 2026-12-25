import { ConfirmModal } from '@shared/modal';

import { CreateCallModal } from '@features/create-call';
import { ProfileModal } from '@features/edit-profile';
import { JoinCallModal } from '@features/join-call';
import { SessionsModal } from '@features/manage-sessions';

export const ModalsHost = () => {
  return (
    <>
      <CreateCallModal />
      <JoinCallModal />
      <ProfileModal />
      <SessionsModal />
      <ConfirmModal />
    </>
  );
};
