import {
  BadRequestException,
  Inject,
  Injectable,
  OnModuleInit,
} from '@nestjs/common';
import { KAFKA_SERVICE_NAME, KAFKA_TOPICS } from '@app/kafka';
import { ClientKafka } from '@nestjs/microservices';
import { SERVICES } from '@app/common';
import type {
  RegisterResponseDto,
  LoginResponseDto,
  ProfileResponseDto,
} from '@app/common';
import { DatabaseService, Users } from '@app/database';
import { eq } from 'drizzle-orm';

import { LoginDto, RegisterDto } from './schemas';
import { PasswordService } from './password.service';
import { JwtTokenService } from './jwt-token.service';
import type { JwtPayload } from '@app/common';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    @Inject(KAFKA_SERVICE_NAME) private readonly kafkaService: ClientKafka,
    private readonly dbService: DatabaseService,
    private readonly passwordService: PasswordService,
    private readonly jwtTokenService: JwtTokenService,
  ) {}

  async onModuleInit() {
    // connect to kafka
    await this.kafkaService.connect();
  }
  getData(): { message: string } {
    return {
      message: `${SERVICES.AUTH_SERVICE} is running`,
    };
  }

  simulateUserRegistration(email: string) {
    // publish to kafka
    this.kafkaService.emit(KAFKA_TOPICS.USER_REGISTERED, {
      email,
      timestamp: new Date().toISOString(),
    });
    return {
      message: 'User registered successfully with email: ' + email + '',
    };
  }

  async registerUser(dto: RegisterDto): Promise<RegisterResponseDto> {
    // Check user exist on db or not by email
    const existingUser = await this.dbService.db
      .select()
      .from(Users)
      .where(eq(Users.email, dto.email))
      .limit(1);
    if (existingUser.length > 0) {
      throw new BadRequestException('User already exists');
    }
    // Hash the password before insert
    const hashedPassword = await this.passwordService.hash(dto.password);
    // Insert new user
    const [user] = await this.dbService.db
      .insert(Users)
      .values({
        ...dto,
        password: hashedPassword,
      })
      .returning();

    // Now send user register event to kafka
    this.kafkaService.emit(KAFKA_TOPICS.USER_REGISTERED, {
      userId: user.id,
      email: dto.email,
      timestamp: new Date().toISOString(),
    });

    return { message: 'User registered successfully', userId: user.id };
  }

  // now login

  async login(dto: LoginDto): Promise<LoginResponseDto> {
    // Find user by email
    const [user] = await this.dbService.db
      .select()
      .from(Users)
      .where(eq(Users.email, dto.email))
      .limit(1);

    if (!user) {
      throw new BadRequestException('Invalid credentials');
    }

    // Verify password
    const isMatch = await this.passwordService.verify(
      user.password,
      dto.password,
    );

    if (!isMatch) {
      throw new BadRequestException('Invalid credentials');
    }

    // Create payload matching JwtPayload type
    const payload: JwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    // Sign both tokens via injected JwtTokenService
    const accessToken = this.jwtTokenService.signAccessToken(payload);
    const refreshToken = this.jwtTokenService.signRefreshToken(payload);

    this.kafkaService.emit(KAFKA_TOPICS.USER_LOGGED_IN, {
      userId: user.id,
      timestamp: new Date().toISOString(),
    });

    return {
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  }

  // now get profile
  async getProfile(userId: string): Promise<ProfileResponseDto> {
    const [user] = await this.dbService.db
      .select()
      .from(Users)
      .where(eq(Users.id, userId))
      .limit(1);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }
}
