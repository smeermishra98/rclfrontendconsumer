import React from "react";
import styles from "./PackagesResults.module.scss";
import ProductCard from "../ProductCardSearch/ProductCard";
import styles2 from "../TestsResults/TestsResults.module.scss";
import { FaChevronDown } from "react-icons/fa";
import { useRouter } from "next/router";

const PackagesResults = ({
  packagesList,
  searchSuggestedValue,
  packagesListItemsCount,
  setTriggerShowMore,
  triggerShowMore,
}) => {
  const router = useRouter();
  const clickHandler = () => {
    setTriggerShowMore(true);
    //---------------Event-------------------------------
    if (window?.dataLayer) {
      window?.gtag("event", "rcl_search_listing_packages_show_more_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

      window?.Moengage?.track_event("rcl_search_listing_packages_show_more_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

    }
  };

  return (
    <div className={styles.packagesResults}>
      <div className={styles.packagesResults__heading}>
        <span>
          {/* Found {packagesListItemsCount ?? ""}{" "}
          {packagesListItemsCount === 1 ? "package" : "packages"} with{" "} */}
          Search results for
          <i>&quot;{searchSuggestedValue}&quot;</i> - packages
        </span>
      </div>

      <div className={styles.packagesResults__productCards}>
        {packagesList?.length > 0 &&
          packagesList.map((pack, index) => {
            return <ProductCard details={pack} key={index} />;
          })}
      </div>

      <div className={styles2.testsResults}>
        <div className={styles2.show__more__btn}>
          {!triggerShowMore &&
            packagesList.length < packagesListItemsCount &&
            packagesList.length < 8 && (
              <button
                onClick={() => {
                  clickHandler();
                }}
              >
                Show More
                <span>
                  <FaChevronDown color="#0e3f6c" />
                </span>
              </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default PackagesResults;
