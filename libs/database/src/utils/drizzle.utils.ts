import { uuid, timestamp } from 'drizzle-orm/pg-core';

export const uuidColumn = (name: string) => uuid(name).defaultRandom();
export const createdAtColumn = (name = 'created_at') => timestamp(name).defaultNow().notNull();
export const updatedAtColumn = (name = 'updated_at') => timestamp(name).defaultNow().notNull();

export const pgEnumValues = <T extends Record<string, string>>(obj: T): [T[keyof T], ...T[keyof T][]] =>
  Object.values(obj) as [T[keyof T], ...T[keyof T][]];
