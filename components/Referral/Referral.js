import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { BiCheck } from "react-icons/bi";
import {
    IoChevronBackSharp,
    IoChevronForwardSharp
} from "react-icons/io5";
import { MdContentCopy } from "react-icons/md";
import styles from "../../styles/referralPrograme/referralProgramme.module.css";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
import {
    getReferralCode,
    getReferralEarnedPoint
} from "../../src/slice/referralSlice";
import Loader from "../Loader/Loader";

function Referral() {
  const dispatch = useDispatch();
  const selectorCoupon = useSelector((state) => state.referralSlice);

  const userDetails = useSelector((state) => state?.loginPageSlice?.userDetails);

  const [show, setShow] = useState(false);

  const [loggedIn, setLoggedIn] = useState();

  //   let loggedIn = JSON.parse(localStorage.getItem("user"));

  const router = useRouter();

  const isEmpty = (obj) => {
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  };

  const couponFilter = () => {
    let value = {
      activeCount: 0,
      expiredCount: 0,
      usedCount: 0,
    };

    let active = 0;
    let expired = 0;
    let used = 0;



    if (selectorCoupon?.coupons?.results?.length) {
      selectorCoupon?.coupons?.results.map((cpn) => {
        cpn.coupons?.map((c) => {
          if (c?.status === "Active") {
            active = active + 1;

            value.activeCount = active;
          } else if (c?.status === "Used") {
            used = used + 1;
            value.usedCount = used;
          } else if (c?.status === "Expired") {
            expired = expired + 1;
            value.expiredCount = expired;
          }
        });
      });
      return value;
    }
    return (value = {
      ...value,
    });
  };

  const refGa = (action, interact) => {


    let couponData = couponFilter();

    if (couponData && ga) {
      gtag("event", "referral", {
        eventAction: `${getUserAgent(window.navigator.userAgent)} | ${action}`,
        eventLabel: `${couponData?.activeCount} | ${couponData?.usedCount} | ${couponData?.expiredCount
          } | ${selectorCoupon?.totalEarned[0]?.coins ?? 0} | ${selectorCoupon.totalEarned[0]?.consumption ?? 0
          }`,
        non_interaction: `${interact}`,
      });
    }
  };

  const refGaPos = (action, interact, position) => {
    let couponData = couponFilter();

    if (couponData) {
      gtag("event", "referral", {
        eventAction: `${getUserAgent(window.navigator.userAgent)} | ${action}`,
        eventLabel: `${couponData?.activeCount} | ${couponData?.usedCount} | ${couponData?.expiredCount
          } | ${selectorCoupon?.totalEarned[0]?.coins ?? 0} | ${selectorCoupon.totalEarned[0]?.consumption ?? 0
          } | ${position} `,
        non_interaction: `${interact}`,
      });
    }
  };

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  useEffect(() => {
    let id = ""
    if (userDetails?.user?.token) {
      setLoggedIn(true);
      id = setInterval(() => {
        if (window.ga) {
          refGa("Logged_in_Screen", "TRUE");
          clearInterval(id);
        }
      }, 2000);

      dispatch(getReferralCode());
      dispatch(getReferralEarnedPoint());
    } else {
      setLoggedIn(false);
    }

    return () => {
      id && clearInterval(id);
    };
  }, [userDetails]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user === null) {
      setLoggedIn(false);
      const id = setInterval(() => {
        if (window.ga) {
          gtag("event", "referral", {
            eventAction: `${getUserAgent(
              window.navigator.userAgent
            )} | Referral_login_screen`,
          });
          clearInterval(id);
        }
      }, 2000);
      return () => {
        clearInterval(id);
      };
    } else {
      setLoggedIn(true);
    }

    // dispatch(getReferralCode());
    // dispatch(getReferralEarnedPoint());
  }, []);

  const getExpirationDays = (str) => {
    let todayDate = new Date();
    let expirationDate = new Date(str);

    // let diffInTime = Math.round(
    //   (expirationDate - todayDate) / (1000 * 60 * 60 * 24)
    // );

    let diffInTime = expirationDate.getTime() - todayDate.getTime();

    if (diffInTime <= 0) {
      return "Expired";
    } else if (todayDate.getDate() === expirationDate.getDate()) {
      return "Expiring today.";
    } else {
      todayDate.setDate(todayDate.getDate() + 1);
      todayDate.setHours(0, 0, 0, 0);
      let expiringDays = Math.ceil((expirationDate.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24))
      return ` Expiring in ${expiringDays} ${expiringDays > 1 ? 'days' : 'day'}`;
    }
  };

  const instructions = [
    {
      id: 1,
      head: "What value will the person I refer get? ",
      sub: `<div>First-time users get <strong>flat 20% off</strong> on the test booked when they use your referral coupon</div>`,
    },
    {
      id: 2,
      head: "What is in it for me?",
      sub: "<div>For every coupon used, you will get <strong>100 referral points</strong> that you can redeem upto the full value of the booking amount.</div>",
    },
    {
      id: 3,
      head: "How many times can a coupon be used?",
      sub: "Each coupon is valid for a single use.",
    },
  ];

  return (
    <>
    {selectorCoupon.loading && <Loader />}
      {!selectorCoupon.loading && <div className={styles.referral__programme__container}>
        {typeof window!=='undefined' && (getUserAgent(window.navigator.userAgent) !== "Andriod App") && (
          <div className={styles.referral__programme__header}>
            <span
              onClick={() => {
                router.back();
                if (loggedIn) {
                  refGa("back", "FALSE");
                }
                window.showProfileDrawer = true;
              }}
            >
              <IoChevronBackSharp color={"#030303"} size={22} />
            </span>
            <p>Refer & Earn</p>
          </div>
        )}

        {selectorCoupon.totalEarned.length > 0 && (
          <div className={styles.points__earned__wrapper}>
            <div className={styles.points__earned__mono__div}>
              <Image
                height={42}
                width={40}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/42b10e0d-0fdb-426f-8975-582732286046.png"
                layout="intrinsic"
                alt=""
              />

              <div className={styles.points__earned__mono__div__details}>
                <h4>
                  {selectorCoupon.totalEarned.length > 0 &&
                    selectorCoupon.totalEarned[0]?.coins}
                </h4>
                <Link href="/referral-programme/milestone">
                  <a
                    onClick={() => {
                      if (
                        selectorCoupon.totalEarned.length > 0 &&
                        selectorCoupon.totalEarned[0]?.coins > 0
                      ) {
                        refGa("Points_clicked", "FALSE");
                      }
                    }}
                  >
                    Available Points
                    <IoChevronForwardSharp />
                  </a>
                </Link>
              </div>
            </div>
            <div className={styles.points__earned__mono__div}>
              <Image
                height={42}
                width={40}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/dbeaeba8-9de4-4160-9f10-dc103d9c1899.png"
                layout="intrinsic"
                alt=""
              />

              <div className={styles.points__earned__mono__div__details}>
                <h4>
                  {selectorCoupon.totalEarned.length > 0 &&
                    selectorCoupon.totalEarned[0]?.consumption}{" "}
                </h4>
                <Link href="/referral-programme/milestone">
                  <a
                    onClick={() => {
                      refGa("Referred_clicked", "FALSE");
                    }}
                  >
                    People referred
                    <IoChevronForwardSharp />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className={styles.referral__gif__wrapper}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c14b6a0a-b708-44b7-a4bf-6fc2407ffadf.gif"
            layout="fill"
            alt="banner"
            objectFit="cover"
            objectPosition="center"
          />
        </div>

        <div className={styles.referral__coupons__container}>
          <h4>Enjoy Free Coupons!</h4>

          <p>Unlock 5 new coupons with every booking.</p>

          {!isEmpty(selectorCoupon.coupons) && selectorCoupon.coupons.count > 0
            ? selectorCoupon.coupons.results.map((cpn, index) => (
                <div
                  key={index}
                  className={styles.referral__coupons__mono__booking__wrapper}
                >
                  <div className={styles.referral__coupon__card__head}>
                    <div
                      className={
                        styles.referral__coupon__card__head__mono__block
                      }
                    >
                      <span>ID:</span>
                      <p>{cpn.referral_booking}</p>
                    </div>

                    <div className={styles.referral__expiry__date}>
                      {getExpirationDays(cpn?.valid_till)}
                    </div>
                  </div>

                  <div className={styles.referral__coupons__scroll__div}>
                    {cpn?.coupons?.map((c, index) => (
                      <div
                        key={index}
                        className={styles.referral__coupon__card}
                        onClick={(e) => {

                          if (
                            c?.status === "Active" &&
                            e.target.localName !== "svg" &&
                            e.target.localName !== "img" &&
                            e.target.localName !== "span"
                          ) {
                            refGa("Active_tap", "FALSE");
                          } else if (c?.status === "Used") {
                            refGa("Used_tap", "FALSE");
                          } else if (c?.status === "Expired") {
                            refGa("Expired_tap", "FALSE");
                          }
                        }}
                      >
                        <div className={styles.card__side__dot__one}></div>
                        <div className={styles.card__side__dot__two}></div>

                        {c.status !== "Active" && (
                          <div className={styles.referral__used__overlay}>
                            <Image
                              src={
                                c.status === "Used"
                                  ? "https://staticcdn.redcliffelabs.com/media/gallary-file/None/3e43aa52-01d0-443f-bf48-6a635ca7445c.png"
                                  : "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a49f78dc-2a91-4392-a675-7f28ba5f6469.png"
                              }
                              width={160}
                              height={135}
                              layout="intrinsic"
                              alt=""
                            />
                          </div>
                        )}

                        <h3>Share the love</h3>

                        <div
                          className={styles.referral__coupon__share__details}
                        >
                          <div className={styles.referral__coupon__number}>
                            <p>{c?.name}</p>
                            <MdContentCopy
                              onClick={(e) => {
                                if (
                                  e.target.localName === "svg" &&
                                  c?.status === "Active" &&
                                  getUserAgent(window.navigator.userAgent) ===
                                    "Web"
                                ) {
                                  refGaPos("Copy", "False", index + 1);

                                  setShow(true);
                                  navigator.clipboard.writeText(`${c?.code}`);
                                  setTimeout(() => {
                                    setShow(false);
                                  }, 3000);
                                } else if (
                                  getUserAgent(window.navigator.userAgent) ===
                                  "Andriod App"
                                ) {
                                  window.MyJSClient.copyReferralCode(c?.code);
                                  refGaPos("Copy", "False", index + 1);
                                }
                              }}
                              color={"#fff"}
                              size={20}
                            />
                          </div>

                          <a
                            target="blank"
                            href={`https://api.whatsapp.com/send?text=Hey,😀 %0aI had a wonderful experience with Redcliffe labs and want to refer you with an exciting discount coupon that will give you a flat 20% off when you book a test with them- CODE:- *${c?.name}*`}
                            className={styles.referral__share__wa}
                          >
                            <Image
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0a7fca9a-d9b8-4e6a-bef0-cdab375663b7.png"
                              layout="intrinsic"
                              height={21}
                              width={21}
                              alt=""
                              onClick={() => {
                                if (
                                  c?.status === "Active" &&
                                  getUserAgent(window.navigator.userAgent) ===
                                    "Web"
                                ) {
                                  refGaPos("Share", "False", index + 1);
                                } else if (
                                  getUserAgent(
                                    window.userAgent === "Andriod App"
                                  )
                                ) {
                                  window.MyJSClient.whatsappReferralShare(
                                    `Hey,😀 %0aI had a wonderful experience with Redcliffe labs and want to refer you with an exciting discount coupon that will give you a flat 20% off when you book a test with them- CODE:- *${c?.name}*`
                                  );
                                  refGaPos("Share", "False", index + 1);
                                }
                              }}
                            />
                          </a>
                        </div>

                        <span
                          onClick={() => {
                            refGa("TnC", "FALSE");
                            router.push("/terms-of-use");
                          }}
                        >
                          *Tnc Apply
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            : null}
        </div>

        <div className={styles.referral__instructions}>
          {instructions?.map((data, index) => (
            <div key={index} className={styles.mono_instruction}>
              <div className={styles.instruction__image}>
                <Image
                  height={20}
                  width={13}
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/21cae900-d4c8-4d0d-b1d5-057f1722a72d.png"
                  layout="intrinsic"
                  alt=""
                />
              </div>

              <div className={styles.instruction__text}>
                <h4>{data?.head}</h4>
                <p
                  dangerouslySetInnerHTML={{
                    __html: `${data?.sub}`,
                  }}
                ></p>
              </div>
            </div>
          ))}
        </div>
        {!loggedIn && (
          <div className={styles.referral__login__button__wrapper}>
            <p>Please Log In To View Your Coupons</p>
            <button
              onClick={() => {
                dispatch(setloginSliderstate(true));
                gtag("event", "referral", {
                  eventAction: `${getUserAgent(
                    window.navigator.userAgent
                  )} | Login_click`,
                });
              }}
            >
              Log In
            </button>
          </div>
        )}

        {loggedIn && selectorCoupon.coupons.count === 0 && (
          <div className={styles.referral__login__button__wrapper}>
            <p>Complete a booking with us to get your coupons</p>
            <button
              onClick={() => {
                router.push("/search");
              }}
            >
              Explore Tests
            </button>
          </div>
        )}
      </div>}

      {show && (
        <div className={styles.clipboard__copy__toast}>
          <BiCheck size={20} color="#fff" /> Your Coupon Code Has Been Copied!
        </div>
      )}
    </>
  );
}

export default Referral;
