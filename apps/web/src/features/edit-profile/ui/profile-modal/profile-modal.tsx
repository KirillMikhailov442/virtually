import { getUserNameInitials, splitUserName } from '../../lib/user-name';
import { MAX_EMAIL_LENGTH, MAX_NAME_LENGTH } from '../../model/profile.const';
import { profileSchema, type ProfileFormValues } from '../../model/profile.schema';
import s from './profile-modal.module.scss';
import { Box, Button, Input } from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';

import { useLocale, useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';
import { Field } from '@shared/ui';

import { USER } from '@entities/user';

export const ProfileModal = () => {
  const t = useTranslations();
  const { locale } = useLocale();
  const { isOpen, close } = useModal(ModalId.Profile);
  const schema = useMemo(() => profileSchema(t), [t]);
  const user = USER[locale];

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...splitUserName(user.name), email: user.email },
  });

  useEffect(() => {
    if (isOpen) {
      reset({ ...splitUserName(user.name), email: user.email });
    }
  }, [isOpen, reset, user]);

  const submit = (): void => {
    close();
  };

  return (
    <Modal
      closeLabel={t('modal.close')}
      footer={
        <Box display="flex" gap="12px">
          <Button
            _hover={{ bg: 'app.accentHover' }}
            bg="app.accent"
            borderRadius="var(--v-radius-control)"
            color="app.onAccent"
            flex="1"
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={handleSubmit(submit)}
            whiteSpace="nowrap"
          >
            {t('profileModal.save')}
          </Button>
        </Box>
      }
      onClose={close}
      open={isOpen}
      title={t('profileModal.title')}
    >
      <Box className={s.profile}>
        <span aria-hidden="true" className={s.profileAvatar}>
          {getUserNameInitials(user.name)}
        </span>
      </Box>
      <Field error={errors.lastName?.message} htmlFor="profile-last-name" label={t('profileModal.lastName')}>
        <Input id="profile-last-name" maxLength={MAX_NAME_LENGTH} {...register('lastName')} />
      </Field>
      <Field error={errors.firstName?.message} htmlFor="profile-first-name" label={t('profileModal.firstName')}>
        <Input id="profile-first-name" maxLength={MAX_NAME_LENGTH} {...register('firstName')} />
      </Field>
      <Field error={errors.email?.message} htmlFor="profile-email" label={t('profileModal.email')}>
        <Input id="profile-email" maxLength={MAX_EMAIL_LENGTH} {...register('email')} />
      </Field>
    </Modal>
  );
};
