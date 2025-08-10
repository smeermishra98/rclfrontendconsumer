import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks";

import Head from "next/head";
import Image from "next/image";
import Modal from "@mui/material/Modal";
import ShimmerCard from "../../shimmerCard/shimmerCard";

import { setVIP_Status, getVIP_Status } from "../../../src/slice/userSlice";
import {
  selectUserProfile,
  setloginSliderstate,
} from "../../../src/slice/LoginPageSlice";

import { PrefixApi } from "../../../src/slice/PrefixApi";
import { getFormattedDate } from "../../../shared/utils";

import styles from "./VIPMembershipV5.module.css";

// imported SVGs
import NavArrow from "../../../assets/svg/navArr.svg";
import VIPCrown from "../../../assets/svg/vipCrown.svg";
import ShareIcon from "../../../assets/svg/newShare.svg";
import StarIcon from "../../../assets/svg/star.svg";
// import SSCopeIcon from "../../../assets/svg/ssCope.svg";
import PercentageIcon from "../../../assets/svg/percentage.svg";
import DiamondIcon from "../../../assets/svg/diamondIcon.svg";
import WalletIcon from "../../../assets/svg/walletIcon.svg";
// import ChartIcon from "../../../assets/svg/chart.svg";
// import CallIcon from "../../../assets/svg/call.svg";
// import InfoIcon from "../../../assets/svg/infoIconGrp.svg";
// import ArrowIcon from "../../../assets/svg/rightArr.svg";
import CongRight from "../../../assets/svg/rightCo.svg";
import CongLeft from "../../../assets/svg/leftCo.svg";
import { RxCross2 } from "react-icons/rx";
import Link from "next/link";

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

const VIP_IMG = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";

