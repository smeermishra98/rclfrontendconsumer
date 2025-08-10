export interface Package {
  id: number,
  name: string,
  description: string,
  exclude_premium_slot: boolean,
  package_price: number,
  offer_price: number,
  addon_price: number,
  package_city_prices: {
    package_price: number,
    offer_price: number,
    addon_price: number,
    tat_time: string
  },
  parameter: number,
  is_addon: boolean,
  org_type: string,
  package_center_prices: any | null,
  package_center_address_prices: any | null,
  available: boolean,
  min_booking_amount_for_phlebo: number,
  phlebo_cost: number,
  slug: string,
  lpslug: string,
  no_patients: number | null,
  package_or_test: string,
  upgrade: any | null;
  addons: any | null
}

export interface Product {
  id: number;
  package: Package;
}

export interface Member {
  id: number,
  image?: string | null,
  customer_areapincode: {
    area: string,
    pincode: string
  },
  first_name: string,
  last_name: string,
  email: string,
  unique_name: string,
  customer_gender: string,
  customer_age: string,
  mobile: string,
  relation: string,
  is_active: boolean,
  is_default_address: boolean,
  dob: string | null,
  house_no: string | null,
  address: string | null,
  file: string | null,
  designation: string,
  user: string
}

export interface CartItem {
  product: Product,
  members: Member[]
}

export interface MemberToPackageIds {
  id: number,
  customerid: number,
  collection_slot: number | undefined,
  customer_name: string,
  designation: string,
  first_name: string,
  customer_gender: string,
  packages: number[],
  customer_latitude: null,
  customer_longitude: null,
  customer_aadhar: null,
  passport_number: null,
  book_for: string,
  dob: string | null,
  customer_age: string | number,
}

export interface Coupon {
  id: number,
  name: string,
  code: string,
  minimum_price: number,
  discount: number,
  collection_charge: number,
  discount_type: 'amount' | 'percentage' | 'point',
  valid_once_per_user: boolean,
  is_active: boolean,
  tnc: string,
  org_type: string,
  is_red_cash: boolean,
  packages: {
    id: number,
    name: string
  }[],
  upper_limit: number | null,
  coupon_type: 'redcash' | 'offer' | 'package' | 'camp' | 'referral' | 'DRM',
  additional_discount_type: 'amount' | 'percentage' | 'point' | null,
  additional_discount: number | null,
  upper_limit_percentage: number,
  should_autoapply : boolean,
}

export interface Slot {
  id: number,
  start_time: string,
  end_time: string,
  available_slots: number,
  maxbookingslot: number,
  start_time_12hr: string,
  end_time_12hr: string,
  start_time1hr: string,
  end_time1hr: string,
  minimum_amount_phlebo_cost: number,
  phlebo_cost: number,
  diagnostic_cost_main_member: number,
  diagnostic_cost_additional_member: number
}

export interface GiftCard {
  id: number;
  user: string;
  total_giftcard_value: number;
  used_remaining: {
    remaining: number;
    used: number;
  };
  created_at: string;
  updated_at: string;
  amount: number;
  code: string;
  name: null;
  is_active: boolean;
}

export interface UserInfo {
  referral: {
    loaded: boolean,
    current_point?: number,
    total_point?: number,
    total_point_spent?: number,
  },
  redcash: {
    loaded: boolean,
    redcash_percentage?: number,
    coins?: number,
    consumption?: number,
  }
}

export type OfferType = 'coupon' | 'redcash' | 'referral' | 'clubbed' | 'giftcard' | 'member_discount';

export type Offer = {
  type: OfferType | null,
  coupon: Coupon | null,
  giftcard: GiftCard | null,
  redcash: boolean,
  referral: boolean,
  memberDiscount: boolean
}

export type Subscription = {
  actual_amount: number,
  discount_type: "percentage" | "amount",
  discount: number,
  id: number,
  is_active: boolean,
  name: string,
  package_type: string,
  subscription_amount: number,
  subscription_text: string,
  timeperiod_days: number,
}

export type SubscriptionInCart = {
  status: boolean,
  subscription: Subscription | null,
}

export type InitialCartInfo = {
  referral: {
    applied: boolean;
    amount: number;
  };
  redcash: {
    applied: boolean;
    amount: number;
  };
  coupon: {
    applied: boolean;
    amount: number;
    redcash: number;
    coupon: Coupon | null;
    error: string | null;
  };
  giftcard: {
    applied: boolean;
    amount: number;
    giftcard: GiftCard | null;
    error: string | null;
  };
  memberShipDiscount:{
    applied: boolean;
    amount: number;
  },
  items: number;
  packagePrice: number;
  offerPrice: number;
  totalPrice: number;
  phleboCost: number;
  discountedPrice: number;
  vipDiscount: number;
  vipPhleboCostDiscount: number;
  subscriptionAmount: number;
  hardCopyAdded: boolean;
}

export type CouponValidateRes = {
  coupon: Coupon,
  already_applied: boolean,
  status: boolean,
  error: string,
  error_code: string
}

export type EditBookingAddress = {
  latitude: string,
  longitude: string,
  address_line2: string,
  street_name: string,
  house_number: string,
}

export type EditBookingSlot = {
  id: number,
  slot: string,
  end_time1hr: string,
  end_time12hr: string,
  start_time1hr: string,
  start_time12hr: string,
}

export type EditBookingData = {
  address: EditBookingAddress,
  collectionDate: string,
  collectionSlot: EditBookingSlot,
  redcashUsed: number,
  amountPaid: number;
  receiveableAmount : number;
  phleboAssignTime : string;
}