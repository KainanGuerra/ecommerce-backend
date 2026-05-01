export interface TenantSettings {
  employeeSelectionEnabled: boolean;
  onlinePaymentEnabled: boolean;
  guestBrowseEnabled: boolean;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  primaryColor?: string;
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
}