const VIPMembershipV5 = ({ setOpen, onBuyMembership }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const VIP_Status = useSelector(getVIP_Status);
  const userProfile = useSelector(selectUserProfile)

  const { subscriptionInCart, cartInfo, addRemoveSubscription, razorpayPayment } = useCart();
  const loggedIn = useLoggedIn();
  const deviceType = useDeviceType();

  const startTime = useRef(new Date().getTime());
  const razorpayStartTime = useRef(null);

  const [membershipPlan, setMembershipPlan] = useState(null);
  const [membershipClicked, setMembershipClicked] = useState(false);
  const [openSucess, setOpenSucess] = useState(false);

  //----------------------------GTM EVENT FUNCTIONS--------------------------------------
  const viewGtm = () => {
    !onBuyMembership && window.gtag && gtag("event", "loyalty", {
      eventAction: "banner_tap_homepage",
      eventLabel: `${loggedIn ? "Logged_in" : "Not_logged_in"
        } | ${cartInfo.items} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const backGTM = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime.current) / 1000);
    gtag && gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "back_tap_cart" : "back_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const tncGTM = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime.current) / 1000);
    gtag && gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "Tnc_tap_cart" : "Tnc_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const buyMembershipGTM = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime.current) / 1000);
    gtag && gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "Buy_tap_cart" : "Buy_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${membershipPlan?.id} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const razorpayGTM = (endTime, paymentSucess) => {
    const calculateTimeSpentSec = Math.floor((endTime - razorpayStartTime.current) / 1000);
    gtag && gtag("event", "loyalty", {
      eventAction: onBuyMembership
        ? "exit_payment_cart"
        : "exit_payment_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${paymentSucess ? "payment completed" : "payment not_completed"
        }`,
      non_interaction: "FALSE",
    });
  };
  //-------------------------END GTM EVENT FUNCTIONS-------------------------------------

  const getSubscriptionPlan = async () => {
    try {
      const response = await fetch(`${PrefixApi}auth/subscriptions/`);
      const data = await response.json();

      let subscriptionPlans = data?.results?.sort((a, b) => a.subscription_amount - b.subscription_amount);
      setMembershipPlan(subscriptionPlans?.length && subscriptionPlans[0]);
    } catch {
      window.alert('Network Error');
    }
  };

  const handleOpenSuccess = () => {
    dispatch(setVIP_Status(true));
    addRemoveSubscription(null, false);
    setOpenSucess(true);

    // GA Event on VIP Successful Purchase
    gtag && gtag("event", "rcl_vip_membership_purchase_success", {
      screen_name: "rcl_membership_razorpay_success",
    });
  };

  const handlePayment = async () => {
    const data = {
      amount: {
        receivable_amount: membershipPlan?.subscription_amount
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
    }

    try {
      let paymentRes = await razorpayPayment(data, "membership")
      if (paymentRes?.status) {
        handleOpenSuccess();

        const endTime = new Date().getTime();
        razorpayGTM(endTime, true);

        setTimeout(() => {
          let url = window.location.href;
          window.location.href = url.slice(0, url.lastIndexOf("/"));
        }, [5000]);
      } else if (paymentRes?.reason === 'razorpay closed') {
        setMembershipClicked(false);
        const endTime = new Date().getTime();
        razorpayGTM(endTime, false);
      } else {
        window.alert("Payment Failed")
      }
    } catch (err) {
      window.alert("Payment Failed")
    }
  };

  useEffect(() => {
    viewGtm();
    getSubscriptionPlan();
  }, []);

  useEffect(() => {
    if (loggedIn && membershipClicked) {
      if (onBuyMembership) {
        onBuyMembership(selectedSubscriptionPlan);
        setOpen(false);
      } else {
        if (userProfile?.profile?.subscription === null) {
          razorpayStartTime.current = new Date().getTime();
          handlePayment();
        }
      }
    }
  }, [loggedIn, membershipClicked, userProfile]);

  const handleCloseDrawer = () => {
    setOpen(false);
  };

  const handleBack = () => {
    const endTime = new Date().getTime();
    backGTM(endTime);

    if (deviceType === 'mobile' && router.query.from === "profileDrawer") {
      window.showProfileDrawer = true;
    }
    window.history.length > 1 ? router.back() : router.push("/");
  }

  const handleTnc = () => {
    const endTime = new Date().getTime();
    tncGTM(endTime);
    window.open("/terms-of-use");
  };

  const handleBuyMembership = async () => {
    gtag && gtag("event", "cart_vip_buy", {
      page_title: "VIP Membership",
    });
    
    const endTime = new Date().getTime();
    buyMembershipGTM(endTime);

    if (onBuyMembership) {
      onBuyMembership(membershipPlan)
      setOpen(false)
    } else {
      setMembershipClicked(true);
      if (!loggedIn) {
        dispatch(setloginSliderstate(true));
      }
    }
  };

  function handleGA() {
    gtag && gtag("event", "vip_share_btn", {
      page_title: "VIP Membership",
    });
  }

  return (
    <>
      {!onBuyMembership &&
        <Head>
          <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
        </Head>
      }

      <div className={`${styles.redPlus__container} ${styles.vip__container}`}>
        {onBuyMembership ? (
          <div className={styles.cart__membership__head}>
            <h6>VIP Membership</h6>
            <RxCross2 onClick={handleCloseDrawer} />
          </div>
        ) : (
          <div className={styles.redPlus__nav}>
            <NavArrow onClick={handleBack} className={styles.redPlus__navArr} />
          </div>
        )}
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
          {userProfile?.profile?.subscription?.length &&
            !subscriptionInCart.subscription &&
            VIP_Status ? (
            <div className={styles.redPlus__vip}>
              <p className={styles.redPlus__vipSubheading}>
                YOU ARE A VIP MEMBER
              </p>
              <p className={styles.redPlus__vipDate}>
                Till{" "}
                {getFormattedDate(
                  new Date(userProfile?.profile?.subscription[0]?.active_till)
                )}
              </p>
              {/* <p className={styles.redPlus__vipPrice}>
                <strong>&#8377;450</strong> saved till now
              </p> */}
              <a
                href={`https://api.whatsapp.com/send?text=I am a VIP member with Redcliffe labs and get additional discounts and many other perks with every booking. 🥇 %0a%0aExperience the ultimate benefits of being a VIP member. %0a%0aJoin now! %0ahttps://redcliffelabs.com/subscription`}
                data-action="share/whatsapp/share"
                target="_blank"
                rel="noreferrer"
                className={styles.redPlus__vipShare__wrapper}
                onClick={handleGA}
              >
                <div className={styles.redPlus__vipShare}>
                  <p className={styles.redPlus__vipShareText}>
                    Tell your friends and family
                  </p>
                  <ShareIcon />
                </div>
              </a>
            </div>
          ) : (
            <div className={styles.redPlus__notVip}>
              <p className={styles.redPlus__notVip_subheading}>MEMBERSHIP</p>
              <p className={styles.redPlus__notVip_desc}>
                Exclusive membership for healthy India
              </p>
              {membershipPlan ? (
                <div className={styles.redPlus__plan}>
                  <span className={styles.redPlus__plan_head}>
                    SPECIAL OFFER FOR YOU
                  </span>
                  <div className={styles.redPlus__plan__price}>
                    <span className={styles.redPlus__plan__offerPrice}>
                      &#8377;{membershipPlan?.subscription_amount}
                    </span>
                    <div className={styles.redPlus__plan__duration}>
                      <span className={styles.redPlus__plan__mainPrice}>
                        &#8377;{membershipPlan?.actual_amount}/-
                      </span>
                      <span className={styles.redPlus__plan__durationText}>
                        for {Math.floor(membershipPlan.timeperiod_days / 30)} months
                      </span>
                    </div>
                  </div>
                  <div
                    className={styles.redPlus__plan_buyBtn}
                    onClick={handleBuyMembership}
                  >
                    Buy VIP Membership
                  </div>
                </div>
              ) : (
                <ShimmerCard
                  forceShimmer={true}
                  cardHeight={'130px'}
                  cardWidth={'calc(100% - 2rem)'}
                  cardBorderRadius={'15px'}
                />
              )}
            </div>
          )}

          <div className={styles.redPlus__benefits}>
            <div className={styles.redPlus__benefits__head}>
              <StarIcon />
              <span className={styles.redPlus__benefits__heading}>
                {VIP_Status ? "YOUR BENEFITS" : onBuyMembership ? "EXCLUSIVE BENEFITS" : "UNLOCK BENEFITS"}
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
            <div className={styles.vip__terms}>
              <Link href="/terms-of-use">Terms & Conditions</Link>
            </div>
          </div>

          {/* <div className={styles.redPlus__TC} onClick={handleTnc}>
            <div className={styles.redPlus__TC__left}>
              <InfoIcon />
              <span className={styles.redPlus__TC__text}>
                Terms & Conditions
              </span>
            </div>
            <ArrowIcon />
          </div> */}
        </div>
      </div>

      <Modal
        open={openSucess}
        onClose={() => { }}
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
    </>
  );
};

export default VIPMembershipV5;