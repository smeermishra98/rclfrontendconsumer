import React, { useState } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { useDeviceType } from "../../../customHooks";
import styles from "./MemberSection.module.css";
import { getVIP_Status } from "../../../src/slice/userSlice";
import { useCart } from "../../../src/providers/cart";
import MembershipSlider from "../../homepage/membership/MembershipSlider";
import { selectUserProfile } from "../../../src/slice/LoginPageSlice";
import EditProfile from "../../../assets/svg/editProfile.svg";
import MyProfileIcon from "../../../assets/svg/myProfileIcon.svg";
import PremiumUser from "../../../assets/svg/profile_premium.svg";
import BlueArrow from "../../../assets/svg/blueArrow.svg";
import MembershipExpired from "../../../assets/svg/memebershipExpired.svg";
const MemberSection = ({ customerData }) => {
  const router = useRouter();
  const deviceType = useDeviceType();
  const [isOpen, setIsOpen] = useState(undefined);
  const { subscriptionInCart } = useCart();
  // const openDrawer = () => setIsOpen(true);
  const VIP_Status = useSelector(getVIP_Status);

  const userProfile = useSelector(selectUserProfile);

  const getRemainingTime = () => {
    if (userProfile?.profile?.subscription_expiry) {
      const activeDate = new Date(userProfile?.profile?.subscription_expiry);
      const today = new Date();

      const _MS_PER_DAY = 1000 * 60 * 60 * 24;
      // Discard the time and time-zone information.
      const utc1 = Date.UTC(
        activeDate.getFullYear(),
        activeDate.getMonth(),
        activeDate.getDate()
      );
      const utc2 = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      );
      const difference = Math.floor((utc1 - utc2) / _MS_PER_DAY);
      if (difference > 0) return difference;
      else return -1;
    } else return -2;
  };

  const handleClickVIP = () => {
    if (
      getRemainingTime() <= 30 &&
      getRemainingTime() >= -1 &&
      process.env.NEXT_PUBLIC_VIP_RENEWAL
    ) {
      gtag("event", "vip_profile_click", {
        screen_name: "renew-membership",
        link: "/renew-membership",
      });
      if (deviceType === "desktop") {
        router.push("/renew-membership");
      } else {
        router.push({
          pathname: "/renew-membership",
        });
      }
    } else {
      gtag("event", "vip_profile_click", {
        screen_name: "subscription",
        link: "/subscription",
      });
      if (deviceType === "desktop") {
        router.push("/subscription");
      } else {
        router.push({
          pathname: "/subscription",
        });
      }
    }
  };

  const profileRouteHandler = (e) => {
    if (e.target.id === "edit__icon") {
      router.push("/dashboard/userprofile?edit=true");
    } else {
      router.push("/dashboard/userprofile");
    }
  };

  const checkVipMembershipStatus = () => {
    if (!subscriptionInCart.subscription && VIP_Status) {
      if (getRemainingTime() <= 30 && getRemainingTime() > 0) {
        return `Expiring in ${getRemainingTime()} days!`;
      } else if (getRemainingTime() === -1) return "Membership Expired!";
    } else return "";
  };

  return (
    <>
      <div className={styles.primaryMemberSection}>
        <div className={styles.primaryMemberSection__profile}>
          <div
            className={styles.primaryMemberSection__profileDetails}
            onClick={(e) => profileRouteHandler(e)}
            style={{
              backgroundColor: router.asPath?.includes("userprofile")
                ? "#DBF5F980"
                : "white",
            }}
          >
            <div className={styles.primaryMemberSection__profileDetails_div}>
              {!subscriptionInCart.subscription && VIP_Status ? (
                <div
                  className={styles.primaryMemberSection__profileIconPremium}
                >
                  {getRemainingTime() === -1 &&
                  process.env.NEXT_PUBLIC_VIP_RENEWAL ? (
                    <MembershipExpired />
                  ) : (
                    <PremiumUser />
                  )}
                </div>
              ) : (
                <div className={styles.primaryMemberSection__profileIcon}>
                  <MyProfileIcon />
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

            <EditProfile
              id="edit__icon"
              style={{ margin: "15px 0 15px 20px" }}
              className={styles.primaryMemberSection__profileEdit}
            />
          </div>
          <div
            className={styles.primaryMemberSection__profile__premium}
            onClick={() => {
              handleClickVIP();
              // Track Moengage event
              window.Moengage?.track_event("rcl_vip_membership_click", {
                version: "v5",
              });
            }}
            style={{
              backgroundColor: router.asPath?.includes("subscription")
                ? "#DBF5F980"
                : "white",
            }}
          >
            <div className={styles.vip_content_container}>
              {!subscriptionInCart.subscription && VIP_Status ? (
                <>
                  {getRemainingTime() <= 30 &&
                  getRemainingTime() >= -1 &&
                  process.env.NEXT_PUBLIC_VIP_RENEWAL ? (
                    <span
                      className={
                        styles.primaryMemberSection__profile__premiumText
                      }
                    >
                      Renew VIP
                    </span>
                  ) : (
                    <span
                      className={
                        styles.primaryMemberSection__profile__premiumText
                      }
                    >
                      View VIP membership benefits
                    </span>
                  )}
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

              <BlueArrow />
            </div>
            {checkVipMembershipStatus() !== "" &&
            getRemainingTime() <= 30 &&
            process.env.NEXT_PUBLIC_VIP_RENEWAL ? (
              <div className={styles.vip_status_container}>
                <p>{checkVipMembershipStatus()}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <MembershipSlider isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default MemberSection;
