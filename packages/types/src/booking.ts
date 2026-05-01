import { BookingStatus } from './enums';

export interface Booking {
  id: string;
  tenantId: string;
  customerId: string;
  serviceId: string;
  employeeId?: string;
  vehicleDescription: string;
  scheduledAt: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
