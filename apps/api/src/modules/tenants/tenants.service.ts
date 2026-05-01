import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { TenantRepository } from './repositories/tenant.repository';
import { Tenant, TenantStatus } from './entities/tenant.entity';
import { TenantSettings } from './entities/tenant-settings.entity';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { UpdateTenantSettingsDto } from './dto/update-tenant-settings.dto';
import { TenantResponseDto } from './dto/tenant-response.dto';
import { PaginationDto, paginate, PaginatedResult } from '@/common/dto/pagination.dto';

@Injectable()
export class TenantsService {
  constructor(
    private readonly tenantRepository: TenantRepository,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateTenantDto): Promise<TenantResponseDto> {
    const slugTaken = await this.tenantRepository.existsBySlug(dto.slug);
    if (slugTaken) {
      throw new ConflictException(`Slug "${dto.slug}" is already in use`);
    }

    return this.dataSource.transaction(async (manager) => {
      const tenant = manager.create(Tenant, {
        name: dto.name,
        slug: dto.slug,
        primaryColor: dto.primaryColor ?? null,
        customDomain: null,
        logoUrl: null,
        status: TenantStatus.PENDING,
      });

      await manager.save(Tenant, tenant);

      const settings = manager.create(TenantSettings, {
        tenantId: tenant.id,
        employeeSelectionEnabled: false,
        onlinePaymentEnabled: false,
        guestBrowseEnabled: true,
        emailNotificationsEnabled: false,
      });

      await manager.save(TenantSettings, settings);
      tenant.settings = settings;

      return TenantResponseDto.from(tenant);
    });
  }

  async findAll(pagination: PaginationDto): Promise<PaginatedResult<TenantResponseDto>> {
    const [tenants, total] = await this.tenantRepository.findAll(
      pagination.skip,
      pagination.limit,
    );

    return paginate(
      tenants.map(TenantResponseDto.from),
      total,
      pagination,
    );
  }

  async findById(id: string): Promise<TenantResponseDto> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) throw new NotFoundException('Tenant not found');
    return TenantResponseDto.from(tenant);
  }

  async findBySlugOrDomain(host: string): Promise<TenantResponseDto> {
    const tenant = await this.tenantRepository.findBySlugOrDomain(host);
    if (!tenant) throw new NotFoundException('Tenant not found');
    return TenantResponseDto.from(tenant);
  }

  async update(id: string, dto: UpdateTenantDto): Promise<TenantResponseDto> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) throw new NotFoundException('Tenant not found');

    if (dto.name !== undefined) tenant.name = dto.name;
    if (dto.primaryColor !== undefined) tenant.primaryColor = dto.primaryColor;
    if (dto.logoUrl !== undefined) tenant.logoUrl = dto.logoUrl;

    const updated = await this.tenantRepository.save(tenant);
    return TenantResponseDto.from(updated);
  }

  async transition(id: string, next: TenantStatus): Promise<TenantResponseDto> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) throw new NotFoundException('Tenant not found');

    tenant.transition(next);

    const updated = await this.tenantRepository.save(tenant);
    return TenantResponseDto.from(updated);
  }

  async updateSettings(
    tenantId: string,
    dto: UpdateTenantSettingsDto,
  ): Promise<TenantResponseDto> {
    const tenant = await this.tenantRepository.findById(tenantId);
    if (!tenant) throw new NotFoundException('Tenant not found');

    const settings = tenant.settings;

    if (dto.employeeSelectionEnabled !== undefined)
      settings.employeeSelectionEnabled = dto.employeeSelectionEnabled;
    if (dto.onlinePaymentEnabled !== undefined)
      settings.onlinePaymentEnabled = dto.onlinePaymentEnabled;
    if (dto.guestBrowseEnabled !== undefined)
      settings.guestBrowseEnabled = dto.guestBrowseEnabled;
    if (dto.emailNotificationsEnabled !== undefined)
      settings.emailNotificationsEnabled = dto.emailNotificationsEnabled;

    await this.tenantRepository.saveSettings(settings);
    tenant.settings = settings;

    return TenantResponseDto.from(tenant);
  }
}
