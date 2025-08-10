import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Image from "next/legacy/image";
import styles from "./redPlus.module.css";
import useRazorpay from "react-razorpay";
import { useDispatch, useSelector } from "react-redux";
import { setVIP_Status, getVIP_Status } from "../../../src/slice/userSlice";
import {
  getUserProfile,
  setloginSliderstate,
} from "../../../src/slice/LoginPageSlice";
import { useCart } from "../../../src/providers/cart";
import { PrefixApi, razorKeyNumber } from "../../../src/slice/PrefixApi";
import { RED_MEMBERSHIP } from "../../../shared/variables";
import Modal from "@mui/material/Modal";
import Axios from "axios";
import { getFormattedDate } from "../../../shared/utils";

// imported SVGs
import NavArrow from "../../../assets/svg/navArr.svg";
import VIPCrown from "../../../assets/svg/vipCrown.svg";
import ShareIcon from "../../../assets/svg/newShare.svg";
import StarIcon from "../../../assets/svg/star.svg";
import SSCopeIcon from "../../../assets/svg/ssCope.svg";
import PercentageIcon from "../../../assets/svg/percentage.svg";
import DiamondIcon from "../../../assets/svg/diamondIcon.svg";
import WalletIcon from "../../../assets/svg/walletIcon.svg";
import ChartIcon from "../../../assets/svg/chart.svg";
import CallIcon from "../../../assets/svg/call.svg";
import InfoIcon from "../../../assets/svg/infoIconGrp.svg";
import ArrowIcon from "../../../assets/svg/rightArr.svg";
import CongRight from "../../../assets/svg/rightCo.svg";
import CongLeft from "../../../assets/svg/leftCo.svg";

// reusable components
import WhyChooseUs from "./why-choose-us-vip/whyChooseUs";

