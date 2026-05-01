import { ServiceStatus } from './enums';

export interface Service {
  id: string;
  tenantId: string;
  name: string;
  description?: string;
  durationMinutes: number;
  price?: number;
  status: ServiceStatus;
  createdAt: string;
  updatedAt: string;
}
