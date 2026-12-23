import { useModal } from '../../hooks';
import { ModalId } from '../../model';
import type { ModalFooterOptions } from '../../types';
import { ModalFooter } from '../modal-footer';
import { Dialog } from '@chakra-ui/react';
import { X } from 'lucide-react';
import { isValidElement, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel?: string;
  description?: string;
  children?: ReactNode;
  footer?: ModalFooterOptions | ReactNode;
  pending?: boolean;
  closeDisabled?: boolean;
  confirm?: boolean;
  onExitComplete?: () => void;
}

const isFooterOptions = (footer: ModalProps['footer']): footer is ModalFooterOptions =>
  footer !== null && typeof footer === 'object' && !Array.isArray(footer) && !isValidElement(footer);

export const Modal = ({
  open,
  onClose,
  title,
  closeLabel,
  description,
  children,
  footer,
  pending,
  closeDisabled,
  confirm,
  onExitComplete,
}: ModalProps) => {
  const { isOpen: confirmOpen } = useModal(ModalId.Confirm);
  const isPending = pending ?? (isFooterOptions(footer) ? (footer.loading ?? false) : false);
  const canDismiss = closeDisabled !== true && !isPending && (!confirmOpen || confirm === true);
  const hasDescription = description !== undefined;

  return (
    <Dialog.Root
      closeOnEscape={canDismiss}
      closeOnInteractOutside={canDismiss}
      onExitComplete={onExitComplete}
      onOpenChange={({ open: nextOpen }) => {
        if (!nextOpen) onClose();
      }}
      open={open}
    >
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content
          bg="app.card"
          borderRadius="var(--v-radius-card)"
          display="flex"
          flexDirection="column"
          gap="20px"
          maxHeight="calc(100dvh - 48px)"
          maxWidth="520px"
          padding="28px"
        >
          <Dialog.Header alignItems="center" display="flex" justifyContent="space-between" padding={0}>
            <Dialog.Title fontSize="22px" fontWeight="700">
              {title}
            </Dialog.Title>
            <Dialog.CloseTrigger
              _hover={{ bg: 'app.hover', color: 'app.fg' }}
              aria-label={closeLabel}
              borderRadius="full"
              color="app.muted"
              cursor="pointer"
              display="flex"
              insetEnd="auto"
              marginBottom="-8px"
              marginEnd="-8px"
              marginStart="auto"
              marginTop="-8px"
              padding="8px"
              position="static"
              top="auto"
            >
              <X size={20} strokeWidth={2} />
            </Dialog.CloseTrigger>
          </Dialog.Header>
          <Dialog.Body display="flex" flexDirection="column" gap="16px" overflowY="auto" padding={0}>
            {hasDescription && (
              <Dialog.Description color="app.muted" fontSize="15px" margin={0}>
                {description}
              </Dialog.Description>
            )}
            {children}
          </Dialog.Body>
          {isFooterOptions(footer) ? <ModalFooter options={footer} /> : footer}
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
};
