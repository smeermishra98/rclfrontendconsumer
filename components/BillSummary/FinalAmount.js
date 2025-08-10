

export const FinalAmount = (packageArray, offerSelected) => {
  let offer_price = 0;
  let package_price = 0;
  let phlebo_cost = 0;

  packageArray.map((values) => {
    offer_price += values?.package_city_prices
      ? values?.package_city_prices?.offer_price
      : values?.offer_price;
    package_price += values.package_price;
  });

  if (packageArray[0]?.min_booking_amount_for_phlebo > offer_price) {
    phlebo_cost += packageArray[0].phlebo_cost;
  }

  let final_totalPrice = offer_price + phlebo_cost;

  const FinalPricing = {
    offer_price,
    package_price,
    phlebo_cost,
    final_totalPrice,
  };

  return FinalPricing;
};

export const getCumulativePrice = (packagesArr) => {
  let cumulativeOfferPrice = 0;
  let cumulativePackagePrice = 0;
  let itemsInCart = 0;

  packagesArr.forEach((el) => {
    let calcLength = Math.ceil(
      el.members.length / (el.product.package?.no_patients || 1)
    );

    if (el.product.package.package_city_prices) {
      cumulativeOfferPrice +=
        el.product.package.package_city_prices.offer_price * calcLength;
      cumulativePackagePrice +=
        el.product.package.package_city_prices.package_price * calcLength;
    } else {
      cumulativeOfferPrice += el.product.package.offer_price * calcLength;
      cumulativePackagePrice += el.product.package.package_price * calcLength;
    }
    itemsInCart += el.members.length;
  });

  return {
    cumulativeOfferPrice,
    cumulativePackagePrice,
    itemsInCart,
  };
};
