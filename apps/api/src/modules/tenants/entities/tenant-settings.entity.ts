import { Entity, Column, OneToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '@/common/entities/base.entity';
import { Tenant } from './tenant.entity';

@Entity('tenant_settings')
export class TenantSettings extends BaseEntity {
  @OneToOne(() => Tenant, (tenant) => tenant.settings)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Tenant;

  @Column({ name: 'tenant_id', type: 'varchar', length: 26 })
  tenantId: string;

  @Column({ name: 'employee_selection_enabled', type: 'boolean', default: false })
  employeeSelectionEnabled: boolean;

  @Column({ name: 'online_payment_enabled', type: 'boolean', default: false })
  onlinePaymentEnabled: boolean;

  @Column({ name: 'guest_browse_enabled', type: 'boolean', default: true })
  guestBrowseEnabled: boolean;

  @Column({ name: 'email_notifications_enabled', type: 'boolean', default: false })
  emailNotificationsEnabled: boolean;
}
