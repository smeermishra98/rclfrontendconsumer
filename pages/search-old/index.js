import React, { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import SearchMobile from "../../components/search/searchMobile";
import SearchDesktopShimmer from "../../components/search/searchDesktop/searchDesktopShimmer";
import styles from "./search.module.css";
import { useSelector } from "react-redux";
const SearchDesktop = dynamic(
  () => import("../../components/search/searchDesktop"),
  {
    suspense: true,
    ssr: true,
  }
);

const Search = () => {
  const [isMobile, setIsMobile] = useState(true);
  let searchPackages = useSelector(
    (state) => state.packageSlice.searchPackages
  );

  useEffect(() => {
    window && window.screen.width > 480 && setIsMobile(false);
    window.matchMedia;
  });

  useEffect(() => {
    if (
      "results" in searchPackages &&
      searchPackages.count > 0 &&
      searchPackages.results.length > 0
    ) {
      const compArray = (array1, array2) => {
        return !!(
          array1.length === array2.length &&
          array1.every((value, index) => value === array2[index])
        );
      };

      const getProductIds = () => {
        const ids = searchPackages?.results?.map((item) => item.id);
        return ids;
      };

      let productIdsArr = getProductIds().splice(0, 3);

      if (
        !window.globalProductIdsArr ||
        !compArray(globalProductIdsArr, productIdsArr)
      ) {
        const arr = [];

        searchPackages?.results?.map((values, index) => {
            const recentlyViewedObjects = values?.category_for_web?.reduce((prev, cur, i) => {
              return { ...prev, [`item_category${i + 2}`] : cur?.name ?? null } 
            }, {})

            const cardData = {
            item_id: values?.id,
            item_name: values?.name,
            discount: values?.discount,
            index: index + (searchPackages.page > 1 ? 9 : 0),
            item_brand: "Redcliffe labs",
            item_category: values?.package_or_test,
            // item_category2: values?.category_for_web[0]
            //   ? values?.category_for_web[0]?.name
            //   : null,
            // item_category3: values?.category_for_web[1]
            //   ? values?.category_for_web[1]?.name
            //   : null,
            // item_category4: values?.category_for_web[2]
            //   ? values?.category_for_web[2]?.name
            //   : null,
            // item_category5: values?.category_for_web[3]
            //   ? values?.category_for_web[3]?.name
            //   : null,
            // item_category6: values?.category_for_web[4]
            //   ? values?.category_for_web[4]?.name
            //   : null,
            ...recentlyViewedObjects,
            item_list_id: values?.id,
            item_list_name: values?.name,
            price: values?.package_city_prices
              ? values?.package_city_prices?.offer_price
              : values?.offer_price,
            page_index: searchPackages?.page,
          };
          arr.push(cardData);
        });

        gtag("event", "view_item_list", {
          item_list_id: `search_list`,
          item_list_name: `Search List`,
          items: arr,
        });
      }

      window.globalProductIdsArr = productIdsArr;
    }
  }, [searchPackages]);

  return (
    <>
      {isMobile ? (
        <div className={styles.searchMobileDisplay}>
          <SearchMobile />
        </div>
      ) : (
        <Suspense fallback={<SearchDesktopShimmer />}>
          <SearchDesktop />
          {/* <SearchDesktopShimmer /> */}
        </Suspense>
      )}
    </>
  );
};

export default Search;
