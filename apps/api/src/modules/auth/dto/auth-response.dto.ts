import { UserProfile } from '@kairus/types';
import { User } from '@/modules/users/entities/user.entity';

export class AuthResponseDto {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    profile: UserProfile;
  };

  static from(user: User, accessToken: string): AuthResponseDto {
    const dto = new AuthResponseDto();
    dto.accessToken = accessToken;
    dto.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl,
      profile: user.profile,
    };
    return dto;
  }
}
