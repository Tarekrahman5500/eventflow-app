import { applyDecorators, SetMetadata, UseGuards } from '@nestjs/common';

import { AuthGuard } from '../guards/auth.guard';

export const IS_AUTH_KEY = 'isAuth';
export const Auth = () =>
  applyDecorators(SetMetadata(IS_AUTH_KEY, true), UseGuards(AuthGuard));
