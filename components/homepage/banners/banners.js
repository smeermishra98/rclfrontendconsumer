import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import ShimmerCard from "../../shimmerCard/shimmerCard";
import MobileBanners from "./mobileBanners";

const DesktopBanners = dynamic(() => import("./desktopBanners"), {
  loading: () => <ShimmerCard />,
  ssr: false,
});
const HomePageBanners = ({ banners }) => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    window && window.screen.width > 480 && setIsMobile(false);
  }, []);

  const sortFunc = (a, b) => {
    if (!a.order && a.order !== 0) return 1;
    if (!b.order && b.order !== 0) return -1;
    return a.order - b.order;
  };

  let validBanners = [];
  let desktopBanners = [];
  let mobileBanners = [];

  useEffect(() => {
    const validBanners = banners.filter((banner) => {
      let dateThen = new Date(banner.valid_till);
      let dateNow = new Date();
      let dateValid = true;
      if (banner.valid_till && dateThen.getTime() < dateNow.getTime())
        dateValid = false;
      if (dateValid && (banner.web || banner.mobile_web)) return true;
      return false;
    });

    const arr = []

    validBanners.map((item, index) => {
      const data = {
        creative_url: item.link,
        creative_name: item.name,

        creative_slot: index,
        item_brand: "Redcliffe labs",
        item_category: item.link_type,
        item_list_id: "family_package",
        item_list_name: "Family Package",
      };

      arr.push(data);
    });

    gtag("event", "select_promotion", {
      item_list_id: "family_package",
      item_list_name: "Family Package",
      items: arr,
    });


  }, []);

  try {
    validBanners = banners.filter((banner) => {
      let dateThen = new Date(banner.valid_till);
      let dateNow = new Date();
      let dateValid = true;
      if (banner.valid_till && dateThen.getTime() < dateNow.getTime())
        dateValid = false;
      if (dateValid && (banner.web || banner.mobile_web)) return true;
      return false;
    });

    desktopBanners = validBanners.filter((validBanner) => validBanner.web);
    desktopBanners.sort(sortFunc);

    mobileBanners = validBanners.filter(
      (validBanner) => validBanner.mobile_web
    );
    mobileBanners.sort(sortFunc);
  } catch {
    validBanners = [];
    desktopBanners = [];
    mobileBanners = [];
  }
  return (
    <>
      {isMobile ? (
        <MobileBanners banners={mobileBanners} />
      ) : (
        <DesktopBanners banners={desktopBanners} />
      )}
    </>
  );
};

export default HomePageBanners;
