import Head from "next/head";
import { CircularProgress } from "@mui/material";
import MobileTitleBarV2 from "../MobileTitleBarV2";
import ShimmerPageLoader from "../shimmerPageLoader/shimmerPageLoader";
import EmptyScreen from "./EmptyScreen/EmptyScreen";
import CartStepsCont from "./CartStepsCont/CartStepsCont";
import AlertModalV5 from "./AlertModalV5/AlertModalV5";
import AlertSnackBar from "../CartV2/AlertSnackbar/AlertSnackbar";
import IsVIPMember from "../homepage/membership/isVIPMember";
import DeskTopHeaderShimmer from "../Header/desktopHeaderShimmer";
import EditExitButton from "./EditExitButton/EditExitButton";

import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useLoggedIn, useDeviceType } from "../../customHooks";
import { useCart } from "../../src/providers/cart";

import dynamic from "next/dynamic";

import { selectUserDetails, setloginSliderstate } from "../../src/slice/LoginPageSlice";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";
import { RED_SCREEN_SIZES } from "../../shared/variables";

import styles from "./index.module.css";

const DesktopHeader = dynamic(() => import("../HeaderV5/DesktopHeader"), {
  loading: () => <DeskTopHeaderShimmer />,
  ssr: true,
});

const CartV5 = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { cart, cartInfo, loading, errorMessage, setErrorMessage, setError, setCollectionDate, setCollectionSlot, applyCoupon, initializeCart } = useCart();
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();
  const userDetails = useSelector(selectUserDetails)

  const [showEmptyCart, setShowEmptyCart] = useState(false);
  const [cartErrorMessage, setCartErrorMessage] = useState("");
  const [alertSnackbarMessage, setAlertSnackbarMessage] = useState("");
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showExit, setShowExit] = useState(false);
  const [hideEmptyCart, setHideEmptyCart] = useState(false);

  const cartViewEvent = () => {
    const items = cart.map((cartItem, idx) => {
      return {
        item_id: cartItem?.product?.package?.id + "",
        item_name: cartItem?.product?.package?.name,
        index: idx,
        item_brand: "RedCliffe Labs",
        item_category: cartItem?.product?.package?.package_or_test,
        item_list_id: "cart_view",
        item_list_name: "Cart View",
        price:
          cartItem?.product?.package?.package_city_prices?.offer_price ??
          cartItem?.product?.package?.offer_price,
        quantity: 1,
      };
    });

    gtag &&
      gtag("event", "view_cart", {
        currency: "INR",
        value: cartInfo?.offerPrice,
        items: items,
      });
  };

  useEffect(() => {
    cartViewEvent();
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overscrollBehavior = "auto";
    };
  }, []);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.localStorage.getItem("upgrade")
    ) {
      setShowUpgradeModal(true);
    }
  }, [cart]);

  useEffect(() => {
    !showEmptyCart && cart?.length && setShowEmptyCart(true);
  }, [cart]);

  const nonBlockerErrorRegex = /coupon|Booking Failed.|can't edit this member|restricted to individuals aged 5|maximum 5 patients/i;

  useEffect(() => {
    if (errorMessage) {
      if (errorMessage?.match(nonBlockerErrorRegex)) {
        // setCartErrorMessage(errorMessage);
        setShowAlertModal(true);
      } else if (errorMessage !== "Unauthenticated") {
        setAlertSnackbarMessage(errorMessage);
      }
      // setErrorMessage(null);
      // setError(false);
    }
  }, [errorMessage]);

  useEffect(() => {
    if (!alertSnackbarMessage && errorMessage) {
      setError(false);
      setErrorMessage(null);
    }
  }, [alertSnackbarMessage])

  const editCartInitialization = async (bookingId, addPackagesAndMembers = true) => {
    const bookingRes = await fetch(`${PrefixApiBeta}core/bookings/customer?booking_id=${bookingId}`, {
      headers: {
        'Authorization': `Token ${userDetails?.user?.token}`
      }
    });
    const bookingObj = await bookingRes?.json();
    const booking = bookingObj?.results?.length && bookingObj?.results[0];
    initializeCart(booking);
    window.sessionStorage.setItem("cartInitialized", `${bookingId}`);
    // if (booking?.phlebo_assign_time && (booking?.phlebo?.name || booking?.phlebo?.fullname)) {
    // if (booking?.phlebo_start_time || booking?.booking_status === "cancelled" || booking?.pickup_status === "cancelled" || booking?.phlebo_reached) {
    //   router.replace('/');
    // } else {
    //   initializeCart(booking);
    // }
  }

  useEffect(() => {
    if (isLoggedIn) {
      setHideEmptyCart(true);
      let params = new URLSearchParams(window.location.search)

      if (window.sessionStorage.getItem('booking-edit')) {
        try {
          let bookingEditData = JSON.parse(sessionStorage.getItem('booking-edit'));
          if (bookingEditData?.bookingId && !window.sessionStorage.getItem("cartInitialized") || window.sessionStorage.getItem("cartInitialized")!==`${bookingEditData?.bookingId}`) {
            editCartInitialization(bookingEditData?.bookingId, false);
            setShowExit(true);
          }
          if (window.sessionStorage.getItem("cartInitialized")) {
            setShowExit(true);
          }
        } catch {
          sessionStorage.removeItem('booking-edit')
          router.replace('/');
        }
      } else if (params.get('edit')) {
        window.sessionStorage.setItem('booking-edit', JSON.stringify({ bookingId: params.get('edit'), expiryTime: Date.now() + 1800000 }))
        editCartInitialization(params.get('edit'), true);
        setShowExit(true);
      }

      if (params.get('edit')) {
        if (window.screen.width <= RED_SCREEN_SIZES.SM_MAX_WIDTH)
          router.push('/checkout')
        else
          router.replace('/checkout')
      }
      setHideEmptyCart(false);
    }
  }, [isLoggedIn])

  // useEffect(() => {
  //   if (router?.query?.edit && isLoggedIn) {
  //     if (deviceType === 'mobile') {
  //       if (window.sessionStorage.getItem('booking-edit')) {
  //         setOpenConfirmModal(true);
  //       } else {
  //         editCartInitialization(router?.query?.edit);
  //         window.sessionStorage.setItem('booking-edit', JSON.stringify({ bookingId: router?.query?.edit, expiryTime: Date.now() + 1800000 }))
  //         router.push('/checkout');
  //       }
  //     } else {
  //       if (!window.sessionStorage.getItem('booking-edit'))
  //         window.sessionStorage.setItem('booking-edit', JSON.stringify({ bookingId: router?.query?.edit, expiryTime: Date.now() + 1800000 }))
  //       editCartInitialization(router?.query?.edit);
  //       router.replace('/checkout')
  //     }
  //   }
  // }, [router, isLoggedIn])

  // useEffect(() => {
  //   if (window.sessionStorage.getItem('booking-edit')) {
  //     let bookingEditData = JSON.parse(sessionStorage.getItem('booking-edit'));
  //     bookingEditData?.bookingId && editCartInitialization(bookingEditData?.bookingId);
  //   }
  //   if (!router?.query?.edit && window.location.pathname?.includes('edit')) {
  //     router.push('/checkout')
  //   }
  // }, [])


  return (
    <>
      <Head>
        <title>Checkout</title>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </Head>

      {deviceType === "mobile" ? (
        <div className={styles.mobileOnly}>
          <MobileTitleBarV2 title="Cart" AdditionalButton={showExit ? <EditExitButton /> : () => null} />
        </div>
      ) : (
        <DesktopHeader />
      )}

      <IsVIPMember />

      {cart?.length ? (
        <CartStepsCont
          cartErrorMessage={cartErrorMessage}
          setCartErrorMessage={setCartErrorMessage}
          showAlertModal={showAlertModal}
          setShowAlertModal={setShowAlertModal}
          message={alertSnackbarMessage} 
          setMessage={setAlertSnackbarMessage}
          showExit={showExit}
        />
      ) : isLoggedIn === undefined || (cart?.length === 0 && loading)|| hideEmptyCart || (router?.query?.edit) ? ( // may be needed to add adiitional checks here
        deviceType === "mobile" ? (
          <div className={styles.mobileOnly}>
            <ShimmerPageLoader />
          </div>
        ) : (
          <CircularProgress
            style={{ position: "absolute", top: "50%", left: "50%" }}
          />
        )
        ) : !hideEmptyCart && isLoggedIn === true || showEmptyCart ? (
        <EmptyScreen
          head="Your Cart is empty"
          btnText="Explore Tests"
          onClick={() => router.push("/search")}
        />
      ) : !hideEmptyCart && ( 
        <EmptyScreen
          head="Access your cart items by logging in"
          btnText="Log in"
          onClick={() => dispatch(setloginSliderstate(true))}
        />
      )}

      <AlertModalV5
        open={showAlertModal}
        setOpen={setShowAlertModal}
        message={errorMessage || cartErrorMessage}
        btnText={errorMessage ? "OK" : "Proceed"}
        onClose={() => {
          if (errorMessage)
            setTimeout(() => {
              setErrorMessage(null), setError(false);
            }, [500]);
          setShowAlertModal(false);
        }}
        onBtnClick={() => {
          if (errorMessage)
            setTimeout(() => {
              setErrorMessage(null), setError(false);
            }, [500]);
          setShowAlertModal(false);
        }}
      />

      <AlertSnackBar message={alertSnackbarMessage} setMessage={setAlertSnackbarMessage} autoHideTime={1000}/>
      <AlertModalV5
        open={showUpgradeModal}
        setOpen={setShowUpgradeModal}
        message={`Your previous package has been upgraded to  <span style = "color:#E00646;">${
          typeof window !== "undefined" &&
          window?.localStorage.getItem("upgrade")
        }</span> `}
        btnText={"Got it!"}
        onClose={() => {
          setTimeout(() => {
            if (typeof window !== "undefined")
              window.localStorage.removeItem("upgrade");
          }, 600);

          setShowUpgradeModal(false);
        }}
        onBtnClick={() => {
          setTimeout(() => {
            if (typeof window !== "undefined")
              window.localStorage.removeItem("upgrade");
          }, 600);
          setShowUpgradeModal(false);
        }}
      />

      <AlertSnackBar
        message={alertSnackbarMessage}
        setMessage={setAlertSnackbarMessage}
        autoHideTime={1000}
      />
    </>
  );
};

export default CartV5;
