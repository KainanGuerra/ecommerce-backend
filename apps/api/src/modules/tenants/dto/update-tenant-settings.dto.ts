import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateTenantSettingsDto {
  @IsOptional()
  @IsBoolean()
  employeeSelectionEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  onlinePaymentEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  guestBrowseEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  emailNotificationsEnabled?: boolean;
}
