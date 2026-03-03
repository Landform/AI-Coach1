export interface City {
  name: string;
  country: string;
  lat: number;
  lng: number;
  tz: number;
}

export const CITIES: City[] = [
  // India
  { name: "Mumbai", country: "India", lat: 19.076, lng: 72.8777, tz: 5.5 },
  { name: "Delhi", country: "India", lat: 28.6139, lng: 77.209, tz: 5.5 },
  { name: "Bangalore", country: "India", lat: 12.9716, lng: 77.5946, tz: 5.5 },
  { name: "Chennai", country: "India", lat: 13.0827, lng: 80.2707, tz: 5.5 },
  { name: "Kolkata", country: "India", lat: 22.5726, lng: 88.3639, tz: 5.5 },
  { name: "Hyderabad", country: "India", lat: 17.385, lng: 78.4867, tz: 5.5 },
  { name: "Pune", country: "India", lat: 18.5204, lng: 73.8567, tz: 5.5 },
  { name: "Ahmedabad", country: "India", lat: 23.0225, lng: 72.5714, tz: 5.5 },
  { name: "Jaipur", country: "India", lat: 26.9124, lng: 75.7873, tz: 5.5 },
  { name: "Lucknow", country: "India", lat: 26.8467, lng: 80.9462, tz: 5.5 },
  { name: "Kochi", country: "India", lat: 9.9312, lng: 76.2673, tz: 5.5 },
  { name: "Goa", country: "India", lat: 15.2993, lng: 74.124, tz: 5.5 },
  { name: "Varanasi", country: "India", lat: 25.3176, lng: 82.9739, tz: 5.5 },
  // USA
  { name: "New York", country: "USA", lat: 40.7128, lng: -74.006, tz: -5 },
  { name: "Los Angeles", country: "USA", lat: 34.0522, lng: -118.2437, tz: -8 },
  { name: "Chicago", country: "USA", lat: 41.8781, lng: -87.6298, tz: -6 },
  {
    name: "San Francisco",
    country: "USA",
    lat: 37.7749,
    lng: -122.4194,
    tz: -8,
  },
  { name: "Seattle", country: "USA", lat: 47.6062, lng: -122.3321, tz: -8 },
  { name: "Boston", country: "USA", lat: 42.3601, lng: -71.0589, tz: -5 },
  { name: "Miami", country: "USA", lat: 25.7617, lng: -80.1918, tz: -5 },
  { name: "Austin", country: "USA", lat: 30.2672, lng: -97.7431, tz: -6 },
  // Europe
  { name: "London", country: "UK", lat: 51.5074, lng: -0.1278, tz: 0 },
  { name: "Paris", country: "France", lat: 48.8566, lng: 2.3522, tz: 1 },
  { name: "Berlin", country: "Germany", lat: 52.52, lng: 13.405, tz: 1 },
  {
    name: "Amsterdam",
    country: "Netherlands",
    lat: 52.3676,
    lng: 4.9041,
    tz: 1,
  },
  { name: "Madrid", country: "Spain", lat: 40.4168, lng: -3.7038, tz: 1 },
  { name: "Rome", country: "Italy", lat: 41.9028, lng: 12.4964, tz: 1 },
  { name: "Dublin", country: "Ireland", lat: 53.3498, lng: -6.2603, tz: 0 },
  // Asia
  { name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, tz: 9 },
  {
    name: "Singapore",
    country: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    tz: 8,
  },
  { name: "Hong Kong", country: "China", lat: 22.3193, lng: 114.1694, tz: 8 },
  { name: "Shanghai", country: "China", lat: 31.2304, lng: 121.4737, tz: 8 },
  { name: "Seoul", country: "South Korea", lat: 37.5665, lng: 126.978, tz: 9 },
  { name: "Bangkok", country: "Thailand", lat: 13.7563, lng: 100.5018, tz: 7 },
  { name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, tz: 4 },
  // Australia
  {
    name: "Sydney",
    country: "Australia",
    lat: -33.8688,
    lng: 151.2093,
    tz: 10,
  },
  {
    name: "Melbourne",
    country: "Australia",
    lat: -37.8136,
    lng: 144.9631,
    tz: 10,
  },
  // Canada
  { name: "Toronto", country: "Canada", lat: 43.6532, lng: -79.3832, tz: -5 },
  {
    name: "Vancouver",
    country: "Canada",
    lat: 49.2827,
    lng: -123.1207,
    tz: -8,
  },
];

export function searchCities(query: string): City[] {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  return CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q),
  ).slice(0, 6);
}
