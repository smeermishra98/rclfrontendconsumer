import axios from "axios";
import Image from "next/legacy/image";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useIsMobile } from "../../../shared/utils";
import { getCity } from "../../../src/slice/citySlice";
import ShimmerCard from "../../shimmerCard/shimmerCard";
import styles from "./packagesImagesCarousel.module.css";

const PackagesImagesCarousel = () => {
  const isMobile = useIsMobile();
  const [data, setdata] = useState([]);
  const city = useSelector(getCity);

  const getCmsData = async () => {
    const options = {
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
      },
    };
    const res = await axios.get(
      `${process.env.CMS_URL}/api/promotional-package-banners/?populate=%2A&sort[0]=order%3Aasc`,
      options
    );

    return res;
  };

  const getHref = (link, link_type) => {
    if (link_type === "test") return `/${city.toLowerCase()}/tests/${link}`;
    if (link_type === "package")
      return `/${city.toLowerCase()}/package/${link}`;
    return link;
  };

  useEffect(() => {
    getCmsData().then((data) => {
      const arr = [];
      if (data?.data?.data) {
        data?.data?.data.map((item, index) => {
          const data = {
            item_id: item.id,
            item_name: item.attributes.link,
            index: index,
            item_brand: "Redcliffe labs",
            item_category: item.attributes.link_type,
            item_list_id: "family_package",
            item_list_name: "Family Package",
          };

          arr.push(data);
        });
      }

      gtag("event", "view_item_list", {
        item_list_id: "family_package",
        item_list_name: "Family Package",
        items: arr,
      });
      setdata(data);
    });
  }, []);

  const coreData = data?.data?.data ?? [];

  const getWidth = () => {
    if (isMobile) return 296;
    return 388;
  };

  const getHeight = () => {
    if (isMobile) return 163;
    return 214;
  };

  return (
    <div className={`hpContainer hpContainerMob`}>
      <div className={styles.packageImages_containerdiv}>
        <h2 className={`hpHeading`}>Family Care Packages</h2>

        <div className={styles.PackagesImages_container}>
          {coreData.length
            ? coreData.map((data, index) => {
                if (index < 3 || isMobile)
                  return (
                    <div className={styles.PackagesImages_image}>
                      <a
                        key={index}
                        href={getHref(
                          data.attributes.link,
                          data.attributes.link_type
                        )}
                        tabIndex="-1"
                        onClick={() => {
                          const dataSend = {
                            item_id: data.id,
                            item_name: data.attributes.link,
                            index: index,
                            item_brand: "Redcliffe labs",
                            item_category: data.attributes.link_type,
                            item_list_id: "family_package",
                            item_list_name: "Family Package",
                          };

                          gtag("event", "select_item", {
                            item_list_id: "family_package",
                            item_list_name: "Family Package",
                            items: dataSend,
                          });
                        }}
                        className={styles.anchorWrapper}
                      >
                        <Image
                          src={data.attributes.image.data.attributes.url}
                          className={styles.familyimage}
                          alt={data.attributes.name}
                          width={getWidth()}
                          height={getHeight()}
                        />
                      </a>
                    </div>
                  );
              })
            : Array.apply(null, Array(3)).map((val, idx) => {
                if (idx < 2 || !isMobile) {
                  return (
                    <ShimmerCard
                      key={idx}
                      cardHeight={getHeight() + "px"}
                      cardWidth={getWidth() + "px"}
                      cardBorderRadius="10px"
                      forceShimmer={true}
                    />
                  );
                } else {
                  return null;
                }
              })}
        </div>
      </div>
    </div>
  );
};

export default PackagesImagesCarousel;
