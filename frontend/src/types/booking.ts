export interface BookingRequest {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
  apartmentId?: string;
  apartmentLabel?: string;
  floorId?: string;
  floorLabel?: string;
  website?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  partial?: boolean;
}