const RedPlus = ({ setIsOpen, onBuyMembership }) => {
  const dispatch = useDispatch();
  const Razorpay = useRazorpay();
  const router = useRouter();
  const [membershipClicked, setMembershipClicked] = useState(false);

  const VIP_Status = useSelector(getVIP_Status);
  // const VIP_Status = true;
  // console.log(VIP_Status, "vipStatus");

  let vipImg =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64167489-a6a6-4775-91ce-9f10080f9fc6.png";

  // benefits data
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
    {
      id: 4,
      icon: WalletIcon,
      heading: "100% cashback in wallet",
      description: "Get 100% RedCash cashback on your first booking",
    },
    {
      id: 5,
      icon: ChartIcon,
      heading: "Personalised  Diet Charts",
      description:
        "Get tailor-made diet charts as per your reports to take charge of your health",
    },
    {
      id: 6,
      icon: CallIcon,
      heading: "24/7 Customer Support",
      description:
        "Get priority support and immediate resolution to any concerns or queries",
    },
  ];

  // states
  const [isOutOfView, setIsOutOfView] = useState(false);
  const [hisLength, setHisLength] = useState();
  const [selectedSubscriptionPlan, setSelectedSubscriptionPlan] =
    useState(null);
  const [subsId, setSubsId] = useState();

  const ref = useRef(null);
  const { subscriptionInCart, cartInfo, addRemoveSubscription } = useCart();

  // chekcking for device type
  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    window && window.screen.width > 480 && setIsMobile(false);
  }, []);

  // LOGIN STATUS
  const [login, setLogin] = useState(false);
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const userProfile = useSelector((state) => state.loginPageSlice.useProfile);
  const [openSucess, setOpenSucess] = useState(false);
  const [screenwidth, setScreenwidth] = useState("");
  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);

  useEffect(() => {
    if (userDetails?.user) {
      !userProfile?.profile?.phonenumber &&
        dispatch(getUserProfile({ token: userDetails.user.token }));
      setLogin(true);
    } else setLogin(false);
  }, [userDetails]);

  const handleClose = () => setOpenSucess(false);

  // handling VIP buy button visibility animation on scroll
  useEffect(() => {
    if (!VIP_Status) {
      const handleScroll = () => {
        const top = ref.current?.getBoundingClientRect().top;
        setIsOutOfView(window.screen.width < 480 ? top < -41 : top < 74);
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }
    const endTime = new Date().getTime();
    handleBannerClickGtm(endTime);
  }, []);

  const closeSlider = () => {
    setIsOpen(false);
  };

  // handling back
  useEffect(() => {
    setHisLength(window.history.length);
  }, []);

  const handleBack = () => {
    const endTime = new Date().getTime();
    handleBackGtm(endTime);
    if (hisLength > 1) {
      router.back();
    } else {
      router.push("/");
    }
    if (screenwidth < 480 && router.query.from === "profileDrawer") {
      window.showProfileDrawer = true;
    }
  };

  // handle Tnc click
  const handleTnc = () => {
    const endTime = new Date().getTime();
    handleTncGtm(endTime);
    // router.push("/terms-of-use");
    window.open("/terms-of-use");
  };

  const handleOpenSuccess = () => {
    dispatch(setVIP_Status(true));
    addRemoveSubscription(null, false);
    setOpenSucess(true);

    // GA Event on VIP Successful Purchase
    gtag("event", "rcl_vip_membership_purchase_success", {
      screen_name: "rcl_membership_razorpay_success",
    });
  };

  // handle buy btn click
  const handleBuyPlanBtn = async () => {
    setMembershipClicked(true);
    if (!login) {
      dispatch(setloginSliderstate(true));
    }
    const endTime = new Date().getTime();
    buyMembershipGtm(endTime);

    // GA Event on BUY VIP MEMBERSHIP click
    gtag("event", "vip_buy_button_vip_page", {
      cart_value: cartInfo?.items,
      button_click: true,
    });
  };

  const [membershipPlans, setMembershipPlans] = useState([]);
  const [selectPlan, setSelectPlan] = useState(0);

  const getSubscriptionPlan = async () => {
    const response = await fetch(`${PrefixApi}auth/subscriptions/`);
    const data = await response.json();

    let subscriptionPlans =
      data?.results?.sort(
        (a, b) => a.subscription_amount - b.subscription_amount
      ) ?? [];
    setMembershipPlans(subscriptionPlans);

    setSelectedSubscriptionPlan(
      subscriptionPlans?.length ? { ...subscriptionPlans[0] } : null
    );
    setSubsId(subscriptionPlans?.length ? subscriptionPlans[0].id : "");
    setSelectPlan(
      subscriptionPlans?.length ? subscriptionPlans[0].subscription_amount : ""
    );
  };

  useEffect(() => {
    getSubscriptionPlan();
  }, []);

  useEffect(() => {
    if (
      userProfile?.profile?.phonenumber &&
      membershipClicked &&
      !RED_MEMBERSHIP.intervalId
    ) {
      if (onBuyMembership) {
        onBuyMembership(selectedSubscriptionPlan);
        setIsOpen(false);
      } else {
        setrezorpayOpenTime(new Date().getTime());
        handlePayment();
      }
      // }
    }
  }, [userProfile, membershipClicked]);

  const orderPaymentPromise = (body) => {
    return new Promise((resolve, reject) => {
      Axios.post(`${PrefixApi}payment/order_payment/`, body)
        .then((res) => {
          // dispatch(getUserProfile({ token: userDetails.user.token }))
          return resolve(res.data);
        })
        .catch((err) => reject(err.message));
    });
  };

  const handlePayment = async () => {
    // getUserId()
    //     .then((res) => {
    const options = {
      key: razorKeyNumber,
      amount: selectPlan * 100,
      currency: "INR",
      name: "Redcliffe Labs",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/442637fd-61f4-445b-9cb1-2df9254fe064.png",
      description: "VIP Membership transaction",
      handler: function (response) {
        const body = {
          paymentid: response.razorpay_payment_id,
          subscription: Number(subsId),
          uuid: userProfile?.profile?.user_uuid,
        };
        orderPaymentPromise(body);

        setTimeout(() => {
          let url = window.location.href;
          window.location.href = url.slice(0, url.lastIndexOf("/"));
        }, [5000]);

        // let count = 0;
        // RED_MEMBERSHIP.intervalId = setInterval(
        //   () => {
        //     if (RED_MEMBERSHIP.dispatchGetProfileCount === 3 || count === 3) {
        //       RED_MEMBERSHIP.dispatchGetProfileCount = 0;
        //       clearInterval(RED_MEMBERSHIP.intervalId);
        //       RED_MEMBERSHIP.intervalId = "";
        //     } else {
        //       dispatch(getUserProfile({ token: userDetails?.user?.token }));
        //       count++;
        //     }
        //   },
        //   [2000],
        //   dispatch,
        //   getUserProfile
        // );

        handleOpenSuccess();
        const endTime = new Date().getTime();
        handleRazorpaymentGtm(endTime, true);
      },
      theme: {
        color: "#0a406b",
      },
      prefill: {
        name: userProfile?.profile?.fullname ?? "",
        email: userProfile?.profile?.email ?? "",
        contact: userProfile?.profile?.phonenumber,
      },
      notes: {
        subscription: Number(subsId),
        uuid: userProfile?.profile?.user_uuid,
        link_type: "website",
      },
      modal: {
        ondismiss: function () {
          setMembershipClicked(false);
          const endTime = new Date().getTime();
          handleRazorpaymentGtm(endTime, false);
        },
        backdropclose: true,
        // escape,
      },
    };
    const rzp1 = new Razorpay(options);
    rzp1.on("payment.failed", (response) => {
      alert(response.error.reason);
    });
    rzp1.open();
    // })
  };

  // ----------------- FOR GRM EVENTS --------------------------
  const [rezorpayOpenTime, setrezorpayOpenTime] = useState(0);

  const [startTime] = useState(new Date().getTime());

  const handleBannerClickGtm = () => {
    gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "banner_tap_cart" : "banner_tap_homepage",
      eventLabel: `${
        userDetails?.user?.username ? "Logged_in" : "Not_logged_in"
      } | ${cartInfo.items} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const handleBackGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "back_tap_cart" : "back_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const handleTncGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "Tnc_tap_cart" : "Tnc_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const handleBecomeVipGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "VIP_tap_cart" : "VIP_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice} | consumer_website`,
      non_interaction: "FALSE",
    });
  };

  const selectedPlanTap = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    gtag("event", "loyalty", {
      eventAction: onBuyMembership
        ? "selected_plan_tap_cart"
        : "selected_plan_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const buyMembershipGtm = (endTime) => {
    const calculateTimeSpentSec = Math.floor((endTime - startTime) / 1000);
    gtag("event", "loyalty", {
      eventAction: onBuyMembership ? "Buy_tap_cart" : "Buy_tap_homepage",
      eventLabel: `${calculateTimeSpentSec} | ${subsId} | ${cartInfo.offerPrice}`,
      non_interaction: "FALSE",
    });
  };

  const handleRazorpaymentGtm = (endTime, paymentSucess) => {
    const calculateTimeSpentSec = Math.floor(
      (endTime - rezorpayOpenTime) / 1000
    );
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

  // ----------------- END OF GRM EVENTS --------------------------

  return (
    <>
      <div className={styles.redPlus__container}>
        <div className={styles.redPlus__nav}>
          <NavArrow onClick={handleBack} className={styles.redPlus__navArr} />
        </div>
        <div className={styles.redPlus__body}>
          <div className={styles.redPlus__heading}>
            <VIPCrown className={styles.redPlus__crownIcon} />
            <div className={styles.redPlus__vipLogo}>
              <Image
                src={vipImg}
                alt="vip logo"
                width={131}
                height={60}
                layout="responsive"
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
              {membershipPlans.map((plan, index) => {
                if (index === 0)
                  return (
                    <div className={styles.redPlus__plan}>
                      <span className={styles.redPlus__plan_head}>
                        SPECIAL OFFER FOR YOU
                      </span>
                      <div className={styles.redPlus__plan__price}>
                        <span className={styles.redPlus__plan__offerPrice}>
                          &#8377;{plan?.subscription_amount}
                        </span>
                        <div className={styles.redPlus__plan__duration}>
                          <span className={styles.redPlus__plan__mainPrice}>
                            &#8377;{plan?.actual_amount}/-
                          </span>
                          <span className={styles.redPlus__plan__durationText}>
                            for {Math.floor(plan.timeperiod_days / 30)} months
                          </span>
                        </div>
                      </div>
                      <div
                        ref={ref}
                        className={styles.redPlus__plan_buyBtn}
                        onClick={handleBuyPlanBtn}
                      >
                        Buy VIP Membership
                      </div>
                    </div>
                  );
                else return null;
              })}
            </div>
          )}

          <div className={styles.redPlus__benefits}>
            <div className={styles.redPlus__benefits__head}>
              <StarIcon />
              <span className={styles.redPlus__benefits__heading}>
                {VIP_Status ? "YOUR BENEFITS" : "UNLOCK BENEFITS"}
              </span>
              <StarIcon />
            </div>
            <div className={styles.redPlus__benefits_items}>
              {benefitsData.length &&
                benefitsData?.map((item, index) => {
                  return (
                    <div className={styles.redPlus__benefits_item} key={index}>
                      <item.icon
                        className={styles.redPlus__benefits__itemIcon}
                      />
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
            </div>
          </div>
          {!VIP_Status && (
            <div className={styles.redPlus__wcu__container}>
              <WhyChooseUs />
            </div>
          )}
          <div className={styles.redPlus__TC} onClick={handleTnc}>
            <div className={styles.redPlus__TC__left}>
              <InfoIcon />
              <span className={styles.redPlus__TC__text}>
                Terms & Conditions
              </span>
            </div>
            <ArrowIcon />
          </div>
        </div>
        {!VIP_Status &&
          membershipPlans.map((plan, index) => {
            if (index === 0)
              return (
                <div
                  className={`${styles.redPlus__plan} ${styles.redPlus__plan__bottom}`}
                >
                  <span className={styles.redPlus__plan_head}>
                    SPECIAL OFFER FOR YOU
                  </span>
                  <div className={styles.redPlus__plan__price}>
                    <span className={styles.redPlus__plan__offerPrice}>
                      &#8377;{plan?.subscription_amount}
                    </span>
                    <div className={styles.redPlus__plan__duration}>
                      <span className={styles.redPlus__plan__mainPrice}>
                        &#8377;{plan?.actual_amount}/-
                      </span>
                      <span className={styles.redPlus__plan__durationText}>
                        for {Math.floor(plan.timeperiod_days / 30)} months
                      </span>
                    </div>
                  </div>
                </div>
              );
            else return null;
          })}

        {!VIP_Status && isOutOfView && (
          <div
            className={`${styles.redPlus__plan_buyBtnSticky__container} ${
              isOutOfView ? styles.bounceInUp : ""
            }`}
          >
            <div
              className={`${styles.redPlus__plan_buyBtn} ${styles.redPlus__plan_buyBtnSticky}`}
              onClick={handleBuyPlanBtn}
            >
              Buy VIP Membership
            </div>
          </div>
        )}
      </div>

      <Modal
        open={openSucess}
        onClose={handleClose}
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

export default RedPlus;
