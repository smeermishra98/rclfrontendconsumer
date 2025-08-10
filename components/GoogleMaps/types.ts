type MatchedSubstring = {
  length: number;
  offset: number;
};

type MainTextMatchedSubstring = {
  length: number;
  offset: number;
};

type StructuredFormatting = {
  main_text: string;
  main_text_matched_substrings: MainTextMatchedSubstring[];
  secondary_text: string;
};

type Term = {
  offset: number;
  value: string;
};

export type Location = {
  description: string;
  matched_substrings: MatchedSubstring[];
  place_id: string;
  reference: string;
  structured_formatting: StructuredFormatting;
  terms: Term[];
  types: string[];
};

type AddressComponent = {
  long_name: string;
  short_name: string;
  types: string[];
};

type Bounds = {
  south: number;
  west: number;
  north: number;
  east: number;
};

type LocationCoordinates = {
  lat: () => number;
  lng: () => number;
};

type Viewport = {
  south: number;
  west: number;
  north: number;
  east: number;
};

type Geometry = {
  bounds: Bounds;
  location: LocationCoordinates;
  location_type: string;
  viewport: Viewport;
};

export type LocationDetails = {
  address_components: AddressComponent[];
  formatted_address: string;
  geometry: Geometry;
  place_id: string;
  types: string[];
};

export type AddressDetails = {
  id: number;
  areapincode: {}; // You may want to specify the type of this property if possible
  city: {
      id: number;
      name: string;
      display_name: string;
      customer_zone: number;
  };
  created_at: string;
  updated_at: string;
  name: string | null;
  house_number: string;
  street_name: string;
  address_line1: string;
  address_line2: string;
  latitude: string;
  longitude: string;
  mobile: string | null;
  email: string | null;
  is_active: boolean;
  booking_for: string;
  designation: string | null;
  customer_pincode: string;
  customer_verified_longitude: string | null;
  customer_verified_latitude: string | null;
  location_request_status: string | null;
  shared_non_servisable_area: boolean;
  latest_location_updated_at: string | null;
  pickup_latitude: string | null;
  pickup_longitude: string | null;
  user: string;
  lead: number;
}

