export interface CreateFacilityInput {
  facilityName: string;
  description: string;

  sportTypes: string[];
  amenities: string[];
  equipment: string[];

  fullAddress: string;
  city: string;
  state: string;
  pincode: string;

  latitude: number;
  longitude: number;
  googleMapsUrl?: string;

  surfaceType: string;
  dimensions?: string;
  capacity: number;

  operatingHours: any; // JSON
  basePrice: number;
}
