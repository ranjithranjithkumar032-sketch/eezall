
export interface AssetMedia {
  id?: number;
  image?: string;
  file?: string;
  media_url?: string;
  is_primary?: boolean;
}

export interface Asset {
  id: number;
  name: string;
  brand?: string;
  model?: string;
  condition?: string;
  status?: string;
  category?: {
    id: number;
    name: string;
  };
  media?: AssetMedia[];
}

export interface Listing {
  id: number;
  title: string;
  description?: string;
  rental_price: string;
  pricing_model?: string;
  security_deposit?: string;
  city?: string;
  area?: string;
  pincode?: string;
  is_delivery_available?: boolean;
  is_self_pickup_available?: boolean;
  status?: string;
  asset: Asset;
}

export interface ListingResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Listing[];
}
