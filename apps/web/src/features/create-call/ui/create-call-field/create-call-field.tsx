import s from './create-call-field.module.scss';
import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface CreateCallFieldProps {
  htmlFor: string;
  label: string;
  error?: string;
  children: ReactNode;
}

export const CreateCallField = ({ htmlFor, label, error, children }: CreateCallFieldProps) => (
  <Box className={s.field}>
    <label className={s.fieldLabel} htmlFor={htmlFor}>
      {label}
    </label>
    {children}
    {error !== undefined && <Box className={s.fieldError}>{error}</Box>}
  </Box>
);
