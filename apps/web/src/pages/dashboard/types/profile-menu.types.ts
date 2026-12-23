import type { LucideIcon } from 'lucide-react';

export interface IProfileMenuItemView {
  id: string;
  label: string;
  value?: string;
  icon: LucideIcon;
  closeOnSelect: boolean;
  onSelect: () => void;
}
