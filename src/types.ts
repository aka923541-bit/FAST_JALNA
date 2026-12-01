export type ApplicationStatus = 'pending' | 'approved' | 'in_production' | 'completed' | 'rejected';

export interface BusinessApplication {
  id: string;
  businessName: string;
  ownerName: string;
  phone: string;
  category: string;
  address: string;
  description: string;
  imageUrls: string[];
  status: ApplicationStatus;
  createdAt: number;
  updatedAt: number;
  adminNotes?: string;
  videoUrl?: string;
  trackingCode: string;
}

export interface AdminUser {
  email: string;
  isAdmin: boolean;
}
