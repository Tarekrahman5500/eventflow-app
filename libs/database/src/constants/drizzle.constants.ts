export const TABLE_NAMES = {
  USERS: 'users',
} as const;

export const ENUM_NAMES = {
  USER_ROLE: 'user_role',
} as const;

export const USER_COLUMNS = {
  ID: 'id',
  NAME: 'name',
  EMAIL: 'email',
  PASSWORD: 'password',
  ROLE: 'role',
  CREATED_AT: 'created_at',
  UPDATED_AT: 'updated_at',
} as const;
