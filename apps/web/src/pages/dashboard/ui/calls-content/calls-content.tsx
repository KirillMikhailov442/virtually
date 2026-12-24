import { CallsTable } from '../calls-table';
import { EmptyCalls } from '../empty-calls';
import s from './calls-content.module.scss';
import { Box } from '@chakra-ui/react';
import { Video } from 'lucide-react';

import { useTranslations } from '@shared/i18n';
import { ModalId, useModal } from '@shared/modal';

import type { ICallRecord } from '@entities/call';

interface CallsContentProps {
  calls: readonly ICallRecord[];
}

export const CallsContent = ({ calls }: CallsContentProps) => {
  const t = useTranslations();
  const { open: openCreateCall } = useModal(ModalId.CallCreate);

  if (calls.length === 0) {
    return (
      <EmptyCalls
        action={
          <Box
            _hover={{ bg: 'app.accentHover' }}
            as="button"
            bg="app.accent"
            borderRadius="var(--v-radius-control)"
            className={s.createButton}
            color="app.onAccent"
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={() => openCreateCall()}
            paddingInline="20px"
            whiteSpace="nowrap"
          >
            {t('newCall.create')}
          </Box>
        }
        description={t('calls.emptyDescription')}
        illustration={<Video size={48} strokeWidth={1.75} />}
        title={t('calls.emptyTitle')}
      />
    );
  }

  return <CallsTable calls={calls} />;
};
