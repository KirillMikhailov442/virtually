import type { ModalId } from '../model/modal.const';

export interface IConfirmConfig {
  title?: string;
  description?: string;
  apply?: string;
  cancel?: string;
}

export type ModalParams = Partial<Record<ModalId, unknown>>;

export interface ModalFooterOptions {
  applyText?: string;
  cancelText?: string;
  onApply?: () => void;
  onCancel?: () => void;
  loading?: boolean;
  applyDisabled?: boolean;
}
