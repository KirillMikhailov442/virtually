import s from './recording-badge.module.scss';
import { Box } from '@chakra-ui/react';

import { useTranslations } from '@shared/i18n';

export const RecordingBadge = () => {
  const t = useTranslations();

  return (
    <Box as="span" className={s.badge}>
      <Box as="span" className={s.dot} />
      {t('room.recording')}
    </Box>
  );
};
