import s from './input.module.scss';
import { Box } from '@chakra-ui/react';
import clsx from 'clsx';
import type { ReactNode } from 'react';

interface InputProps {
  id: string;
  type?: 'text' | 'password';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  trailing?: ReactNode;
}

export const Input = ({ id, type = 'text', value, onChange, placeholder, trailing }: InputProps) => {
  const hasTrailing = trailing !== undefined && trailing !== null;

  return (
    <Box className={s.wrapper}>
      <input
        className={clsx(s.input, hasTrailing && s.inputTrailing)}
        id={id}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        value={value}
      />
      {hasTrailing && <Box className={s.trailing}>{trailing}</Box>}
    </Box>
  );
};
