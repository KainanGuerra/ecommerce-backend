import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '@/common/entities/base.entity';
import { UserProfile } from '@kairus/types';

@Entity('users')
export class User extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  password: string | null;

  @Column({ name: 'avatar_url', type: 'varchar', length: 500, nullable: true })
  avatarUrl: string | null;

  @Column({ name: 'google_id', type: 'varchar', length: 255, nullable: true, unique: true })
  googleId: string | null;

  @Column({ type: 'enum', enum: UserProfile, default: UserProfile.CUSTOMER })
  profile: UserProfile;

  @Column({ name: 'active_tenant_id', type: 'varchar', length: 26, nullable: true })
  activeTenantId: string | null;

  hasPassword(): boolean {
    return this.password !== null;
  }
}
