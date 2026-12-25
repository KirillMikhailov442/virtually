import type { LucideIcon } from 'lucide-react';

export interface IProfileMenuItemView {
  id: string;
  label: string;
  value?: string;
  icon: LucideIcon;
  closeOnSelect: boolean;
  dividerBefore?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface IProfileMenuItems {
  items: readonly IProfileMenuItemView[];
  logoutItem: IProfileMenuItemView;
}
