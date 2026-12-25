import { useCreateCall } from '../../hooks/use-create-call';
import { formatToday, getDefaultSchedule } from '../../lib/call-date';
import { toCallSubmitMode } from '../../lib/call-submit-mode';
import { toCreateRoomRequest } from '../../lib/to-create-room-request';
import { DEFAULT_MAX_PARTICIPANTS, MAX_PARTICIPANTS, MIN_PARTICIPANTS } from '../../model/create-call.const';
import { createCallSchema, type CreateCallFormValues } from '../../model/create-call.schema';
import s from './create-call.module.scss';
import { Box, Button, Input, Tabs } from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { RoutePath } from '@shared/config';
import { useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';
import { DatePicker, Field, PasswordInput } from '@shared/ui';

export const CreateCallModal = () => {
  const t = useTranslations();
  const navigate = useNavigate();
  const { isOpen, close } = useModal(ModalId.CallCreate);
  const { createCall, isPending } = useCreateCall();
  const schema = useMemo(() => createCallSchema(t), [t]);
  const defaultSchedule = getDefaultSchedule();

  const {
    control,
    reset,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateCallFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      ...defaultSchedule,
      maxParticipants: DEFAULT_MAX_PARTICIPANTS,
      password: '',
      mode: 'now',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        name: '',
        ...getDefaultSchedule(),
        maxParticipants: DEFAULT_MAX_PARTICIPANTS,
        password: '',
        mode: 'now',
      });
    }
  }, [isOpen, reset]);

  const mode = watch('mode');
  const submitLabel = mode === 'now' ? t('createCall.startNow') : t('createCall.schedule');
  const startError = errors.startDate?.message ?? errors.startTime?.message;
  const endError = errors.endDate?.message ?? errors.endTime?.message;

  const submit = async (values: CreateCallFormValues): Promise<void> => {
    const result = await createCall(toCreateRoomRequest(values), values.mode);

    if (result === null) {
      return;
    }

    close();

    if (result.isStarted) {
      void navigate({ to: RoutePath.Lobby, params: { callId: result.room.id } });
    }
  };

  return (
    <Modal
      closeLabel={t('modal.close')}
      footer={
        <Button
          _hover={{ bg: 'app.accentHover' }}
          bg="app.accent"
          borderRadius="var(--v-radius-control)"
          color="app.onAccent"
          disabled={isPending}
          fontSize="15px"
          fontWeight="600"
          height="var(--v-control)"
          onClick={() => {
            void handleSubmit(submit)();
          }}
          whiteSpace="nowrap"
          width="100%"
        >
          {submitLabel}
        </Button>
      }
      onClose={close}
      open={isOpen}
      pending={isPending}
      title={t('newCall.title')}
    >
      <Tabs.Root
        onValueChange={(details) => setValue('mode', toCallSubmitMode(details.value))}
        value={mode}
        variant="plain"
      >
        <Tabs.List borderBottomWidth="1px" borderColor="app.line" borderRadius="0" gap="4px" width="100%">
          <Tabs.Trigger
            _hover={{ color: 'app.fg' }}
            _selected={{ borderColor: 'app.accent', color: 'app.fg' }}
            borderBottomColor="transparent"
            borderBottomWidth="2px"
            borderRadius="0"
            color="app.muted"
            cursor="pointer"
            flex="1"
            fontSize="14px"
            fontWeight="600"
            height="40px"
            justifyContent="center"
            marginBottom="-1px"
            paddingInline="8px"
            value="now"
          >
            {t('createCall.startNow')}
          </Tabs.Trigger>
          <Tabs.Trigger
            _hover={{ color: 'app.fg' }}
            _selected={{ borderColor: 'app.accent', color: 'app.fg' }}
            borderBottomColor="transparent"
            borderBottomWidth="2px"
            borderRadius="0"
            color="app.muted"
            cursor="pointer"
            flex="1"
            fontSize="14px"
            fontWeight="600"
            height="40px"
            justifyContent="center"
            marginBottom="-1px"
            paddingInline="8px"
            value="schedule"
          >
            {t('createCall.schedule')}
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>
      <Field error={errors.name?.message} htmlFor="create-call-name" label={t('createCall.nameLabel')}>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <Input
              id="create-call-name"
              onChange={(event) => field.onChange(event.target.value)}
              placeholder={t('createCall.namePlaceholder')}
              value={field.value}
            />
          )}
        />
      </Field>
      {mode === 'schedule' && (
        <>
          <Field error={startError} htmlFor="create-call-start-date" label={t('createCall.startLabel')}>
            <Box className={s.dateTimeRow}>
              <Controller
                control={control}
                name="startDate"
                render={({ field }) => (
                  <DatePicker
                    id="create-call-start-date"
                    min={formatToday()}
                    onChange={field.onChange}
                    placeholder={t('createCall.datePlaceholder')}
                    value={field.value}
                  />
                )}
              />
              <Controller
                control={control}
                name="startTime"
                render={({ field }) => (
                  <Input
                    aria-label={t('createCall.startTimeLabel')}
                    id="create-call-start-time"
                    onChange={(event) => field.onChange(event.target.value)}
                    type="time"
                    value={field.value}
                  />
                )}
              />
            </Box>
          </Field>
          <Field error={endError} htmlFor="create-call-end-date" label={t('createCall.endLabel')}>
            <Box className={s.dateTimeRow}>
              <Controller
                control={control}
                name="endDate"
                render={({ field }) => (
                  <DatePicker
                    id="create-call-end-date"
                    min={formatToday()}
                    onChange={field.onChange}
                    placeholder={t('createCall.datePlaceholder')}
                    value={field.value}
                  />
                )}
              />
              <Controller
                control={control}
                name="endTime"
                render={({ field }) => (
                  <Input
                    aria-label={t('createCall.endTimeLabel')}
                    id="create-call-end-time"
                    onChange={(event) => field.onChange(event.target.value)}
                    type="time"
                    value={field.value}
                  />
                )}
              />
            </Box>
          </Field>
        </>
      )}
      {mode === 'now' && (
        <Box
          bg="app.bg"
          borderColor="app.line"
          borderRadius="var(--v-radius-control)"
          borderWidth="1px"
          color="app.muted"
          fontSize="14px"
          lineHeight="1.45"
          padding="12px 14px"
        >
          {t('createCall.nowHint')}
        </Box>
      )}
      <Box className={s.timeRow}>
        <Field
          error={errors.maxParticipants?.message}
          htmlFor="create-call-max-participants"
          label={t('createCall.maxParticipantsLabel')}
        >
          <Controller
            control={control}
            name="maxParticipants"
            render={({ field }) => (
              <Input
                id="create-call-max-participants"
                max={MAX_PARTICIPANTS}
                min={MIN_PARTICIPANTS}
                onChange={(event) => field.onChange(Number(event.target.value))}
                type="number"
                value={field.value}
              />
            )}
          />
        </Field>
        <Field error={errors.password?.message} htmlFor="create-call-password" label={t('createCall.passwordLabel')}>
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <PasswordInput
                autoComplete="new-password"
                id="create-call-password"
                onChange={(event) => field.onChange(event.target.value)}
                placeholder={t('createCall.passwordPlaceholder')}
                value={field.value}
              />
            )}
          />
        </Field>
      </Box>
    </Modal>
  );
};
