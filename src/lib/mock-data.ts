import type { Hotel } from "@/types/hotel";

export const hotels: Hotel[] = [
  {
    id: "1",
    name: "Bermuda Triangle Beach Resort",
    location: "Atlantic Ocean",
    country: "Bermuda",
    price: 1200,
    rating: 4.8,
    reviewCount: 432,
    images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"],
    description: "Pure seawater is rich and attractive natural scene with dreamy activities and festivals. Experience the mystery and beauty of the Bermuda Triangle.",
    facilities: ["wifi", "parking", "gym", "cafe", "restaurant", "ac"],
    duration: "5 Days",
    distance: "620 KM",
    temperature: "36°C",
    category: "resort",
  },
  {
    id: "2",
    name: "Bali Paradise Villa",
    location: "Ubud, Indonesia",
    country: "Indonesia",
    price: 850,
    rating: 4.9,
    reviewCount: 567,
    images: ["https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"],
    description: "Tropical paradise with stunning rice terraces, temples, and beautiful beaches. Immerse yourself in Balinese culture and serenity.",
    facilities: ["wifi", "pool", "spa", "restaurant", "ac"],
    duration: "7 Days",
    distance: "1200 KM",
    temperature: "30°C",
    category: "villa",
  },
  {
    id: "3",
    name: "Swiss Alps Lodge",
    location: "Zermatt, Switzerland",
    country: "Switzerland",
    price: 2100,
    rating: 4.7,
    reviewCount: 321,
    images: ["https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800"],
    description: "Breathtaking mountain views with world-class skiing and hiking. A perfect winter or summer retreat in the heart of the Alps.",
    facilities: ["wifi", "ski", "spa", "restaurant", "fireplace"],
    duration: "4 Days",
    distance: "800 KM",
    temperature: "5°C",
    category: "hotel",
  },
  {
    id: "4",
    name: "Santorini Sunset Villa",
    location: "Oia, Greece",
    country: "Greece",
    price: 1800,
    rating: 4.9,
    reviewCount: 654,
    images: ["https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800"],
    description: "Iconic blue-domed architecture with stunning caldera views. Watch the world-famous Santorini sunset from your private terrace.",
    facilities: ["wifi", "pool", "restaurant", "bar", "ac"],
    duration: "5 Days",
    distance: "900 KM",
    temperature: "28°C",
    category: "villa",
  },
  {
    id: "5",
    name: "The River Front Resort",
    location: "New York, US",
    country: "United States",
    price: 145,
    rating: 4.5,
    reviewCount: 234,
    images: ["https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"],
    description: "Luxurious riverside resort with breathtaking waterfall views and spa services. Perfect for a relaxing weekend getaway.",
    facilities: ["wifi", "parking", "gym", "pool", "restaurant", "ac"],
    duration: "3 Days",
    distance: "120 KM",
    temperature: "25°C",
    category: "resort",
  },
  {
    id: "6",
    name: "Grand Palace Hotel",
    location: "Bangkok, Thailand",
    country: "Thailand",
    price: 230,
    rating: 4.6,
    reviewCount: 345,
    images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"],
    description: "Elegant hotel near the Grand Palace with traditional Thai hospitality. Experience the vibrant culture of Bangkok.",
    facilities: ["wifi", "pool", "spa", "restaurant", "bar", "ac"],
    duration: "4 Days",
    distance: "350 KM",
    temperature: "32°C",
    category: "hotel",
  },
  {
    id: "7",
    name: "Marina Bay Sands",
    location: "Singapore",
    country: "Singapore",
    price: 450,
    rating: 4.8,
    reviewCount: 891,
    images: ["https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800"],
    description: "Iconic hotel with the world's largest rooftop infinity pool. Enjoy stunning views of the Singapore skyline.",
    facilities: ["wifi", "pool", "gym", "casino", "restaurant", "spa"],
    duration: "3 Days",
    distance: "200 KM",
    temperature: "31°C",
    category: "hotel",
  },
  {
    id: "8",
    name: "Paris, France Hotel",
    location: "Paris, France",
    country: "France",
    price: 1000,
    rating: 4.9,
    reviewCount: 891,
    images: ["https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"],
    description: "Luxury hotel near the Eiffel Tower with classic Parisian charm. Experience the romance and culture of the City of Light.",
    facilities: ["wifi", "restaurant", "bar", "concierge", "ac"],
    duration: "5 Days",
    distance: "620 KM",
    temperature: "22°C",
    category: "hotel",
  },
  {
    id: "9",
    name: "Gardens by the Bay Suite",
    location: "Singapore",
    country: "Singapore",
    price: 380,
    rating: 4.7,
    reviewCount: 456,
    images: ["https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800"],
    description: "Modern luxury suite overlooking the famous Supertree Grove. A perfect blend of nature and urban sophistication.",
    facilities: ["wifi", "pool", "gym", "restaurant", "garden"],
    duration: "3 Days",
    distance: "200 KM",
    temperature: "31°C",
    category: "hotel",
  },
];

export function getHotelById(id: string): Hotel | undefined {
  return hotels.find((h) => h.id === id);
}

export function searchHotels(query: string): Hotel[] {
  if (!query) return hotels;
  const lower = query.toLowerCase();
  return hotels.filter(
    (h) =>
      h.name.toLowerCase().includes(lower) ||
      h.location.toLowerCase().includes(lower) ||
      h.country.toLowerCase().includes(lower)
  );
}

export function getHotelsByCategory(category: string): Hotel[] {
  if (category === "All") return hotels;
  return hotels.filter((h) => h.category === category.toLowerCase());
}
