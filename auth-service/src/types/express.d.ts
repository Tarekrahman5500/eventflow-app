import type { JwtPayload } from '@app/common';

declare global {
  namespace Express {
    interface User extends JwtPayload {}
  }
}
