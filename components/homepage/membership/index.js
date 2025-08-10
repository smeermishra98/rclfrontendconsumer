import React, { useState, useEffect } from "react";
import Image from "next/legacy/image";
import styles from "./membership.module.css";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { getVIP_Status } from "../../../src/slice/userSlice";
import { useCart } from "../../../src/providers/cart";

const index = () => {
  const [isMobile, setIsMobile] = useState(false);
  const openDrawer = () => setIsOpen(true);
  const router = useRouter();
  const dispatch = useDispatch();
  const { cart, subscriptionInCart } = useCart();

  useEffect(() => {
    if (screen.width >= 480) {
      setIsMobile(false);
    } else {
      setIsMobile(true);
    }
  }, []);

  const [isOpen, setIsOpen] = useState(undefined);
  const VIP_Status = useSelector(getVIP_Status);

  // ---------- FOR GTM EVENTS ----------------
  const [cartValue, setCartValue] = useState(0);

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  //  const useProfile = useSelector((state) => state.loginPageSlice.useProfile);

  //  useEffect(() => {
  //   if (userDetails?.user) {
  //     const token = userDetails?.user?.token
  //     dispatch(getUserProfile({ token: token }));
  //   }
  // }, [userDetails])

  useEffect(() => {
    if (cart?.length) {
      let tmpCumulativeOfferPrice = 0;
      if (cart && cart?.length) {
        cart.forEach((pack) => {
          tmpCumulativeOfferPrice +=
            pack?.product?.package?.package_city_prices?.offer_price ??
            pack?.product?.package?.offer_price;
        });
      }
      setCartValue(tmpCumulativeOfferPrice);
    }
  }, [cart]);

  // ---------- END OF GTM EVENTS ----------------

  // GA on VIP Banner Click
  const funcGA = () => {
    gtag("event", "rcl_vip_membership_click", {
      screen_name: "rcl_home_view",
    });
  };

  return (
    <>
      {subscriptionInCart.subscription || !VIP_Status ? (
        <div
          className={
            isMobile
              ? styles.membershipBannerDivMob
              : `${styles.membershipBannerDiv} container`
          }
          onClick={funcGA}
        >
          {isMobile ? (
            <Image
              onClick={() => router.push("/subscription")}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/938b5092-e3fd-4c44-a8f3-f3bfcafdfe66.png"
              height="110"
              width="450"
              alt="membership banner"
            />
          ) : (
            <Image
              onClick={() => router.push("/subscription")}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/61eaa469-42ce-4d96-9b3b-c1aad7fd7e8a.png"
              height="177"
              width="1280"
              alt="membership banner"
            />
          )}
        </div>
      ) : null}

      {/* <MembershipSlider isOpen={isOpen} setIsOpen={setIsOpen} /> */}
    </>
  );
};

export default index;
