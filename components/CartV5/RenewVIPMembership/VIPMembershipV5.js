import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks";
import { Modal, Box, Fade, Backdrop } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import styles1 from "../AlertModalV5/AlertModalV5.module.css";
import Head from "next/head";
import Image from "next/image";
import Star from "../../../assets/images/vip-emoji.png";
// import ShimmerCard from "../../shimmerCard/shimmerCard";

import { setVIP_Status } from "../../../src/slice/userSlice";
import {
  selectUserProfile,
  setloginSliderstate,
  selectloginSlider,
} from "../../../src/slice/LoginPageSlice";

import { PrefixApi, PrefixApiBeta } from "../../../src/slice/PrefixApi";

import styles from "./VIPMembershipV5.module.css";

import NavArrow from "../../../assets/svg/navArr.svg";
import VIPCrown from "../../../assets/svg/vipCrown.svg";

import StarIcon from "../../../assets/svg/star.svg";
import CongRight from "../../../assets/svg/rightCo.svg";
import CongLeft from "../../../assets/svg/leftCo.svg";

import Link from "next/link";

import OfferImage from "../../../assets/svg/renew/offer.svg";
import Premium from "../../../assets/svg/renew/premium.svg";
import Cashback from "../../../assets/svg/renew/cashback.svg";
import ALertSvg from "../../../assets/svg/renew/alert.svg";

const VIP_IMG =
  "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";

