import { ConfirmModal } from '@shared/modal';
import { CreateCallModal } from '@features/create-call';

export const ModalsHost = () => {
  return (
    <>
      <CreateCallModal />
      <ConfirmModal />
    </>
  );
};
