import React, { useState } from "react";
import styles from "./free_vip.module.css";
import VIPCrown from "../../assets/svg/vipCrown.svg";
import Image from "next/image";
import VipForm from "./VipForm";
import { SwipeableDrawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../shared/utils";
import { RxCross2 } from "react-icons/rx";

// imported SVGs
import StarIcon from "../../assets/svg/star.svg";
import PercentageIcon from "../../assets/svg/percentage.svg";
import DiamondIcon from "../../assets/svg/diamondIcon.svg";
import WalletIcon from "../../assets/svg/walletIcon.svg";
const BENEFITS_DATA = [
  {
    id: 1,
    Icon: PercentageIcon,
    heading: "10% off with Every booking",
    description:
      "Enjoy 10% discount on your health test booking",
  },
  {
    id: 2,
    Icon: DiamondIcon,
    heading: "Free Premium Slots",
    description: "No collection charges for your bookings except express slots",
  },
  {
    id: 3,
    Icon: WalletIcon,
    heading: "100% cashback in wallet",
    description: "Get 100% RedCash cashback on your first booking and 5% cashback from subsequent bookings",
  },
];
const VIP_IMG =
  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";


const FreeVip = ({setSuccessMessage}) => {

  const [vipFormDrawerOpen, setVipFormDrawerOpen] = useState(false);

  return (
    <>
      <div className={styles.freevip_container}>
        <div className={`${styles.redPlus__container} ${styles.vip__container}`}>
          <div className={styles.freevip__logo__wrapper}>
            <Image
              src={
                "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/f5f13c91-329a-4237-a07c-1497a9345e8e.png"
              }
              width={133}
              height={44}
              alt="redcliffe logo"
            />
          </div>
          <div className={styles.redPlus__body}>
            <div className={styles.redPlus__heading}>
              <VIPCrown className={styles.redPlus__crownIcon} />
              <div className={styles.redPlus__vipLogo}>
                <Image
                  src={VIP_IMG}
                  alt="vip logo"
                  width={131}
                  height={60}
                />
              </div>
            </div>

            <div className={styles.redPlus__notVip}>
              <p className={styles.redPlus__notVip_subheading}>MEMBERSHIP</p>
              <p className={styles.redPlus__notVip_desc}>
                Exclusive membership for healthy India
              </p>
              <div className={styles.redPlus__plan}>
                <span className={styles.redPlus__plan_head}>
                  SPECIAL OFFER FOR YOU
                </span>
                <div className={styles.redPlus__plan__price}>
                  <span className={styles.redPlus__plan__offerPrice}>
                    &#8377;499/-
                  </span>
                  <div className={styles.redPlus__plan__duration}>
                    <span className={styles.redPlus__plan__durationText}>
                      for 12 months
                    </span>
                  </div>
                </div>
                <div
                  className={styles.redPlus__plan_buyBtn}
                  onClick={() => { setVipFormDrawerOpen(true) }}
                >
                  Enter Coupon Code
                </div>
              </div>
            </div>

            <div className={styles.redPlus__benefits}>
              <div className={styles.redPlus__benefits__head}>
                <StarIcon />
                <span className={styles.redPlus__benefits__heading}>
                  EXCLUSIVE BENEFITS
                </span>
                <StarIcon />
              </div>
              <div className={styles.redPlus__benefits_items}>
                {BENEFITS_DATA.map(({ Icon, heading, description }, index) => {
                  return (
                    <div className={styles.redPlus__benefits_item} key={index}>
                      <Icon
                        className={styles.redPlus__benefits__itemIcon}
                      />
                      <div className={styles.redPlus__benefits_text}>
                        <p className={styles.redPlus__benefits_itemHeading}>
                          {heading}
                        </p>
                        <p className={styles.redPlus__benefits_itemDesc}>
                          {description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      {vipFormDrawerOpen && (
        <SwipeableDrawer
          open={vipFormDrawerOpen}
          onOpen={() => { }}
          onClose={() => {
            setVipFormDrawerOpen(false);
          }}
          anchor={getDrawerAnchor()}
          sx={{
            "& .MuiDrawer-paper": {
              height: getDrawerHeight("auto"),
              borderRadius: getDrawerBorderRadius("15px 15px 0 0"),
            },
          }}
        >
          <div className={styles.vipFormDrawer}>
            <div className={styles.vipFormDrawerHeadCont}>
              <h6>Enter Coupon Code</h6>
              <RxCross2 onClick={() => setVipFormDrawerOpen(false)} />
            </div>
            <div className={styles.freevip_main_container}>
              <div className={styles.freevip_container_top}>
                <h1>You are just a step away for your free VIP membership</h1>
                <div className={styles.freevip_container_vip}>
                  <div className={styles.freevip_container_vip_crown}>
                    <VIPCrown style={{ width: "100%", height: "100%" }} />
                  </div>
                  <Image
                    src={VIP_IMG}
                    alt="vip logo"
                    width={131}
                    height={60}
                    style={{ display: "block" }}
                  />
                  <p>MEMBERSHIP</p>
                </div>
              </div>
              <VipForm
                setSuccessMessage={setSuccessMessage}
              />
            </div>
          </div>
        </SwipeableDrawer>
      )}
    </>
  );
};

export default FreeVip;