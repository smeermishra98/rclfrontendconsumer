import React, { useEffect } from "react";
import Header from "../../components/headerV2/headerV2";
import styles from "./CartV2.module.css";
import AddTestBtn from "../../components/CartV2/AddTestBtn/AddTestBtn";
import MobileTitleBar from "../../components/mobileTitleBar/mobileTitleBar";
import PackagesCards from "../../components/CartV2/PackagesCards/PackagesCards";
import Address from "../../components/CartV2/Address/Address";
import Slot from "../../components/CartV2/Slot/Slot";
import Offers from "../../components/CartV2/Offers/Offers";
import MembershipCard from "../../components/CartV2/MembershipCard/MembershipCard";
import BillSummary from "../../components/CartV2/BillSummary/BillSummary";
import Payment from "../../components/CartV2/Payment/Payment";
import BottomBar from "../../components/CartV2/BottomBar/BottomBar";
import ErrorHighlightHandler from "../../components/CartV2/ErrorHighlightHandler/ErrorHighlightHandler";
import { getVIP, selectMembers, getMembers, selectAddresses, getAddresses } from "../../src/slice/userSlice";
import Head from "next/head";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../src/providers/cart";
import EmptyCart from "../../components/CartV2/EmptyCart/EmptyCart";
import { selectUserDetails } from "../../src/slice/LoginPageSlice";
import DisabledCard from "../../components/CartV2/DisabledCard/DisabledCard";
import { flattenItems } from "../../shared/utils/moenage";
import ShimmerPageLoader from "../../components/shimmerPageLoader/shimmerPageLoader";
import { useIsMobile } from "../../shared/utils";
import { CircularProgress } from "@mui/material";

const CartV2 = () => {
  const dispatch = useDispatch()
  const userDetails = useSelector(selectUserDetails);
  const VIP = useSelector(getVIP);
  const { cart, cartInfo } = useCart();
  const isMobile = useIsMobile()

  const addresses = useSelector(selectAddresses)
  const members = useSelector(selectMembers)

  useEffect(() => {
    if (userDetails?.user?.token) {
      !addresses && dispatch(getAddresses());
      !members && dispatch(getMembers())
    }
  }, [userDetails])

  useEffect(() => {
    //---------------------Event Tracking------------------------------
    let items = []
    cart.forEach((cartItem, i) => {
      items.push({
        item_id: cartItem?.product?.package?.id,
        item_name: cartItem?.product?.package?.name,
        affiliation: "Redcliffe labs",
        index: i,
        item_brand: "Redcliffe labs",
        currency: "INR",
        item_category: cartItem?.product?.package?.package_or_test,
        price: cartItem?.product?.package?.package_city_prices?.offer_price ?? cartItem?.product?.package?.offer_price
      })
    })

    //----------------------GA--------------------------------
    window.dataLayer = window.dataLayer || [];

    window.gtag("event", "view_cart", {
      currency: "INR",
      value: cartInfo.offerPrice,
      items: items
    });

    //------------------Moengage-------------------------
    if (window?.Moengage) {
      Moengage.track_event("view_cart", {
        currency: "INR",
        value: cartInfo.offerPrice,
        ...flattenItems(items)
      });
    }
    //-----------------------End Event Tracking------------------
  }, [cart.length])

  return (
    <>
      <Head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </Head>

      <div className={styles.cart__header__wrapper}>
        <Header />
      </div>

      {!userDetails?.user?.token || (addresses && members) ? (
        <>
          <div className={styles.cart__mobile__title__bar}>
            <MobileTitleBar title={"Cart"} />
          </div>

          {cart.length ? (
            <div className={styles.cart__container}>
              <div className={styles.cart__left__section}>

                <AddTestBtn />
                <PackagesCards />
                {userDetails?.user?.token ? (
                  <>
                    <Address />
                    <Slot />
                    <Offers />
                  </>
                ) : (
                  <>
                    <DisabledCard head={"Address"} subHead={"Your sample will be collected as per details"} />
                    <DisabledCard head={'Slot'} subHead={"Most of our users book morning slots"} />
                    <DisabledCard head={'Payment'} subHead={"Select Payment options "} />
                  </>
                )}
              </div>

              <div
                className={styles.cart__right__section}
                style={{
                  marginBottom: (VIP.VIP_Status && (VIP.VIP_Bookings < 10)) ? "120px" : "70px"
                  //  userDetails?.user?.token
                  // ? (VIP.VIP_Status && (VIP.VIP_Bookings < 10)) ? "120px" : "70px"
                  // : "70px"
                }}
              >
                {userDetails?.user?.token ? <MembershipCard /> : null}
                <BillSummary />
                <Payment />
                <BottomBar />
              </div>
            </div>
          ) : (
            <EmptyCart />
          )
          }

          <ErrorHighlightHandler />
        </>
      ) : (
        isMobile ? <ShimmerPageLoader routeChange={false} /> : <CircularProgress className={styles.progress} size={50} thickness={5} style={{ color: '#3498db' }} />
      )}
    </>
  );
}

export default CartV2;