import { Tenant, TenantStatus } from '../entities/tenant.entity';
import { TenantSettings } from '../entities/tenant-settings.entity';

export class TenantSettingsResponseDto {
  employeeSelectionEnabled: boolean;
  onlinePaymentEnabled: boolean;
  guestBrowseEnabled: boolean;
  emailNotificationsEnabled: boolean;

  static from(settings: TenantSettings): TenantSettingsResponseDto {
    const dto = new TenantSettingsResponseDto();
    dto.employeeSelectionEnabled = settings.employeeSelectionEnabled;
    dto.onlinePaymentEnabled = settings.onlinePaymentEnabled;
    dto.guestBrowseEnabled = settings.guestBrowseEnabled;
    dto.emailNotificationsEnabled = settings.emailNotificationsEnabled;
    return dto;
  }
}

export class TenantResponseDto {
  id: string;
  name: string;
  slug: string;
  customDomain: string | null;
  logoUrl: string | null;
  primaryColor: string | null;
  status: TenantStatus;
  settings: TenantSettingsResponseDto;
  createdAt: Date;
  updatedAt: Date;

  static from(tenant: Tenant): TenantResponseDto {
    const dto = new TenantResponseDto();
    dto.id = tenant.id;
    dto.name = tenant.name;
    dto.slug = tenant.slug;
    dto.customDomain = tenant.customDomain;
    dto.logoUrl = tenant.logoUrl;
    dto.primaryColor = tenant.primaryColor;
    dto.status = tenant.status;
    dto.settings = TenantSettingsResponseDto.from(tenant.settings);
    dto.createdAt = tenant.createdAt;
    dto.updatedAt = tenant.updatedAt;
    return dto;
  }
}
