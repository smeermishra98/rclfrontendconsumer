import axios from "axios";
import Image from "next/legacy/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiCheck } from "react-icons/bi";
import { MdOutlineContentCopy } from "react-icons/md";
import { PrefixApi } from "../../src/slice/PrefixApi";
import styles1 from "../../styles/referralPrograme/referralProgramme.module.css";
import styles from "../../styles/referralPrograme/singleReferral.module.css";

const SingleReferral = ({ code }) => {
  const [show, setShow] = useState(false);
  const [coupon, setCoupon] = useState();

  let userAgent = "";

  useEffect(() => {
    if (code) {
      axios
        .get(`${PrefixApi}coupon/referral_coupon/?code=${code}`)
        .then((res) => {
          setCoupon(res.data);
        });
    }
  }, []);

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  const instructions = [
    {
      id: 1,
      head: "Select coupon",
      sub: "Select ‘Use My Coupon’ and your code will be copied. You will also be taken to the health packages page.",
    },
    {
      id: 2,
      head: "Find package",
      sub: "Select the package of your choice and add it to cart",
    },
    {
      id: 3,
      head: "Avail discount",
      sub: "Apply the coupon during checkout and get your discount.",
    },
  ];

  const getExpirationDays = (str) => {
    let todayDate = new Date();
    let expirationDate = new Date(str);

    let diffInTime = expirationDate.getTime() - todayDate.getTime();

    if (diffInTime < 0) {
      return "Expired";
    } else if (diffInTime > 0) {
      return ` Expiring in ${Math.floor(
        Math.abs(diffInTime / (1000 * 3600 * 24))
      )} days`;
    } else if (diffInTime === 0) {
      return "Expiring today.";
    }
  };

  return (
    <>
      <div className={styles.singleReferralContainer}>
        <div className={styles.singleReferralContainerBanner}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c9514fe2-538b-44a8-b8e0-5ac945c3efc4.gif"
            layout="fill"
            alt="banner"
            objectFit="cover"
            objectPosition="center"
          />
        </div>

        <h4>
          Here’s a Flat 20% off Coupon for you to take charge of your health
        </h4>
        <div className={styles.singleReferralContainerCard}>
          <div className={styles.singleReferralContainerCardCircleLeft}></div>
          <div className={styles.singleReferralContainerCardContent}>
            <h4>Health is wealth</h4>
            <div className={styles.referral__coupon__number}>
              <p>{code}</p>
              <MdOutlineContentCopy
                onClick={(e) => {
                  if (e.target.localName === "svg") {
                    ga("gtm2.send", {
                      hitType: "event",
                      eventCategory: `Referral`,
                      eventAction: `${getUserAgent(
                        window.navigator.userAgent
                      )} | Shared`,
                      eventLabel: `Copy`,
                      non_interaction: "FALSE",
                    });

                    setShow(true);

                    navigator.clipboard.writeText(`${code}`);
                    setTimeout(() => {
                      setShow(false);
                    }, 3000);
                  }
                }}
                style={{ color: "white", fontSize: 20, marginRight: 14 }}
              />
            </div>
            <p>{getExpirationDays(coupon?.message?.valid_till)} </p>
            <Link href="/terms-of-use">TnC apply</Link>
          </div>
          <div className={styles.singleReferralContainerCardCircleRight}></div>
        </div>

        <h4 className={styles.single_referral_instruction_head}>
          How to redeem coupon?
        </h4>
        <div className={styles1.referral__instructions}>
          {instructions?.map((data, index) => (
            <div key={index} className={styles1.mono_instruction}>
              <div className={styles1.instruction__image}>
                <Image
                  height={20}
                  width={13}
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/21cae900-d4c8-4d0d-b1d5-057f1722a72d.png"
                  layout="intrinsic"
                  alt=""
                />
              </div>

              <div className={styles1.instruction__text}>
                <h4>{data?.head}</h4>
                <p>{data?.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/search"
          style={{
            pointerEvents: coupon?.status === true ? "all" : "none",
          }}
        >
          <a
            style={{
              pointerEvents: coupon?.status === true ? "all" : "none",
            }}
            onClick={() => {
              if (coupon?.status === true) {
                ga("gtm2.send", {
                  hitType: "event",
                  eventCategory: `Referral`,
                  eventAction: `${getUserAgent(
                    window.navigator.userAgent
                  )} | Shared`,
                  eventLabel: `Use_my_coupon`,
                  non_interaction: "FALSE",
                });
              }
            }}
          >
            {coupon?.status === true ? "Use My Coupon" : "Coupon Already Used"}
          </a>
        </Link>

        <div className={styles.terms__policy__wrapper}>
          <Link href="/terms-of-use">TnC</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>

      {show && (
        <div className={styles.clipboard__copy__toast}>
          <BiCheck size={20} color="#fff" /> Your Coupon Code Has Been Copied!
        </div>
      )}
    </>
  );
};

export default SingleReferral;

export async function getServerSideProps(context) {
  return {
    props: {
      code: context?.query?.code ?? null,
    }, // will be passed to the page component as props
  };
}
