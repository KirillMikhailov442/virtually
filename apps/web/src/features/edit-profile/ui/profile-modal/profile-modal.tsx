import { getUserNameInitials } from '../../lib/user-name';
import { profileSchema, type ProfileFormValues } from '../../model/profile.schema';
import s from './profile-modal.module.scss';
import { Box, Button, Input } from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ApiError, ApiErrorCode } from '@virtually/http';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';

import { useTranslations } from '@shared/i18n';
import { Modal, ModalId, useModal } from '@shared/modal';
import { Field, toaster } from '@shared/ui';

import { useSession, useUpdateProfile } from '@entities/session';
import { MAX_EMAIL_LENGTH, MAX_NAME_LENGTH, UserAvatar, type IUserResponse } from '@entities/user';

const getProfileFormValues = (user: IUserResponse | null): ProfileFormValues => {
  if (user === null) {
    return { surname: '', name: '', email: '' };
  }

  return { surname: user.surname, name: user.name, email: user.email };
};

const getUpdateProfileErrorDescription = (error: unknown): string | undefined => {
  if (error instanceof ApiError && error.code === ApiErrorCode.ValidationError && error.details !== null) {
    return error.details.map((detail) => detail.message).join('; ');
  }

  return undefined;
};

export const ProfileModal = () => {
  const t = useTranslations();
  const { isOpen, close } = useModal(ModalId.Profile);
  const { session } = useSession();
  const { updateProfile, isPending } = useUpdateProfile();
  const schema = useMemo(() => profileSchema(t), [t]);
  const user = session.user;

  const {
    register,
    reset,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(schema),
    defaultValues: getProfileFormValues(user),
  });

  useEffect(() => {
    if (isOpen) {
      reset(getProfileFormValues(user));
    }
  }, [isOpen, reset, user]);

  const submit = async (values: ProfileFormValues): Promise<void> => {
    try {
      await updateProfile(values);
      toaster.create({ title: t('profileModal.success'), type: 'success' });
    } catch (error) {
      if (error instanceof ApiError && error.code === ApiErrorCode.EmailAlreadyExists) {
        const message = t('profileModal.errors.emailAlreadyExists');

        setError('email', { message });
        toaster.create({ title: message, type: 'error' });

        return;
      }

      toaster.create({
        title: t('profileModal.errors.submitFailed'),
        description: getUpdateProfileErrorDescription(error),
        type: 'error',
      });
    }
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
            disabled={isPending}
            flex="1"
            fontSize="15px"
            fontWeight="600"
            form="profile-form"
            height="var(--v-control)"
            loading={isPending}
            type="submit"
            whiteSpace="nowrap"
          >
            {t('profileModal.save')}
          </Button>
        </Box>
      }
      onClose={close}
      open={isOpen}
      pending={isPending}
      title={t('profileModal.title')}
    >
      <form className={s.form} id="profile-form" noValidate onSubmit={handleSubmit(submit)}>
        <Box className={s.profile}>
          <span aria-hidden="true" className={s.profileAvatar}>
            <UserAvatar
              avatarUrl={user?.avatarUrl ?? null}
              initials={getUserNameInitials(user?.name ?? '', user?.surname ?? '')}
            />
          </span>
        </Box>
        <Field error={errors.surname?.message} htmlFor="profile-surname" label={t('profileModal.lastName')}>
          <Input autoComplete="family-name" id="profile-surname" maxLength={MAX_NAME_LENGTH} {...register('surname')} />
        </Field>
        <Field error={errors.name?.message} htmlFor="profile-name" label={t('profileModal.firstName')}>
          <Input autoComplete="given-name" id="profile-name" maxLength={MAX_NAME_LENGTH} {...register('name')} />
        </Field>
        <Field error={errors.email?.message} htmlFor="profile-email" label={t('profileModal.email')}>
          <Input
            autoComplete="email"
            id="profile-email"
            maxLength={MAX_EMAIL_LENGTH}
            type="email"
            {...register('email')}
          />
        </Field>
      </form>
    </Modal>
  );
};
