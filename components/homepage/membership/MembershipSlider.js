import React from "react";
import Image from "next/legacy/image";
import { Drawer } from "@mui/material";
import BackdropLoader from "../../../components/backdropLoader/backdropLoader";
import {
  getDrawerBorderRadius,
  getDrawerHeight,
  getDrawerAnchor,
} from "../../../shared/utils";
import styles from "./redPlusDrawer.module.css";
// import { useCart } from "../../../src/providers/cart";

// svg imports
import CrossIcon from "../../../assets/svg/cross.svg";
import VIPCrown from "../../../assets/svg/vipCrown.svg";
import StarIcon from "../../../assets/svg/star.svg";
import SSCopeIcon from "../../../assets/svg/ssCope.svg";
import PercentageIcon from "../../../assets/svg/percentage.svg";
import DiamondIcon from "../../../assets/svg/diamondIcon.svg";

import dynamic from "next/dynamic";
const RedPlus = dynamic(() => import("./RedPlus"), {
  loading: () => <BackdropLoader />,
  ssr: false,
});

const RedPlusDrawerDetails = ({ setIsOpen, membershipPlans, onBuyMembership }) => {
  let vipImg =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";

  const benefitsData = [
    {
      id: 1,
      icon: SSCopeIcon,
      heading: "Free Report Consultation",
      description:
        "Get detailed consultation on your reports to better understand your medical condition",
    },
    {
      id: 2,
      icon: PercentageIcon,
      heading: "10% Off With Every Booking",
      description:
        "Get an additional 10% discount on top of all other benefits and offers",
    },
    {
      id: 3,
      icon: DiamondIcon,
      heading: "No slot charges",
      description: "Pay no extra charges for any timeslot for your bookings",
    },
  ];

  // states

  // const { addRemoveSubscription } = useCart();

  const handleBuy = () => {
    // addRemoveSubscription(membershipPlans, true);
    onBuyMembership(membershipPlans);
    setIsOpen(false);

    // GA on adding VIP to cart
    gtag("event", "vip_cart_add_button", {
      screen_name: "cart",
      button_click: true,
    });
  };

  const crossClickHandle = () => {
    setIsOpen(false);

    // GA Events for rocording Cross Click
    gtag("event", "vip_cart_cross_button", {
      screen_name: "cart",
      button_click: true,
    });
  };

  return (
    <>
      <div className={styles.redPlus__drawer}>
        <div className={styles.redPlus__drawer__head}>
          <span className={styles.redPlus__drawer__heading}>
            VIP membership
          </span>
          <div
            className={styles.cross__icon}
            onClick={crossClickHandle}
          >
            <CrossIcon />
          </div>
        </div>
        <div className={styles.redPlus__drawer__body}>
          <div className={styles.redPlus__drawer__banner}>
            <VIPCrown className={styles.redPlus__drawer__vipCrownIcon} />
            <div className={styles.redPlus__drawer__vipLogo}>
              <Image
                src={vipImg}
                alt="vip logo"
                width={89}
                height={39}
                layout="responsive"
              />
            </div>
            <span className={styles.redPlus__drawer__membershipText}>
              MEMBERSHIP
            </span>
            <div className={styles.redPlus__benefits__head}>
              <StarIcon />
              <span className={styles.redPlus__benefits__heading}>
                UNLOCK BENEFITS
              </span>
              <StarIcon />
            </div>
            <></>
          </div>

          <div className={styles.redPlus__benefits_items}>
            {benefitsData.length &&
              benefitsData?.map((item, index) => {
                return (
                  <div className={styles.redPlus__benefits_item} key={index}>
                    <item.icon className={styles.redPlus__benefits__itemIcon} />
                    <div className={styles.redPlus__benefits_text}>
                      <p className={styles.redPlus__benefits_itemHeading}>
                        {item?.heading}
                      </p>
                      <p className={styles.redPlus__benefits_itemDesc}>
                        {item?.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            <span className={styles.redPlus__benefits__othersText}>
              and other benefits
            </span>
          </div>

          <div className={styles.redPlus__plan_buyBtn} onClick={handleBuy}>
            Buy VIP Membership
          </div>
        </div>
      </div>
    </>
  );
};

const MembershipSlider = ({ isOpen, setIsOpen, onBuyMembership, membershipPlans }) => {
  return (
    <Drawer
      open={isOpen}
      onClose={() => setIsOpen(false)}
      anchor={getDrawerAnchor()}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight(),
          borderRadius: getDrawerBorderRadius(),
        },
      }}
    >
      {/* {(isOpen === true || isOpen === false) &&
        <RedPlus setIsOpen={setIsOpen} onBuyMembership={onBuyMembership} />
      } */}
      {(isOpen === true || isOpen === false) && (
        <RedPlusDrawerDetails
          setIsOpen={setIsOpen}
          onBuyMembership={onBuyMembership}
          membershipPlans={membershipPlans}
        />
      )}
    </Drawer>
  );
};

export { MembershipSlider as default, RedPlusDrawerDetails };
