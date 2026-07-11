import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserRole } from '@app/common';

import { AppService } from './app.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { Public } from './decorators/public.decorator';
import { Roles } from './decorators/roles.decorator';
import type { JwtPayload } from './strategies';
import { LoginDto, RegisterDto } from './schemas';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  getData() {
    return this.appService.getData();
  }

  @Public()
  @Post('register')
  registration(@Body() dto: RegisterDto) {
    return this.appService.registerUser(dto);
  }

  @Public()
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.appService.login(dto);
  }

  @Roles(UserRole.USER, UserRole.ADMIN)
  @Get('profile')
  getProfile(@CurrentUser() user: JwtPayload) {
    return this.appService.getProfile(user.userId);
  }
}
