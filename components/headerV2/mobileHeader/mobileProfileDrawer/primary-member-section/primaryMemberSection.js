import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import Image from "next/legacy/image";

// styles
import styles from "./primaryMemberSection.module.css";

// assets
import ProfileIcon from "../../../../../assets/svg/profile-icn.svg";
import GoldenArrow from "../../../../../assets/svg/goldenArrow.svg";
import EditIcon from "../../../../../assets/svg/editMe.svg";
import BagIcon from "../../../../../assets/svg/bagIcon.svg";
import DownloadIcon from "../../../../../assets/svg/download.svg";

// slices
import { getVIP_Status } from "../../../../../src/slice/userSlice";

// components
import MembershipSlider from "../../../../homepage/membership/MembershipSlider";
import { useCart } from "../../../../../src/providers/cart";

const PrimaryMemberSection = ({ customerData, setOpenProfileDrawer }) => {
  const router = useRouter();
  const [screenwidth, setScreenwidth] = useState("");
  const [isOpen, setIsOpen] = useState(undefined);
  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);

  const openDrawer = () => setIsOpen(true);

  // getting user's VIP status
  const VIP_Status = useSelector(getVIP_Status);

  const handleClickVIP = () => {
    // if (screenwidth > 480) {
    //   router.push("/subscription");
    //   if (router.asPath === "/subscription") {
    //     setOpenProfileDrawer(false);
    //   }
    // } else {
    //   openDrawer();
    // }
    
    // GA for clicking on BECOME A VIP
    gtag("event", "vip_profile_click", {
      screen_name: "subscription",
      link: "/subscription"
    });

    if (screenwidth > 480) {
      router.push("/subscription");
    } else {
      router.push({
        pathname: "/subscription",
        query: {
          from: "profileDrawer",
        },
      });
    }

    setOpenProfileDrawer(false);
  };

  const { subscriptionInCart } = useCart();

  return (
    <>
      <div className={styles.primaryMemberSection}>
        <div className={styles.primaryMemberSection__profile}>
          <div className={styles.primaryMemberSection__profileDetails}>
            <div className={styles.primaryMemberSection__profileDetails_div}>
              {!subscriptionInCart.subscription && VIP_Status ? (
                <div
                  className={styles.primaryMemberSection__profileIconPremium}
                >
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b83a64f1-3ce5-4b3e-b354-b8ae04aa98d4.gif"
                    alt="premium profile icon"
                    width={76}
                    height={76}
                    layout="responsive"
                    objectFit="cover"
                  />
                </div>
              ) : (
                <div className={styles.primaryMemberSection__profileIcon}>
                  <ProfileIcon />
                </div>
              )}
              <div className={styles.primaryMemberSection__profileText}>
                <span className={styles.primaryMemberSection__userName}>
                  {customerData?.fullname ?? "Guest"}
                </span>
                <span className={styles.primaryMemberSection__userNumber}>
                  +91 {customerData?.phonenumber}
                </span>
              </div>
            </div>
            <EditIcon
              className={styles.primaryMemberSection__profileEdit}
              onClick={() => {
                router.push("/dashboard/userprofile");
              }}
            />
          </div>
          <div
            className={styles.primaryMemberSection__profile__premium}
            onClick={handleClickVIP}
          >
            {VIP_Status ? (
              <>
                {" "}
                {/* <Crown /> */}
                <span
                  className={styles.primaryMemberSection__profile__premiumText}
                >
                  View premium benefits
                </span>
              </>
            ) : (
              <span
                className={
                  styles.primaryMemberSection__profile__premiumTextBecome
                }
              >
                Become a VIP
              </span>
            )}

            <GoldenArrow />
          </div>
        </div>
        <div className={styles.primaryMemberSection__actions}>
          <div
            className={`${styles.primaryMemberSection__actions__myOrder} ${styles.primaryMemberSection__action}`}
            onClick={() => {
              router.push("/dashboard/orders");
              setOpenProfileDrawer(false);
            }}
          >
            <BagIcon
              className={styles.primaryMemberSection__actions__myOrderIcon}
            />
            <span className={styles.primaryMemberSection__actions__myOrderText}>
              My Orders
            </span>
          </div>
          <div
            className={`${styles.primaryMemberSection__actions__downloadReport} ${styles.primaryMemberSection__action}`}
            onClick={() => {
              router.push("/my-reports");
              setOpenProfileDrawer(false);
            }}
          >
            <DownloadIcon
              className={
                styles.primaryMemberSection__actions__downloadReportIcon
              }
            />
            <span
              className={
                styles.primaryMemberSection__actions__downloadReportText
              }
            >
              Download Report
            </span>
          </div>
        </div>
      </div>
      <MembershipSlider isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default PrimaryMemberSection;
