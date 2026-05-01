import { describe, it, expect } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import { Tenant, TenantStatus } from '../entities/tenant.entity';

function makeTenant(status: TenantStatus): Tenant {
  const t = new Tenant();
  t.status = status;
  return t;
}

describe('Tenant FSM', () => {
  describe('PENDING', () => {
    it('can transition to ACTIVE', () => {
      const tenant = makeTenant(TenantStatus.PENDING);
      tenant.transition(TenantStatus.ACTIVE);
      expect(tenant.status).toBe(TenantStatus.ACTIVE);
    });

    it('cannot transition to SUSPENDED', () => {
      const tenant = makeTenant(TenantStatus.PENDING);
      expect(() => tenant.transition(TenantStatus.SUSPENDED)).toThrow(
        BadRequestException,
      );
    });

    it('cannot transition to INACTIVE', () => {
      const tenant = makeTenant(TenantStatus.PENDING);
      expect(() => tenant.transition(TenantStatus.INACTIVE)).toThrow(
        BadRequestException,
      );
    });
  });

  describe('ACTIVE', () => {
    it('can transition to SUSPENDED', () => {
      const tenant = makeTenant(TenantStatus.ACTIVE);
      tenant.transition(TenantStatus.SUSPENDED);
      expect(tenant.status).toBe(TenantStatus.SUSPENDED);
    });

    it('can transition to INACTIVE', () => {
      const tenant = makeTenant(TenantStatus.ACTIVE);
      tenant.transition(TenantStatus.INACTIVE);
      expect(tenant.status).toBe(TenantStatus.INACTIVE);
    });

    it('cannot transition to PENDING', () => {
      const tenant = makeTenant(TenantStatus.ACTIVE);
      expect(() => tenant.transition(TenantStatus.PENDING)).toThrow(
        BadRequestException,
      );
    });
  });

  describe('SUSPENDED', () => {
    it('can transition to ACTIVE', () => {
      const tenant = makeTenant(TenantStatus.SUSPENDED);
      tenant.transition(TenantStatus.ACTIVE);
      expect(tenant.status).toBe(TenantStatus.ACTIVE);
    });

    it('can transition to INACTIVE', () => {
      const tenant = makeTenant(TenantStatus.SUSPENDED);
      tenant.transition(TenantStatus.INACTIVE);
      expect(tenant.status).toBe(TenantStatus.INACTIVE);
    });
  });

  describe('INACTIVE', () => {
    it('can transition to ACTIVE', () => {
      const tenant = makeTenant(TenantStatus.INACTIVE);
      tenant.transition(TenantStatus.ACTIVE);
      expect(tenant.status).toBe(TenantStatus.ACTIVE);
    });

    it('cannot transition to SUSPENDED', () => {
      const tenant = makeTenant(TenantStatus.INACTIVE);
      expect(() => tenant.transition(TenantStatus.SUSPENDED)).toThrow(
        BadRequestException,
      );
    });
  });

  describe('isActive()', () => {
    it('returns true only when ACTIVE', () => {
      expect(makeTenant(TenantStatus.ACTIVE).isActive()).toBe(true);
      expect(makeTenant(TenantStatus.PENDING).isActive()).toBe(false);
      expect(makeTenant(TenantStatus.SUSPENDED).isActive()).toBe(false);
      expect(makeTenant(TenantStatus.INACTIVE).isActive()).toBe(false);
    });
  });
});
