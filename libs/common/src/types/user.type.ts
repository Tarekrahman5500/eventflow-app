export type UserType = {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

export type UserPayload = Pick<UserType, 'id' | 'email'> & {
  roles: string[];
};

export type JwtPayload = {
  userId: string;
  email: string;
  role: string;
};
