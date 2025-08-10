export const getBookingItems = (bookingDetails) => {
  let bookingItems = []
  if (bookingDetails) {
    //----------------Main Member Packages-----------------
    bookingDetails?.packages?.forEach((item, i) => {
      bookingItems.push({
        item_id: item.id,
        item_name: item.name,
        affiliation: "Redcliffe labs",
        index: i,
        item_brand: "Redcliffe labs",
        currency: "INR",
        price: item?.package_city_prices?.offer_price || item?.offer_price,
        item_category: item?.package_or_test,
      });
    });

    //-------------------Additional Member Packages-----------------
    bookingDetails?.additional_members?.forEach((member) => {
      member?.packages?.forEach((item, i) => {
        bookingItems.push({
          item_id: item.id,
          item_name: item.name,
          affiliation: "Redcliffe labs",
          index: i,
          item_brand: "Redcliffe labs",
          currency: "INR",
          price: item?.package_city_prices?.offer_price || item?.offer_price,
          item_category: item?.package_or_test,
        });
      });
    })
  }
  return bookingItems;
}