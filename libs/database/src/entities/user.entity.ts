import { pgEnum, pgTable, varchar } from 'drizzle-orm/pg-core';
import { UserRole } from '@app/common';

import { TABLE_NAMES, ENUM_NAMES, USER_COLUMNS } from '../constants';
import {
  uuidColumn,
  createdAtColumn,
  updatedAtColumn,
  pgEnumValues,
} from '../utils';

export const UserRoleEnum = pgEnum(
  ENUM_NAMES.USER_ROLE,
  pgEnumValues(UserRole),
);

export const Users = pgTable(TABLE_NAMES.USERS, {
  id: uuidColumn(USER_COLUMNS.ID).primaryKey(),
  name: varchar(USER_COLUMNS.NAME, { length: 255 }).notNull(),
  email: varchar(USER_COLUMNS.EMAIL, { length: 255 }).notNull().unique(),
  password: varchar(USER_COLUMNS.PASSWORD, {
    length: 255,
  }).notNull(),
  role: UserRoleEnum(USER_COLUMNS.ROLE).notNull().default(UserRole.USER),
  createdAt: createdAtColumn(),
  updatedAt: updatedAtColumn(),
});

export type UserType = typeof Users.$inferSelect;

export type UserInsertType = typeof Users.$inferInsert;
