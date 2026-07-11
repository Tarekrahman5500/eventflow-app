import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { SERVICES_PORT } from '@app/common';
import type {
  RegisterDto,
  LoginDto,
  RegisterResponseDto,
  LoginResponseDto,
  ProfileResponseDto,
} from '@app/common';

@Injectable()
export class AuthService {
  private readonly authBaseUrl = `http://localhost:${SERVICES_PORT.AUTH_SERVICE}/api`;

  constructor(private readonly httpService: HttpService) {}

  async register(data: RegisterDto): Promise<RegisterResponseDto> {
    const response = await firstValueFrom(
      this.httpService.post<RegisterResponseDto>(
        `${this.authBaseUrl}/register`,
        data,
      ),
    );
    return response.data;
  }

  async login(data: LoginDto): Promise<LoginResponseDto> {
    const response = await firstValueFrom(
      this.httpService.post<LoginResponseDto>(
        `${this.authBaseUrl}/login`,
        data,
      ),
    );
    return response.data;
  }

  async getProfile(token: string): Promise<ProfileResponseDto> {
    const response = await firstValueFrom(
      this.httpService.get<ProfileResponseDto>(`${this.authBaseUrl}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
    return response.data;
  }
}
