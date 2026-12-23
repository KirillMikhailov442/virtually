import s from './field.module.scss';
import { Box } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface FieldProps {
  htmlFor: string;
  label: string;
  error?: string;
  children: ReactNode;
}

export const Field = ({ htmlFor, label, error, children }: FieldProps) => (
  <Box className={s.field}>
    <label className={s.fieldLabel} htmlFor={htmlFor}>
      {label}
    </label>
    {children}
    {error !== undefined && <Box className={s.fieldError}>{error}</Box>}
  </Box>
);
