import { UserProfile } from './enums';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  profile: UserProfile;
  createdAt: string;
  updatedAt: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  profile: UserProfile;
  activeTenantId: string | null;
}
