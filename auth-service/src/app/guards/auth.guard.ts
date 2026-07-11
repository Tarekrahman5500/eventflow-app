import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';

import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { IS_AUTH_KEY } from '../decorators/auth.decorator';

@Injectable()
export class AuthGuard extends PassportAuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  override canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const isAuth = this.reflector.getAllAndOverride<boolean>(IS_AUTH_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isAuth) {
      return super.canActivate(context);
    }
    if (isPublic) {
      return true;
    }
    return super.canActivate(context);
  }
}
