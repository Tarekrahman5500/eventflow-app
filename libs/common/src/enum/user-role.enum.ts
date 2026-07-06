export const UserRole = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  ORGANIZER: 'ORGANIZER',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
