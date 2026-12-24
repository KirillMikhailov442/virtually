import type { ButtonProps, InputProps } from '@chakra-ui/react';
import { IconButton, Input, InputGroup, useControllableState } from '@chakra-ui/react';
import { Eye, EyeOff } from 'lucide-react';
import { forwardRef } from 'react';

import { useTranslations } from '@shared/i18n';

export interface PasswordInputProps extends InputProps {
  defaultVisible?: boolean;
  visible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(props, ref) {
  const { defaultVisible = false, visible: visibleProp, onVisibleChange, ...rest } = props;
  const [visible, setVisible] = useControllableState({
    value: visibleProp,
    defaultValue: defaultVisible,
    onChange: onVisibleChange,
  });

  return (
    <InputGroup
      endElement={
        <VisibilityTrigger
          disabled={rest.disabled}
          onPointerDown={(event) => {
            if (rest.disabled === true || event.button !== 0) {
              return;
            }

            event.preventDefault();
            setVisible(!visible);
          }}
        >
          {visible ? (
            <EyeOff aria-hidden="true" size={20} strokeWidth={1.8} />
          ) : (
            <Eye aria-hidden="true" size={20} strokeWidth={1.8} />
          )}
        </VisibilityTrigger>
      }
    >
      <Input {...rest} ref={ref} type={visible ? 'text' : 'password'} />
    </InputGroup>
  );
});

const VisibilityTrigger = forwardRef<HTMLButtonElement, ButtonProps>(function VisibilityTrigger(props, ref) {
  const t = useTranslations();

  return (
    <IconButton
      ref={ref}
      aria-label={t('passwordInput.toggleVisibility')}
      aspectRatio="square"
      height="calc(100% - {spacing.2})"
      me="-2"
      size="sm"
      tabIndex={-1}
      variant="ghost"
      {...props}
    />
  );
});
