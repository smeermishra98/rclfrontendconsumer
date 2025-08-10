// common
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

// CSS
import styles from "./packagesCarousel.module.css";

// components
import PackageCardNew from "./packCardNew/packageCardNew";

// slices
import { useCart } from "../../../src/providers/cart";
import { getCity } from "../../../src/slice/citySlice";
import { getSearchPackages } from "../../../src/slice/packageSlice";

const PackagesCarousel = ({ data: { head, subHead, category } }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [packages, setPackages] = useState([]);
  const [initializePackages, setInitializePackages] = useState(false);

  const packageListObj = useSelector(
    (state) => state.packageSlice.searchPackages
  );

  const packageLoading = useSelector(
    (state) => state.packageSlice.searchPackagesLoading
  );

  const city = useSelector(getCity);

  const { cart: cartArray } = useCart();

  // console.log(packageList, "details");

  useEffect(() => {
    if (head === "Recently Viewed") {
      let recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed"));

      const arr = [];

      recentlyViewed?.map((values, index) => {
        const cardData = {
          item_id: values?.id,
          item_name: values?.name,
          discount: values?.discount,
          index: index,
          item_brand: "Redcliffe labs",
          item_category: values?.package_or_test,
          item_category2: values?.category_for_web[0]
            ? values.category_for_web[0]?.name
            : null,
          item_category3: values?.category_for_web[1]
            ? values?.category_for_web[1]?.name
            : null,
          item_category4: values?.category_for_web[2]
            ? values?.category_for_web[2]?.name
            : null,
          item_category5: values?.category_for_web[3]
            ? values?.category_for_web[3]?.name
            : null,
          item_category6: values?.category_for_web[4]
            ? values?.category_for_web[4]?.name
            : null,
          item_list_id: values?.id,
          item_list_name: values?.name,
          price: values?.package_city_prices
            ? values?.package_city_prices?.offer_price
            : values?.offer_price,
        };
        arr.push(cardData);
      });

      gtag("event", "view_item_list", {
        item_list_id: `recently_viewed`,
        item_list_name: `Recently Viewed`,
        items: arr,
      });

      setPackages([...recentlyViewed]);
    } else {
      const queryParams = {
        category: category,
        city: city,
        page: 1,
        is_premium: true,
      };
      !packageLoading && dispatch(getSearchPackages(queryParams));
      setInitializePackages(true);
    }
  }, []);

  useEffect(() => {
    if (
      !packageLoading &&
      initializePackages &&
      packageListObj?.results?.length
    ) {
      const arr = [];

      packageListObj?.count > 0 && packageListObj && packageListObj?.results
        ? packageListObj?.results.slice(0, 4).map((values, index) => {
          const recentlyViewedObjects = values?.category_for_web?.reduce((prev, cur, i) => {
            return { ...prev, [`item_category${i + 2}`] : cur?.name ?? null } 
          }, {})

            const cardData = {
              item_id: values?.id,
              item_name: values?.name,
              discount: values?.discount,
              index: index,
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
            };
            arr.push(cardData);
          })
        : [];

      if (
        packageListObj?.count > 0 &&
        packageListObj &&
        packageListObj?.results
      ) {
        gtag("event", "view_item_list", {
          item_list_id: `top_package`,
          item_list_name: `Top Package`,
          items: arr,
        });
      }

      setPackages([...packageListObj.results]);
      setInitializePackages(false);
    }
  }, [packageListObj]);

  // Left Navigation Click Handle
  const slideLeft = () => {
    var slider = document.getElementById("slider");
    if (slider.scrollLeft === 0) {
      setHideArrow(true);
    } else {
      setHideArrow(false);
    }
    slider.scrollLeft = slider.scrollLeft - 500;
  };

  const slideRight = () => {
    var slider = document.getElementById("slider");
    if (slider.scrollLeft === 0) {
      setHideArrow(true);
    } else {
      setHideArrow(false);
    }
    slider.scrollLeft = slider.scrollLeft + 500;
  };

  const seeAllClick = () => {
    router.push({
      pathname: "/search",
      query: {
        page: 1,
        category: category,
      },
    });
  };

  const getTopOffset = () => {
    // if (window.RED_RECENTLY_VIEWED_TOP) {
    //   return window.RED_RECENTLY_VIEWED_TOP
    // } else {
    //   window.RED_RECENTLY_VIEWED_TOP = document.getElementById('dynamic-placeholder').offsetTop     //getBoundingClientRect().top
    //   return window.RED_RECENTLY_VIEWED_TOP
    // }
    return document.getElementById("dynamic-placeholder").offsetTop;
  };

  useEffect(() => {
    if (head === "Recently Viewed") {
      let ele = document.getElementById("packages-carousel-Recently Viewed");
      if (ele) {
        ele.style.top = getTopOffset();
      }
    }
  });

  return (
    <section
      className={`${styles.popularPackages_sec} ${
        head === "Recently Viewed" ? styles.recentlyViewed : ""
      }`}
      style={{
        top: head === "Recently Viewed" ? getTopOffset() : 0,
      }}
      id={"packages-carousel-" + head}
    >
      <div className={`hpContainer hpContainerMob`}>
        <div className={styles.popularPackages_head}>
          <div className={styles.popularPackages_headLeft}>
            <h2 className={`${styles.popularPackages_heading} hpHeading`}>
              {head}
            </h2>
            <p className={styles.popularPackages_subHeading}>{subHead}</p>
          </div>
          {head !== "Recently Viewed" && (
            <div
              className={styles.popularPackages_headRight}
              onClick={seeAllClick}
            >
              <span>see all</span>
              <div className={styles.arrowIcon}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/30ed01c1-6afb-4f0f-b09d-01536138a6df.svg"
                  alt="arrow icon"
                  width="24px"
                  height="24px"
                  style={{
                    transform: "rotateZ(-90deg)",
                  }}
                />
              </div>
            </div>
          )}
        </div>
        <div className={styles.popularPackages_body}>
          {/* Navigation for desktop if required */}
          {/* <div
            className={styles.popularPackages_carouselLeft}
            onClick={slideLeft}
            style={
              hideArrow
                ? {
                    display: "none",
                  }
                : { display: "block" }
            }
          >
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/334b3403-ac9d-4fb6-992e-4578feba029c.svg"
              alt="Left Navigation Arrow"
              width="40px"
              height="40px"
            />
          </div> */}
          <div id="slider" className={styles.popularPackages_MainCarousel}>
            {packages.map((pack, index) => {
              if (index < 4) {
                return (
                  <PackageCardNew
                    key={pack.id + " " + index}
                    packDetails={pack}
                    isInCart={cartArray.find(
                      (packIncart) =>
                        packIncart?.product?.package?.id === pack.id
                    )}
                  />
                );
              } else {
                return null;
              }
            })}
          </div>
          {/* <div
            className={styles.popularPackages_carouselRight}
            onClick={slideRight}
          >
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/9aa15774-f23d-4574-a199-6e8c802cbd81.svg"
              alt="Right Navigation Arrow"
              width="40px"
              height="40px"
            />
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default PackagesCarousel;
