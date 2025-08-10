import React, { useState } from "react";
import styles from "./MyDetails.module.css";
import { useRouter } from "next/router";
import { useDeviceType } from "../../../customHooks";
import MembershipSlider from "../../homepage/membership/MembershipSlider";

import ArrowRight from "../../../assets/svg/arrowRight.svg";

const MyDetails = ({ heading, menuItems, customerData }) => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const [isOpen, setIsOpen] = useState(undefined);

  const handleItemClick = (href) => {
    if (
      (href === "/subscription" || href === "/uploadprescription") &&
      deviceType === "mobile"
    ) {
      router.push({
        pathname: href,
        query: {
          from: "profileDrawer",
        },
      });
    } else {
      router.push(`${href}`);
    }

    if (href === "/subscription") {
      window.gtag("event", "benefit_VIP_buy", {
        page_title: "Profile Page",
      });
    }
  };


  return (
    <>
      <div className={styles.detailsSec}>
        <p className={styles.detailsSec__heading}>{heading}</p>
        <div className={styles.detailsSec__items}>
          {menuItems?.map(({ name, href, Icon, amount }, index) => {
            return (
              <div
                className={styles.detailsSec__item}
                key={index}
                onClick={() => {
                  handleItemClick(href);
                }}

                style = {{
                  backgroundColor: href === router.asPath ? '#DBF5F980':''
                }}
              >
                <div className={styles.detailsSec__itemIcon}>
                  <Icon />
                </div>
                <div
                  className={styles.detailsSec__itemName}
                  style={
                   index === menuItems.length - 1
                      ? { border: "none" }
                      : { borderBottom: "0.5px solid #D9D9D9" }
                  }
                >
                  <div className={styles.mydetails_container}>
                    <span className={styles.detailsSec__itemNameText}>
                      {name}
                    </span>
                    {amount && (
                      <div className={styles.detailsSec__itemamountText}>
                        {amount}
                        <span className={styles.MyDetails_redcash}>
                          ₹{customerData?.redcash}
                        </span>
                      </div>
                    )}
                  </div>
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

export default MyDetails;
