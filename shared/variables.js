export const RED_DEFAULT_CITY = "Delhi"
export const RED_PACKAGE_SEARCH = {
  count: 0,
  length: 0,
  page: 1,
  loading: true,
};
export const LOCALITY_TIMEOUT_ID = { timeoutID: "" };
export const RED_PACKAGE_BOOKED_COUNT = {
  BASE: 2000,
  POPULAR_BASE: 5000,
  RANGE: 2000,
  HOURLY_RANGE: 50,
  POPULAR_HOURLY_RANGE: 100,
  package_booked_count: {},
};
export const RED_MEMBERSHIP_BOOKED_COUNT = {
  BASE: 500,
  POPULAR_BASE: 1000,
  RANGE: 500,
  HOURLY_RANGE: 50,
  POPULAR_HOURLY_RANGE: 100,
  membership_booked_count: {},
};
export const SEARCH_CAROUSEL_MOBILE = { lastItemIdx: undefined, id: "" };
export const BOTTOM_NAV_BAR_MOBILE = { lastScrollY: 0, cartLength: 0 };
export const ROUTE_CHANGE_ANIMATION = {
  timeoutId: "",
  type: "",
  delay: 150,
  duration: 250,
};
export const RED_RECENTLY_VIEWED = { status: undefined, top: "" };
export const RED_MEMBERSHIP = { dispatchGetProfileCount: 0, intervalId: "" }
export const RED_SCREEN_SIZES = {
  SM_MAX_WIDTH: 600,

  MD_MIN_WIDTH: 601,
  MD_MAX_WIDTH: 1100,

  LG_MIN_WIDTH: 1101,
  LG_MAX_WIDTH: 1920,

  XL_MIN_WIDTH: 1921,
}
export const RED_ADD_MEMBERS = {
  BABY_MIN_AGE: 5, //0,
  BABY_MAX_AGE: 99, //1
  MIN_AGE: 5, //2,
  MAX_AGE: 99,
}

export const RED_CART_ERROR_MESSAGES = {
  add_member: "Add patient",
  map_member: "Add patients for all packages",
  max_members: "There can be only 5 unique members in a booking",
  address: "Add Address",
  slot: "Select Slot",
  no_MMI_Suggestions: "No Places to show",
  add_locality: "Please Select Locality from Suggestions",
  geo_fence: "Area Not Serviceable",
  booking_failed: "Booking Failed. ",
  cart_value_change: "Cart Value Changed",
  coupon_invalid: "Oops, looks like you've entered a wrong Coupon Code. Please enter a valid coupon code",
  giftcard_invalid: "Invalid Giftcard Code",
  giftcard_expired: "Gift Card Expired",
  giftcard_zero_balance: "Gift Card balance is 0",
  city_pincode_click: "Please Change Locality To Edit",
  city_pincode_click_no_locality: "Please Add Locality To Edit",
  network_error: "Network Error",
  invalid_campaign_coupon_code: "Coupon Code Not Applicable",
}

export const RED_CART_V5_MESSAGES = {
  add_member: "Add patient",
  map_member: "Add packages for patient",
  add_map_member: "Add/Select Patient",
  max_members: "You can book tests for maximum 5 patients",
  age_validation :"Our Services are restricted to individuals aged 5+ Years. Thank you for your understanding and cooperation.",
  address: "Add/Select Address",
  slot: "Select Slot",
  no_MMI_Suggestions: "No Places to show",
  add_locality: "Please Select Locality from Suggestions",
  geo_fence: "Area Not Serviceable",
  booking_failed: "Booking Failed. ",
  cart_value_change: "Cart Value Changed",
  coupon_invalid: "Oops, looks like you've entered a wrong Coupon Code. Please enter a valid coupon code",
  giftcard_invalid: "Invalid Giftcard Code",
  giftcard_expired: "Gift Card Expired",
  giftcard_zero_balance: "Gift Card balance is 0",
  city_pincode_click: "Please Change Locality To Edit",
  city_pincode_click_no_locality: "Please Add Locality To Edit",
  network_error: "Network Error",
  vip_free_collection: 'Home Collection is <em>free for VIP members.<em>',
  slot_change: false,
  edit_member_not_allowed: "You can't edit this member. Create a new one",
  express_slot_charges: "Express Slot is <em>charged at ₹150.</em>"
}

export const RED_MOBILE_BILL_SUMMARY = {
  observer: null,
  isObserverInit: false,
}

export const RED_RAZORPAY = {
  intervalId: "",
  count: 0,
}

export const RED_LAB_NETWORK = { loading: false, timeoutID: "" }

export const RED_MMI_ADDRESS = {
  initialLocation: false,
  currentLocationLoading: false,
  MMIGeolocationIntervalId: "",
  MMIGeolocationintervalCount: 0,
}

export const RED_HISTORY = {
  initialKey: "",
}

export const EXPRESS_SLOT = {
  charges: 150,
  min_time_diff: 2700000, // in ms
  buffer_time: 300000, //in ms
  express_msg: "Limited availability! This slot expires in ",
  to_be_express: "Express Fee will be charged in ",
  not_available: "Express slot is no longer available",
  normal_to_express: "Due to high demand, slot price has increased!",
}