import type { ModalFooterOptions } from '../../types';
import { Button, Dialog } from '@chakra-ui/react';

interface ModalFooterProps {
  options: ModalFooterOptions;
}

export const ModalFooter = ({ options }: ModalFooterProps) => (
  <Dialog.Footer display="flex" gap="12px" padding={0}>
    {options.cancelText !== undefined && (
      <Button
        _hover={{ bg: 'app.hover' }}
        bg="app.btn"
        borderRadius="var(--v-radius-control)"
        color="app.fg"
        flex="1"
        fontSize="15px"
        fontWeight="600"
        height="var(--v-control)"
        onClick={options.onCancel}
        whiteSpace="nowrap"
      >
        {options.cancelText}
      </Button>
    )}
    <Button
      _hover={{ bg: 'app.accentHover' }}
      bg="app.accent"
      borderRadius="var(--v-radius-control)"
      color="app.onAccent"
      disabled={options.applyDisabled}
      flex="1"
      fontSize="15px"
      fontWeight="600"
      height="var(--v-control)"
      loading={options.loading}
      onClick={options.onApply}
      whiteSpace="nowrap"
    >
      {options.applyText}
    </Button>
  </Dialog.Footer>
);
