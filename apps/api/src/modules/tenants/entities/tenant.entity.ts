import { Entity, Column, OneToOne } from 'typeorm';
import { BadRequestException } from '@nestjs/common';
import { BaseEntity } from '@/common/entities/base.entity';
import { TenantSettings } from './tenant-settings.entity';

export enum TenantStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  INACTIVE = 'INACTIVE',
}

const ALLOWED_TRANSITIONS: Record<TenantStatus, TenantStatus[]> = {
  [TenantStatus.PENDING]: [TenantStatus.ACTIVE],
  [TenantStatus.ACTIVE]: [TenantStatus.SUSPENDED, TenantStatus.INACTIVE],
  [TenantStatus.SUSPENDED]: [TenantStatus.ACTIVE, TenantStatus.INACTIVE],
  [TenantStatus.INACTIVE]: [TenantStatus.ACTIVE],
};

@Entity('tenants')
export class Tenant extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  slug: string;

  @Column({ name: 'custom_domain', type: 'varchar', length: 255, nullable: true })
  customDomain: string | null;

  @Column({ name: 'logo_url', type: 'varchar', length: 500, nullable: true })
  logoUrl: string | null;

  @Column({ name: 'primary_color', type: 'varchar', length: 7, nullable: true })
  primaryColor: string | null;

  @Column({
    type: 'enum',
    enum: TenantStatus,
    default: TenantStatus.PENDING,
  })
  status: TenantStatus;

  @OneToOne(() => TenantSettings, (settings) => settings.tenant, {
    cascade: true,
    eager: true,
  })
  settings: TenantSettings;

  transition(next: TenantStatus): void {
    const allowed = ALLOWED_TRANSITIONS[this.status];
    if (!allowed.includes(next)) {
      throw new BadRequestException(
        `Invalid transition: ${this.status} → ${next}`,
      );
    }
    this.status = next;
  }

  isActive(): boolean {
    return this.status === TenantStatus.ACTIVE;
  }
}
