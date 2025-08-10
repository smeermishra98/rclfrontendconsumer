// Convert items error to flat keys
export const flattenItems = (items) => {
    const result = {
        item_id: items.map(item => item?.item_id),
        item_name: items.map(item => item?.item_name),
        item_category: items.map(item => item?.item_category),
        price: items.map(item => item?.price),
        affiliation: items[0]?.affiliation,
        currency: items[0]?.currency,
        discount: items[0]?.discount,
        item_brand: items[0]?.item_brand,
    };
    return result;
}
