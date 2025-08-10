// getting product discount
export const productDiscount = (details) => {
  // getting offer price
  const offerPrice = details?.package_city_prices
    ? details?.package_city_prices.offer_price
    : details?.offer_price;

  // getting package price
  const packagePrice = details?.package_city_prices
    ? details?.package_city_prices.package_price
    : details?.package_price;

  const result = () => {
    const discount = 100 - (offerPrice / packagePrice) * 100;
    return Math.floor(discount);
  };
  return result();
};
