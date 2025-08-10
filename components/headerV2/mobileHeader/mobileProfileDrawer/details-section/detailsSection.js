import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

// styles
import styles from "./detailsSection.module.css";

// assets
import ArrowRight from "../../../../../assets/svg/arrowRight.svg";

// components
import MembershipSlider from "../../../../homepage/membership/MembershipSlider";

const DetailsSection = ({ heading, menuItems, setOpenProfileDrawer }) => {
  const router = useRouter();

  // States
  const [windowWidth, setWindowWidth] = useState();
  const [isOpen, setIsOpen] = useState(undefined);

  const openDrawer = () => setIsOpen(true);

  const handleItemClick = (href) => {
    // GA Events
    if(href === "/subscription") {
      gtag("event", "vip_profile_click", {
        screen_name: "subscription",
        link: "/subscription"
      });
    }
    
    if ((href === "/subscription" || href === "/activity" || href === "/uploadprescription") && windowWidth < 480) {
      setOpenProfileDrawer(true);
      router.push({
        pathname: href,
        query: {
          from: "profileDrawer",
        },
      });
      // openDrawer();
    } else {
      setOpenProfileDrawer(false);
      router.push(`${href}`);
    }
  };

  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  return (
    <>
      <div className={styles.detailsSec}>
        <p className={styles.detailsSec__heading}>{heading}</p>
        <div className={styles.detailsSec__items}>
          {menuItems?.map(({ name, href, Icon }, index) => {
            return windowWidth > 480 && name === "Health Trackers" ? null : (
              <div
                className={styles.detailsSec__item}
                key={index}
                onClick={() => {
                  if(name === "Help & Support") {
                    window.showProfileDrawer = true;
                  }
                  handleItemClick(href)
                }}
              >
                <div className={styles.detailsSec__itemIcon}>
                  <Icon />
                </div>
                <div
                  className={styles.detailsSec__itemName}
                  style={
                    heading === "My Details"
                      ? (windowWidth > 480 && index === menuItems.length - 2) ||
                        (windowWidth < 480 && index === menuItems.length - 1)
                        ? { border: "none" }
                        : { borderBottom: "0.5px solid #D9D9D9" }
                      : index === menuItems.length - 1
                      ? { border: "none" }
                      : { borderBottom: "0.5px solid #D9D9D9" }
                  }
                >
                  <span className={styles.detailsSec__itemNameText}>
                    {name}
                  </span>
                  <ArrowRight />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <MembershipSlider isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default DetailsSection;
