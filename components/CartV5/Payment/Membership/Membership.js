import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../../../src/providers/cart";
import { useDeviceType } from "../../../../customHooks";
import { useRouter } from "next/router";
import VIPMembershipV5 from "../../VIPMembershipV5/VIPMembershipV5";
import { SwipeableDrawer } from "@mui/material";

import {
  getVIP_Bookings,
  getVIP_Status,
  setVIP_Discount,
  setVIP_DiscountType,
  setVIP_Status,
} from "../../../../src/slice/userSlice";

import { ripple } from "../../../../shared/utils";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../../../shared/utils";
import { selectUserProfile } from "../../../../src/slice/LoginPageSlice";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import VIPCrown from "../../../../assets/svg/vip-crown-5.svg";
import styles from "./Membership.module.css";

const Membership = () => {
  const dispatch = useDispatch();
  const { addRemoveSubscription, subscriptionInCart } = useCart();
  const deviceType = useDeviceType();
  const VIP_Status = useSelector(getVIP_Status);
  const VIP_Bookings = useSelector(getVIP_Bookings);
  const router = useRouter();
  const [openVIPBenifits, setOpenVIPBenifits] = useState(false);
  const useProfile = useSelector((state) => state.loginPageSlice.useProfile);
  const userProfile = useSelector(selectUserProfile);

  useEffect(() => {
    // GA Events for checking vip status
    gtag &&
      gtag("event", "rcl_vip_membership_status", {
        screen_name: "cart",
        is_vip: VIP_Status === false ? 0 : 1,
      });
  }, []);

  const membershipClickHandler = (e) => {
    if (!subscriptionInCart?.subscription) {
      ripple(e, 250);
      setOpenVIPBenifits(true);
      //---------------Event--------------
      // gtag && gtag("event", "cart_vip_explore_benefits", {});
      window?.gtag("event", "rcl_vip_membership_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

      window?.Moengage?.track_event("rcl_vip_membership_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

    }
  };

  const onBuyMembership = (subscription) => {
    dispatch(setVIP_Status(true));
    dispatch(setVIP_Discount(subscription?.discount));
    dispatch(setVIP_DiscountType(subscription.discount_type));
    addRemoveSubscription(subscription, true);
  };

  const subscriptionRemoveHandler = (e) => {
    ripple(e, 250);
    dispatch(setVIP_Status(!VIP_Status));
    addRemoveSubscription(null, false);
    // setTimeout(() => {
    //   addRemoveSubscription(null, false);
    // }, 250)

    //---------------Event--------------

    // gtag &&
    //   gtag("event", "vip_cart_remove_button", {
    //     screen_name: "cart",
    //     button_click: true,
    //   });

    window?.gtag("event", "rcl_vip_membership_click_remove", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_vip_membership_click_remove", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

  };

  const isTimesPrimeVIP = () => {
    if (typeof window !== "undefined") {
      let allCookies = document.cookie;
      if (allCookies?.length > 0) {
        let cookieArr = allCookies.split(";");
        for (let i = 0; i < cookieArr.length; i++) {
          if (cookieArr[i].includes("times-prime=true")) return true;
        }
      }
      return false;
    }
    return false;
  };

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

  return (
    <>
      {(!isTimesPrimeVIP() && !VIP_Bookings &&
      (!VIP_Status || subscriptionInCart?.subscription)) ? (
        !(!VIP_Status && useProfile?.profile.booking_count > 10) ?(
        <div
          className={styles.cont}
          onClick={membershipClickHandler}
          style={{
            cursor:
              deviceType === "mobile"
                ? "none"
                : VIP_Status
                ? "default"
                : "pointer",
          }}
        >
          <VIPCrown />
          <div>
            <p>
              {subscriptionInCart?.status
                ? "Membership Added @" +
                  subscriptionInCart.subscription.subscription_amount
                : "Buy VIP membership" + (deviceType === "mobile" ? "for more benefits" : "")   
              }
            </p>
            {deviceType !== "mobile" && (
              <span>Get 10% off with every booking & more</span>
            )}
          </div>
          {subscriptionInCart?.subscription ? (
            <span onClick={subscriptionRemoveHandler}>Remove</span>
          ) : (
            <ChevronRightIcon style={{ fontSize: "2rem" }} />
          )}
        </div>
        ) : null
      ) : (
      //  VIP_Status && getRemainingTime() <= 30 && getRemainingTime() >= -1 
      //   ? (<div
      //       className={styles.cont}
      //       onClick={membershipClickHandler}
      //       style={{
      //         cursor:
      //           deviceType === "mobile"
      //             ? "none"
      //             : "pointer"
      //       }}
      //     >
      //       <VIPCrown />
      //       <div>
      //         <p>
      //           {subscriptionInCart?.status
      //             ? "Membership Added @" +
      //               subscriptionInCart.subscription.subscription_amount
      //             : "Renew VIP membership for more benefits" +
      //               (deviceType === "mobile" ? "for more benefits" : "")}
      //         </p>

      //         {deviceType !== "mobile" && (
      //           <span>Get 10% off with every booking & more</span>

      //         )}

      //       </div>
      //       {subscriptionInCart?.subscription ? (
      //         <span onClick={subscriptionRemoveHandler}>Remove</span>
      //       ) : (
      //         <ChevronRightIcon style={{ fontSize: "2rem" }} />
      //       )}
      //     </div>
      //   ) :
      null )}
      
      <SwipeableDrawer
        open={openVIPBenifits}
        onOpen={() => setOpenVIPBenifits(true)}
        anchor={getDrawerAnchor()}
        onClose={() => {
          setOpenVIPBenifits(false);
        }}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight("calc(100dvh - 60px)"),
            borderRadius: getDrawerBorderRadius("15px 15px 0 0"),
            background: "#0e3f6c",
          },
          // "&.MuiDrawer-modal": {
          //   zIndex: "2100",
          // },
        }}
      >
        <VIPMembershipV5
          setOpen={setOpenVIPBenifits}
          onBuyMembership={onBuyMembership}
        />
      </SwipeableDrawer>
    </>
  );
};

export default Membership;
