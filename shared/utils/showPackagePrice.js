export const showPackagePrice = (pack) => {
  let offerPrice = pack?.package_city_prices?.offer_price ?? pack?.offer_price;
  let packagePrice = pack?.package_city_prices?.package_price ?? pack?.package_price;
  if (packagePrice !== offerPrice)
    return true;
  return false;
}