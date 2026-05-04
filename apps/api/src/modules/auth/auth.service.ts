import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '@/modules/users/users.service';
import { User } from '@/modules/users/entities/user.entity';
import { JwtPayload, UserProfile } from '@kairus/types';
import { RegisterDto } from './dto/register.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { GoogleProfile } from './strategies/google.strategy';

const BCRYPT_ROUNDS = 12;

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponseDto> {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const hashed = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      password: hashed,
      profile: UserProfile.CUSTOMER,
    });

    const token = this.signToken(user);
    return AuthResponseDto.from(user, token);
  }

  async validateLocalUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (!user || !user.hasPassword()) return null;

    const valid = await bcrypt.compare(password, user.password!);
    return valid ? user : null;
  }

  async login(user: User): Promise<AuthResponseDto> {
    const token = this.signToken(user);
    return AuthResponseDto.from(user, token);
  }

  async googleLogin(googleProfile: GoogleProfile): Promise<AuthResponseDto> {
    let user = await this.usersService.findByGoogleId(googleProfile.googleId);

    if (!user) {
      user = await this.usersService.findByEmail(googleProfile.email);

      if (user) {
        user.googleId = googleProfile.googleId;
        if (!user.avatarUrl && googleProfile.avatarUrl) {
          user.avatarUrl = googleProfile.avatarUrl;
        }
        user = await this.usersService.save(user);
      } else {
        user = await this.usersService.create({
          name: googleProfile.name,
          email: googleProfile.email,
          googleId: googleProfile.googleId,
          avatarUrl: googleProfile.avatarUrl,
          profile: UserProfile.CUSTOMER,
        });
      }
    }

    const token = this.signToken(user);
    return AuthResponseDto.from(user, token);
  }

  async me(sub: string): Promise<User> {
    return this.usersService.findById(sub);
  }

  private signToken(user: User): string {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      profile: user.profile,
      activeTenantId: user.activeTenantId,
    };
    return this.jwtService.sign(payload);
  }
}
