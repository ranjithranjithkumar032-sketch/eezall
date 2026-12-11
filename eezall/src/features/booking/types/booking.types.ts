export interface RentalMedia {
  id: number;
  image: string | null;
  is_primary: boolean;
}

export interface RentalAsset {
  id: number;
  name: string;
  brand?: string;
  media?: RentalMedia[];
}

export interface RentalListing {
  id: number;
  title: string;
  rental_price: string;
  pricing_model_display?: string;
  security_deposit?: string;
  city?: string;
  area?: string;
  asset?: RentalAsset;
}

export interface RentalPricingSnapshot {
  base_rental_amount?: string;
  platform_fee?: string;
  delivery_fee?: string;
  security_deposit_amount?: string;
  total_amount_paid?: string;
}

export interface Rental {
  id: number;
  listing: RentalListing;
  start_datetime: string;
  end_datetime: string;
  fulfillment_type_display?: string;
  status: string;
  status_display?: string;

  delivery_city?: string;
  delivery_district?: string;
  delivery_locality?: string;
  delivery_pincode?: string;
  delivery_recipient_name?: string;

  prepayment_amount?: string;
  amount_paid?: string;
  amount_due_now?: string;
  delivery_otp?: string | null;
  handover_otp?: string | null;
  return_otp?: string | null;

  pricing_snapshot?: RentalPricingSnapshot;
  cancellation_reason?: string;
}

export interface RentalsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Rental[];
}