const VIPMembershipV5 = ({ setOpen, onBuyMembership }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const userProfile = useSelector(selectUserProfile);
  const loginSlider = useSelector(selectloginSlider);

  const { cartInfo, addRemoveSubscription, razorpayPayment } = useCart();
  const loggedIn = useLoggedIn();
  const deviceType = useDeviceType();

  const startTime = useRef(new Date().getTime());
  const razorpayStartTime = useRef(null);

  const [membershipPlan, setMembershipPlan] = useState(null);
  const [membershipClicked, setMembershipClicked] = useState(false);
  const [openSucess, setOpenSucess] = useState(false);
  const [loader, setLoader] = useState(false);
  const [paymentFailed, setPaymentFailed] = useState(false);

  const [vipData, setVipData] = useState();

  //----------------------------GTM EVENT FUNCTIONS--------------------------------------
  const viewGtm = () => {
    !onBuyMembership &&
      window.gtag &&
      gtag("event", "loyalty", {
        eventAction: "banner_tap_homepage",
        eventLabel: `${loggedIn ? "Logged_in" : "Not_logged_in"} | ${
          cartInfo.items
        } | ${cartInfo.offerPrice}`,
        non_interaction: "FALSE",
      });
  };

  const backGTM = (endTime) => {
    const calculateTimeSpentSec = Math.floor(
      (endTime - startTime.current) / 1000
    );
    gtag &&
      gtag("event", "loyalty", {
        eventAction: onBuyMembership ? "back_tap_cart" : "back_tap_homepage",
        eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
        non_interaction: "FALSE",
      });
  };

  const buyMembershipGTM = (endTime) => {
    const calculateTimeSpentSec = Math.floor(
      (endTime - startTime.current) / 1000
    );
    gtag &&
      gtag("event", "loyalty", {
        eventAction: onBuyMembership ? "Buy_tap_cart" : "Buy_tap_homepage",
        eventLabel: `${calculateTimeSpentSec} | ${membershipPlan?.id} | ${cartInfo.offerPrice}`,
        non_interaction: "FALSE",
      });
  };

  const razorpayGTM = (endTime, paymentSucess) => {
    const calculateTimeSpentSec = Math.floor(
      (endTime - razorpayStartTime.current) / 1000
    );
    gtag &&
      gtag("event", "loyalty", {
        eventAction: onBuyMembership
          ? "exit_payment_cart"
          : "exit_payment_homepage",
        eventLabel: `${calculateTimeSpentSec} | ${
          paymentSucess ? "payment completed" : "payment not_completed"
        }`,
        non_interaction: "FALSE",
      });
  };
  //-------------------------END GTM EVENT FUNCTIONS-------------------------------------

  const getSubscriptionPlan = async () => {
    try {
      const response = await fetch(`${PrefixApi}auth/subscriptions/`);
      const data = await response.json();

      let subscriptionPlans = data?.results?.sort(
        (a, b) => a.subscription_amount - b.subscription_amount
      );
      setMembershipPlan(subscriptionPlans?.length && subscriptionPlans[0]);
    } catch {
      window.alert("Network Error");
    }
  };

  const handleOpenSuccess = () => {
    dispatch(setVIP_Status(true));
    addRemoveSubscription(null, false);
    setOpenSucess(true);

    // GA Event on VIP Successful Purchase
    gtag &&
      gtag("event", "rcl_vip_membership_purchase_success", {
        screen_name: "rcl_membership_razorpay_success",
      });
  };

  const handlePayment = async () => {
    const data = {
      amount: {
        receivable_amount: membershipPlan?.subscription_amount,
      },
      customer_name: userProfile?.profile?.fullname,
      customer_email: userProfile?.profile?.email,
      customer_phonenumber: userProfile?.profile?.phonenumber,
      updateData: {
        subscription: Number(membershipPlan?.id),
        uuid: userProfile?.profile?.user_uuid,
      },
      notes: {
        subscription: Number(membershipPlan?.id),
        uuid: userProfile?.profile?.user_uuid,
        link_type: "website",
      },
    };

    try {
      let paymentRes = await razorpayPayment(data, "membership");
      if (paymentRes?.status) {
        handleOpenSuccess();

        const endTime = new Date().getTime();
        razorpayGTM(endTime, true);

        setTimeout(() => {
          let url = window.location.href;
          window.location.href =
            url.slice(0, url.lastIndexOf("/")) + "/subscription";
        }, [5000]);
      } else if (paymentRes?.reason === "razorpay closed") {
        setMembershipClicked(false);
        const endTime = new Date().getTime();
        razorpayGTM(endTime, false);
        setPaymentFailed(true);
      } else {
        setMembershipClicked(false);
        setPaymentFailed(true);
        // window.alert("Payment Failed");
      }
    } catch (err) {
      setMembershipClicked(false);
      setPaymentFailed(true);
      // window.alert("Payment Failed");
    }
  };

  const getVipData = async (slug) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const config = {
      headers: {
        Authorization: `Token ${user?.token}`,
      },
    };
    const response = await fetch(
      `${PrefixApiBeta}core/bookings/customer/vip_stats?uuid=${slug}`,
      config
    );
    const data = await response.json();
    setVipData(data);
    setLoader(false);
  };

  useEffect(() => {
    setLoader(true);
    getSubscriptionPlan();
    getRemainingTime();

    if (userProfile?.profile?.user_uuid) {
      getVipData(userProfile?.profile?.user_uuid);
    } else if (router?.query?.uuid) {
      getVipData(router?.query?.uuid);
    }

    viewGtm();
  }, [
    loggedIn,
    userProfile?.profile?.user_uuid,
    router.isReady,
    router?.query?.uuid,
  ]);

  useEffect(() => {
    if (loggedIn && membershipClicked) {
      if (onBuyMembership) {
        onBuyMembership(selectedSubscriptionPlan);
        setOpen(false);
      } else {
        if (userProfile?.profile && membershipPlan) {
          razorpayStartTime.current = new Date().getTime();
          handlePayment();
          setMembershipClicked(false);
        }
      }
    }
  }, [loggedIn, membershipClicked, userProfile, membershipPlan]);

  const handleBack = () => {
    const endTime = new Date().getTime();
    backGTM(endTime);

    if (deviceType === "mobile" && router.query.from === "profileDrawer") {
      window.showProfileDrawer = true;
    }
    router.push("/");
  };
  const handleBuyMembership = async () => {
    gtag &&
      gtag("event", "cart_vip_buy", {
        page_title: "VIP Membership",
      });

    const endTime = new Date().getTime();
    buyMembershipGTM(endTime);

    if (onBuyMembership) {
      onBuyMembership(membershipPlan);
      setOpen(false);
    } else {
      setMembershipClicked(true);
      if (!loggedIn) {
        dispatch(setloginSliderstate(true));
      }
    }
  };

  const getRemainingTime = () => {
    if (userProfile?.profile?.subscription?.length > 0) {
      const activeDate = new Date(
        userProfile?.profile?.subscription[0].active_till
      );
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
      if (difference > 0) return `Membership expiring in ${difference} days`;
    } else if (router?.query?.uuid && !loggedIn) {
      return "Membership expiring soon!";
    } else return "Membership expired!";
  };

  const getName = () => {
    let names = "";
    if (vipData?.booked_family_members?.length > 0) {
      names =
        vipData?.booked_family_members?.slice(0, 3)?.slice(0, -1).join(", ") +
        (vipData?.booked_family_members?.length > 1 &&
        vipData?.booked_family_members?.length < 3
          ? " & "
          : ", ") +
        vipData?.booked_family_members[
          vipData?.booked_family_members?.length - 1
        ];
    }

    let remove_last_name = names
      .split(",")
      .map((name) => name.trim().split(" ")[0]) // Remove leading/trailing whitespace
      .filter((name) => name !== "") // Remove empty values
      .join(", ");

    return remove_last_name;
  };

  return (
    <>
      {!onBuyMembership && (
        <Head>
          <script
            src="https://checkout.razorpay.com/v1/checkout.js"
            async
          ></script>
        </Head>
      )}

      <div className={`${styles.redPlus__container} ${styles.vip__container}`}>
        <div className={styles.redPlus__nav}>
          <NavArrow onClick={handleBack} className={styles.redPlus__navArr} />
          <p>Renew membership</p>
        </div>

        <div className={styles.membership_expiry}>
          <p>{getRemainingTime()}</p>
        </div>

        <div className={styles.redPlus__body}>
          <div className={styles.redPlus__heading}>
            <VIPCrown className={styles.redPlus__crownIcon} />
            <div className={styles.redPlus__vipLogo}>
              <Image src={VIP_IMG} alt="vip logo" width={131} height={60} />
            </div>
          </div>

          <div className={styles.redPlus__notVip}>
            <p className={styles.redPlus__notVip_subheading}>MEMBERSHIP</p>

            <div className={styles.redPlus__plan}>
              <div className={styles.price_container}>
                <h3>
                  ₹{Math.floor(vipData?.total_subscription_discount?.value)}{" "}
                  <Image src={Star} alt="start" width={40} height={30} />
                </h3>
                <p>Total Amount Saved through VIP membership</p>
              </div>
              <div className={styles.price_container2}>
                <p>
                  You availed the VIP membership benefits{" "}
                  <span>{vipData?.total_booking?.value}</span> time
                  {vipData?.total_booking?.value > 1 && "s"} along with
                </p>
                <h3>
                  {getName()}
                  {vipData?.booked_family_members?.length > 2 && " & more"}
                </h3>
              </div>

              <div
                className={styles.redPlus__plan_buyBtn}
                onClick={handleBuyMembership}
              >
                Renew Membership at ₹99
              </div>

              <p>LIMITED PERIOD OFFER</p>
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
              <div>
                <OfferImage />
                <h4>10% Off With Every Booking</h4>
                <p>Enjoy 10% discount on your health test booking</p>
              </div>

              <div>
                <Premium />
                <h4>Free Premium Slots</h4>
                <p>
                  No collection charges for your bookings except express slots
                </p>
              </div>

              <div>
                <Cashback />
                <h4>100% cashback in wallet</h4>
                <p>
                  Get 100% RedCash cashback on your first booking and 5%
                  cashback from subsequent bookings
                </p>
              </div>
            </div>
            <div
              className={styles.redPlus__plan_buyBtn}
              style={{ maxWidth: "70%", margin: "40px auto auto auto" }}
              onClick={handleBuyMembership}
            >
              Renew Membership at ₹99
            </div>
            <p className={styles.limited_period}>LIMITED PERIOD OFFER</p>
            <div className={styles.vip__terms}>
              <Link href="/terms-of-use">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={paymentFailed}
        onClose={() => setPaymentFailed(false)}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
        sx={{
          "&.MuiModal-root": {
            zIndex: 2500,
          },
        }}
      >
        <Fade in={paymentFailed}>
          <Box className={styles1.centre}>
            <div className={styles1.cont}>
              <ALertSvg />
              <p>
                Oops! Your payment did&#39;t go through. Please try again to
                renew your VIP membership.
              </p>
              <button
                onClick={() => setPaymentFailed(false)}
                className={styles1.selectedAlertButton}
                style={{ width: "100%" }}
              >
                Okay!
              </button>
            </div>
          </Box>
        </Fade>
      </Modal>

      <Modal
        open={openSucess}
        onClose={() => {}}
        sx={{
          "& .MuiBackdrop-root": {
            backgroundColor: "white",
          },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#ffffff !important",
          opacity: "0.95",
        }}
      >
        <div className={styles.modalDiv}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7e083752-92bc-442c-85ee-641ac118a9fe.gif"
            alt="gif"
            width="330"
            height="300"
          />
          <div className={styles.sucessDiv}>
            <span className={styles.congratsSpan}>
              <CongLeft />
              Congratulations!
              <CongRight />
            </span>
            <span className={styles.bottomCongrats}>
              You are now a VIP member
            </span>
          </div>
        </div>
      </Modal>

      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </>
  );
};

export default VIPMembershipV5;
