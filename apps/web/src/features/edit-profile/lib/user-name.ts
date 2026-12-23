import type { IUserName } from '../types';

export const splitUserName = (name: string): IUserName => {
  const [firstName = '', ...surnameParts] = name.split(' ');

  return { firstName, lastName: surnameParts.join(' ') };
};

export const getUserNameInitials = (name: string): string => {
  const [firstName = '', lastName = ''] = name.split(' ');

  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};
