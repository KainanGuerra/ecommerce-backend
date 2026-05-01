import { IsEnum } from 'class-validator';
import { TenantStatus } from '../entities/tenant.entity';

export class TransitionTenantDto {
  @IsEnum(TenantStatus)
  status: TenantStatus;
}
