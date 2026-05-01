import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from '../entities/tenant.entity';
import { TenantSettings } from '../entities/tenant-settings.entity';

@Injectable()
export class TenantRepository {
  constructor(
    @InjectRepository(Tenant)
    private readonly repo: Repository<Tenant>,
    @InjectRepository(TenantSettings)
    private readonly settingsRepo: Repository<TenantSettings>,
  ) {}

  async findById(id: string): Promise<Tenant | null> {
    return this.repo.findOne({ where: { id } });
  }

  async findBySlug(slug: string): Promise<Tenant | null> {
    return this.repo.findOne({ where: { slug } });
  }

  async findByCustomDomain(domain: string): Promise<Tenant | null> {
    return this.repo.findOne({ where: { customDomain: domain } });
  }

  async findBySlugOrDomain(host: string): Promise<Tenant | null> {
    return this.repo
      .createQueryBuilder('tenant')
      .leftJoinAndSelect('tenant.settings', 'settings')
      .where('tenant.slug = :host OR tenant.custom_domain = :host', { host })
      .getOne();
  }

  async findAll(skip: number, take: number): Promise<[Tenant[], number]> {
    return this.repo.findAndCount({
      order: { createdAt: 'DESC' },
      skip,
      take,
    });
  }

  async save(tenant: Tenant): Promise<Tenant> {
    return this.repo.save(tenant);
  }

  async saveSettings(settings: TenantSettings): Promise<TenantSettings> {
    return this.settingsRepo.save(settings);
  }

  async existsBySlug(slug: string): Promise<boolean> {
    return this.repo.existsBy({ slug });
  }
}
