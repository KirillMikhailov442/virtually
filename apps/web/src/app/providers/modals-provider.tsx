import { ConfirmModal } from '@shared/modal';

import { CreateCallModal } from '@features/create-call';
import { ProfileModal } from '@features/edit-profile';
import { JoinCallModal } from '@features/join-call';

export const ModalsHost = () => {
  return (
    <>
      <CreateCallModal />
      <JoinCallModal />
      <ProfileModal />
      <ConfirmModal />
    </>
  );
};
