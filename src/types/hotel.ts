export interface Hotel {
  id: string;
  name: string;
  location: string;
  country: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  facilities: string[];
  duration?: string;
  distance?: string;
  temperature?: string;
  category: "hotel" | "resort" | "villa" | "hostel";
}

export interface SearchFilters {
  city: string;
  checkIn: Date | null;
  checkOut: Date | null;
  classType: "economy" | "premium" | "business" | "first";
  adults: number;
  children: number;
  infants: number;
  priceRange: [number, number];
  rating: number;
  accommodationType: string;
}

export interface TourDetail {
  id: string;
  name: string;
  location: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
}
