import Image from "next/image";
import React from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import ShimmerCard from "../../shimmerCard/shimmerCard";
const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  {
    ssr: false,
    loading: () => (
      <ShimmerCard
        forceShimmer={true}
        cardHeight={100} 
        cardWidth={100} 
        cardBorderRadius={10}
        style={{}}
      />
    ),
  }
);
import styles from "./PackagesCategories.module.scss";

interface IProps {
  categories: any;
  deviceType: string;
}

const PackagesCategories: React.FC<IProps> = ({ categories, deviceType }) => {
  const router = useRouter();

  const handleCategoryRoute = (e: any, name: string, index: any) => {
    //@ts-ignore
    window.Moengage?.track_event("rcl_category_click", {
      version: "v5",
      category: name,
    });

    //@ts-ignore
    gtag("event", "homepage_category_tap", {
      screen_name: "homepage",
      display_name: name,
      order_on_website: index + 1,
    });

    router.push({
      pathname: "/search",
      query: {
        category: name,
        page: 1,
      },
    });
  };

  return (
    <section className={styles.frequent} style={{ position: "relative"}}>
      <h2
        className={
          router?.pathname === "/search"
            ? styles.frequent__title__modified
            : styles.frequent__title
        }
      >
        {router?.pathname === "/search"
          ? "Find Tests By Category"
          : "Frequently Booked"}
      </h2>
      <div
        className={
          router?.pathname === "/search"
            ? styles.frequent__options__modified
            : styles.frequent__options
        }
      >
        {deviceType === "desktop" && router?.pathname !== "/search" ? (
          <CommonCarousel
            top={15}
            right={30}
            pledgePlay={false}
            imaging={false}
            customArrowsDesign={"four"}
            // pledgePlay={false}
            buttonColor = {null}
            noOfCards={router?.pathname === "/search" ? 3.5 : 5}
            dots={false}
          >
            {categories?.map((option: any, index: any) => {
              return option?.display_name !== "Special Offers" ? (
                <div
                  key={index}
                  className={styles.frequent__option}
                  onClick={(e) => handleCategoryRoute(e, option?.name, index)}
                >
                  <div className={styles["frequent__option--icon"]}>
                    {option?.icon_1 || option?.icon ? (
                      <Image
                        width={100}
                        height={100}
                        src={option?.icon_1 || option?.icon}
                        alt={option?.name}
                        style={{ height: "100%", width: "100%" }}
                      />
                    ) : null}
                  </div>
                  <p>{option?.display_name || option?.name}</p>
                </div>
              ) : null;
            })}
          </CommonCarousel>
        ) : (
          categories?.map((option: any, index: any) => {
            return option?.display_name !== "Special Offers" ? (
              <div
                key={index}
                className={styles.frequent__option}
                onClick={(e) => handleCategoryRoute(e, option?.name, index)}
              >
                <div className={styles["frequent__option--icon"]}>
                  {option?.icon_1 || option?.icon ? (
                    <Image
                      width={100}
                      height={100}
                      src={option?.icon_1 || option?.icon}
                      alt={option?.name}
                      style={{ height: "100%", width: "100%" }}
                    />
                  ) : null}
                </div>
                <p>{option?.display_name || option?.name}</p>
              </div>
            ) : null;
          })
        )}
      </div>
    </section>
  );
};

export default PackagesCategories;
