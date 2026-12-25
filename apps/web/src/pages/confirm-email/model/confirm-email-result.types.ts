export type ConfirmEmailResultKind = 'confirmed' | 'already_confirmed' | 'invalid' | 'error';

export interface IConfirmEmailResult {
  kind: ConfirmEmailResultKind;
}
