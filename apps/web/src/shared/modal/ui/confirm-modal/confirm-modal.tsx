import { useConfirmConfig, useModal, useSetConfirmConfig } from '../../hooks';
import { ModalId } from '../../model';
import { resolveConfirm } from '../../service';
import type { IConfirmConfig } from '../../types';
import { Modal } from '../modal';
import { useEffect, useState } from 'react';

import { useTranslations } from '@shared/i18n';

export const ConfirmModal = () => {
  const t = useTranslations();
  const { isOpen } = useModal(ModalId.Confirm);
  const config = useConfirmConfig();
  const setConfig = useSetConfirmConfig();
  const [displayedConfig, setDisplayedConfig] = useState<IConfirmConfig | null>(null);

  useEffect(() => {
    if (config !== null) {
      setDisplayedConfig(config);
    }
  }, [config]);

  return (
    <Modal
      closeLabel={t('modal.close')}
      confirm
      description={displayedConfig?.description}
      footer={{
        applyText: displayedConfig?.apply ?? t('confirm.apply'),
        cancelText: displayedConfig?.cancel ?? t('confirm.cancel'),
        onApply: () => resolveConfirm('ok'),
        onCancel: () => resolveConfirm(null),
      }}
      onClose={() => resolveConfirm(null)}
      onExitComplete={() => {
        setDisplayedConfig(null);
        setConfig(null);
      }}
      open={isOpen}
      title={displayedConfig?.title ?? t('confirm.title')}
    />
  );
};
