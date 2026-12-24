import { ConfirmModal } from '@shared/modal';

import { CreateCallModal } from '@features/create-call';
import { ProfileModal } from '@features/edit-profile';

export const ModalsHost = () => {
  return (
    <>
      <CreateCallModal />
      <ProfileModal />
      <ConfirmModal />
    </>
  );
};
