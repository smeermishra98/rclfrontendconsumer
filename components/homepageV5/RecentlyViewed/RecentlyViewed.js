import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import dynamic from "next/dynamic";
// import PackagesCarousel from "../PackagesCarousel/PackagesCarousel";

import { getCity } from "../../../src/slice/citySlice";
import { flattenItems } from "../../../helperFunctions/moenage";
import { RED_SCREEN_SIZES } from "../../../shared/variables";
import { PrefixApiBeta } from "../../../src/slice/PrefixApi";

const PackagesCarousel = dynamic(() => import("../PackagesCarousel/PackagesCarousel"), {ssr: false});

const RecentlyViewed = ({ deviceType }) => {
  const city = useSelector(getCity);

  const [recentlyViewedPackages, setRecentlyViewedPackages] = useState([]);

  const fetchPackagesDetails = async (codes) => {
    let resp = await fetch(`${PrefixApiBeta}core/packages/data?codes=${codes.toString()}&city=${city}`)
    resp = await resp.json();
    let recentPackages = [];

    codes.forEach((code) => {
      for (let index = 0; index < resp?.results?.length; index++) {
        const pack = resp.results[index];
        if (pack?.code === code) {
          recentPackages.push({ ...pack, city: city })
          break;
        }
      }
    })
    setRecentlyViewedPackages([...recentPackages]);
  }

  useEffect(() => {
    let recentPackages = [];
    try {
      recentPackages = JSON.parse(localStorage.getItem("recentlyViewed"));
      if (recentPackages?.length) {
        let placeholderDiv = document.getElementById(
          "recently-viewed-placeholder"
        );
        if (placeholderDiv) placeholderDiv.style.display = "block";
        placeholderDiv.style.height = window.screen.width > RED_SCREEN_SIZES.SM_MAX_WIDTH ? '320px' : "250px";
        const codes = recentPackages.map((pack) => pack?.code)
        setRecentlyViewedPackages([...recentPackages]);
        fetchPackagesDetails(codes);
      }
    } catch { }
  }, [city]);

  // GA Events
  useEffect(() => {
    const arr = [];
    if (recentlyViewedPackages?.length > 0) {
      recentlyViewedPackages?.map((values, index) => {

        const recentlyViewedObjects = values?.category_for_web?.reduce((prev, cur, i) => {
          return { ...prev, [`item_category${i + 2}`]: cur?.name ?? null }
        }, {})

        const cardData = {
          item_id: values?.id,
          item_name: values?.name,
          discount: values?.discount,
          index: index,
          item_brand: "Redcliffe labs",
          item_category: values?.package_or_test,
          ...recentlyViewedObjects,
          price: values?.package_city_prices
            ? values?.package_city_prices?.offer_price
            : values?.offer_price,
        };
        arr.push(cardData);
      });

      //----------------------GA--------------------------------
      window.gtag("event", "view_item_list", {
        page_title: "Home Page",
        item_list_id: "recently_viewed",
        item_list_name: "Recently Viewed",
        items: arr,
      });

      //------------------Moengage-------------------------
      if (window?.Moengage)
        window.Moengage.track_event("view_item_list", {
          version: "v5",
          page_title: "Home Page",
          version: "v5",
          item_list_id: "recently_viewed",
          item_list_name: "Recently Viewed",
          ...flattenItems(recentlyViewedPackages),
        });
    }
  }, [recentlyViewedPackages]);


  

  return (
    <>
      <section
        id="recently-viewed-placeholder"
        style={{
          background: "white", //#f6f6f6
          display: "none",
        }}
      >
        {recentlyViewedPackages?.length ? (
          <PackagesCarousel
            data={{
              head: "Recently Viewed",
              subHead: "",
              packages: recentlyViewedPackages,
            }}
            deviceType={deviceType}
          />
        ) : null}
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            try{  
              if (JSON.parse(localStorage.getItem("recentlyViewed"))?.length) {
                let placeholderDiv = document.getElementById('recently-viewed-placeholder');
                if (placeholderDiv)
                  placeholderDiv.style.display = 'block'
                  placeholderDiv.style.height = window.screen.width>600 ? '320px' : '250px';
              }
            } catch {}`,
        }}
      ></script>
    </>
  );
};

export default RecentlyViewed;
