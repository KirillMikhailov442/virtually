export const getUserNameInitials = (name: string, surname: string): string => {
  return `${name.charAt(0)}${surname.charAt(0)}`.toUpperCase();
};
