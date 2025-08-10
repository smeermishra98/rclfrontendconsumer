export interface TestNames {
  id: number;
  slug: string;
  name: string;
  parameter: number;
  description: string;
  details: string;
  faq: string;
  recommended_gender: string;
  recommended_age: string;
  tat_time: string;
  is_premium: boolean;
  fasting_time: string;
  package_city_prices?: null;
  discount: number;
  package_price: number;
  offer_price: number;
  is_addon: boolean;
  meta_title: string;
  meta_description: string;
  is_active: boolean;
  code: string;
  og_tag: string;
  twitter_card: string;
  related_packages?: null[] | null;
  addon_price: number;
  lpslug: string;
  display_name: string;
  meta_keyword: string;
  package_city_metainfo?: null;
  specimen_instructions: string;
  text_criteria: string;
  home_collection: boolean;
  best_package_app: boolean;
  website_display: boolean;
  web_link: string;
  scratch_code: string;
  content: string;
  qna: string;
  package_center_address_prices?: null;
  min_booking_amount_for_phlebo: number;
  phlebo_cost: number;
  org_type: string;
  ptype: string;
  category_for_web?: CategoryForWebEntity[] | null;
  no_patients?: null;
  package_or_test: string;
  package_center_prices: PackageCenterPrices;
  package_details?: null;
  package_alias?: string[] | null;
  also_known_as: string;
  testimonials: string;
  package_image?: null;
  smart_report_available: boolean;
  sample_report?: null;
}
export interface CategoryForWebEntity {
  id: number;
  name: string;
  icon: string;
  icon_1?: null;
  icon_2?: null;
  order: number;
  display_name: string;
}
export interface PackageCenterPrices {
  package_price: number;
  offer_price: number;
  addon_price: number;
  tat_time: string;
  city_offer_price?: null;
}

export interface ParameterData {
  value: string;
  is_highlighted: boolean;
  reportvalues__id: number;
  id?: number;
  test_parameter_id: number;
  parameter: string;
  gender: string;
  test: number;
  test_unit: string;
  test_parameter__upper_bound_male: string;
  test_parameter__upper_bound_female: string;
  test_parameter__lower_bound_male: string;
  test_parameter__lower_bound_female: string;
  booking_date: string;
  flag: boolean;
  booking_id: string | number;
}
