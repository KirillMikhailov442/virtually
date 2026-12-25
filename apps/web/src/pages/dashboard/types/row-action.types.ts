import type { LucideIcon } from 'lucide-react';

export interface IRowActionView {
  id: string;
  label: string;
  icon: LucideIcon;
  onSelect: () => void;
  disabled?: boolean;
}
