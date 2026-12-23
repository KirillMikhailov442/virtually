import { formatToday } from '../../lib/call-date';
import { generateInviteLink } from '../../lib/generate-invite-link';
import { DEFAULT_FROM, DEFAULT_TO } from '../../model/create-call.const';
import { createCallSchema, type CreateCallFormValues } from '../../model/create-call.schema';
import type { CallSubmitMode } from '../../types';
import { CreateCallField } from '../create-call-field';
import s from './create-call.module.scss';
import { Box, Button, Input } from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { RoutePath } from '@shared/config';
import { useLocale, useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';
import { DatePicker } from '@shared/ui';
import { useCreateCall } from '@entities/call';
import type { ICallCreateRequest } from '@entities/call';

export const CreateCallModal = () => {
  const t = useTranslations();
  const { locale } = useLocale();
  const navigate = useNavigate();
  const { isOpen, close } = useModal(ModalId.CallCreate);
  const createCall = useCreateCall(locale);
  const schema = useMemo(() => createCallSchema(t), [t]);

  const {
    control,
    register,
    reset,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCallFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', date: formatToday(), from: DEFAULT_FROM, to: DEFAULT_TO, link: '', record: true },
  });

  const link = watch('link');

  useEffect(() => {
    if (isOpen) {
      reset({
        name: '',
        date: formatToday(),
        from: DEFAULT_FROM,
        to: DEFAULT_TO,
        link: generateInviteLink(),
        record: true,
      });
    }
  }, [isOpen, reset]);

  const submit = (values: CreateCallFormValues, mode: CallSubmitMode): void => {
    const request: ICallCreateRequest = {
      name: values.name,
      dateIso: values.date,
      from: values.from,
      to: values.to,
      record: values.record,
    };

    createCall.mutate(request, {
      onSuccess: (call) => {
        close();

        if (mode === 'now') {
          void navigate({ to: RoutePath.Lobby, params: { callId: call.id } });
        }
      },
    });
  };

  const copyLink = (): void => {
    void navigator.clipboard.writeText(link);
  };

  return (
    <Modal
      closeLabel={t('modal.close')}
      footer={
        <Box display="flex" gap="12px">
          <Button
            _hover={{ bg: 'app.hover' }}
            bg="app.btn"
            borderRadius="var(--v-radius-control)"
            color="app.fg"
            disabled={createCall.isPending}
            flex="1"
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={handleSubmit((values) => submit(values, 'schedule'))}
            whiteSpace="nowrap"
          >
            {t('createCall.schedule')}
          </Button>
          <Button
            _hover={{ bg: 'app.accentHover' }}
            bg="app.accent"
            borderRadius="var(--v-radius-control)"
            color="app.onAccent"
            disabled={createCall.isPending}
            flex="1"
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={handleSubmit((values) => submit(values, 'now'))}
            whiteSpace="nowrap"
          >
            {t('createCall.startNow')}
          </Button>
        </Box>
      }
      onClose={close}
      open={isOpen}
      pending={createCall.isPending}
      title={t('newCall.title')}
    >
      <CreateCallField error={errors.name?.message} htmlFor="create-call-name" label={t('createCall.nameLabel')}>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <Input id="create-call-name" onChange={(event) => field.onChange(event.target.value)} value={field.value} />
          )}
        />
      </CreateCallField>
      <CreateCallField error={errors.date?.message} htmlFor="create-call-date" label={t('createCall.dateLabel')}>
        <Controller
          control={control}
          name="date"
          render={({ field }) => (
            <DatePicker
              id="create-call-date"
              min={formatToday()}
              onChange={(value) => field.onChange(value)}
              placeholder={t('createCall.datePlaceholder')}
              value={field.value}
            />
          )}
        />
      </CreateCallField>
      <Box className={s.timeRow}>
        <CreateCallField error={errors.from?.message} htmlFor="create-call-from" label={t('createCall.fromLabel')}>
          <Controller
            control={control}
            name="from"
            render={({ field }) => (
              <Input
                id="create-call-from"
                onChange={(event) => field.onChange(event.target.value)}
                placeholder={t('createCall.timePlaceholder')}
                value={field.value}
              />
            )}
          />
        </CreateCallField>
        <CreateCallField error={errors.to?.message} htmlFor="create-call-to" label={t('createCall.toLabel')}>
          <Controller
            control={control}
            name="to"
            render={({ field }) => (
              <Input
                id="create-call-to"
                onChange={(event) => field.onChange(event.target.value)}
                placeholder={t('createCall.timePlaceholder')}
                value={field.value}
              />
            )}
          />
        </CreateCallField>
      </Box>
      <CreateCallField htmlFor="create-call-link" label={t('createCall.linkLabel')}>
        <Box className={s.linkRow}>
          <Controller
            control={control}
            name="link"
            render={({ field }) => (
              <Input
                id="create-call-link"
                onChange={(event) => field.onChange(event.target.value)}
                value={field.value}
              />
            )}
          />
          <Button
            _hover={{ bg: 'app.hover' }}
            bg="app.btn"
            borderRadius="var(--v-radius-control)"
            className={s.linkButton}
            color="app.fg"
            fontSize="13px"
            fontWeight="600"
            onClick={copyLink}
            paddingInline="10px"
            whiteSpace="nowrap"
          >
            {t('createCall.copy')}
          </Button>
        </Box>
      </CreateCallField>
      <label className={s.record}>
        <input className={s.recordInput} type="checkbox" {...register('record')} />
        {t('createCall.recordLabel')}
      </label>
    </Modal>
  );
};
