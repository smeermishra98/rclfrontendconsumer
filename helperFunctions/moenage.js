// Convert items error to flat keys
export const flattenItems = (items) => {
  const result = {
    item_id: items.map((item) => item?.id),
    item_name: items.map((item) => item?.name),
    item_category: items.map((item) => item?.package_or_test),
    price: items.map((item) =>
      item?.package_city_prices
        ? item?.package_city_prices?.offer_price
        : item?.offer_price
    ),
  };
  return result;
};
