import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { CircularProgress, SwipeableDrawer } from "@mui/material";
import Image from "next/legacy/image";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CouponGiftIcon from "../../../assets/svg/coupon-gift-icon.svg";
import {
    getDrawerAnchor,
    getDrawerBorderRadius,
    getDrawerHeight,
    isMobile,
    ripple
} from "../../../shared/utils";
import { RED_CART_ERROR_MESSAGES } from "../../../shared/variables";
import { useCart } from "../../../src/providers/cart";
import { getVIP_Status } from "../../../src/slice/userSlice";
import ShimmerCard from "../../shimmerCard/shimmerCard";
import styles from "./Offers.module.css";

const CouponCard = ({ setOpen, coupon, setAlertMessage }) => {
  const { applyCoupon, offer, cartInfo, couponToApply, setCouponToApply } =
    useCart();
  const VIP_Status = useSelector(getVIP_Status);

  useEffect(() => {
    // if (cartInfo.coupon.error)
    //   setAlertMessage(cartInfo.coupon.error)
    // else
    if (
      offer.type === "coupon" &&
      cartInfo.coupon.applied &&
      !cartInfo.coupon.error
    )
      setOpen(false);
  }, [cartInfo.coupon]);

  const getOfferMsg = () => {
    let offerMsg = "Get ";

    // --------IF COUPON IS OF TYPE REDCASH----------
    if (coupon.is_red_cash) {
      // ----------Additional Discount------------------
      if (
        coupon.additional_discount_type &&
        (coupon.additional_discount ?? 0) > 0
      ) {
        if (coupon.additional_discount_type === "percentage")
          offerMsg +=
            "<em>" + coupon.additional_discount + "%</em> Off" + " + ";
        else if (coupon.additional_discount_type === "amount")
          offerMsg +=
            "<em>" +
            "₹" +
            coupon.additional_discount +
            "</em>" +
            " Off" +
            " + ";
      }

      // ----------RedCash Cashback------------------
      if (coupon.discount_type === "percentage")
        offerMsg += "<em>" + coupon.discount + "%</em> Redcash";
      else if (coupon.discount_type === "amount")
        offerMsg += "<em>" + "₹" + coupon.discount + "</em> Redcash";
    } else {
      if (coupon.discount_type === "percentage")
        offerMsg += "<em>" + coupon.discount + "%</em> Off";
      else if (coupon.discount_type === "amount")
        offerMsg += "<em>" + "₹" + coupon.discount + "</em> Off";
    }
    return offerMsg;
  };

  const couponApplyHandler = (e) => {
    ripple(e, 250);
    setCouponToApply(coupon);
    applyCoupon(coupon);

    gtag("event", "cart_coupon_select", {
      screen_name: "cart",
      coupon_id: coupon?.id,
    });
  };

  const disableCoupon = () => {
    if (
      (coupon.minimum_price ?? 0) >
      cartInfo.totalPrice - (VIP_Status ? cartInfo.vipPhleboCostDiscount : 0)
    )
      return true;
    return false;
  };

  return (
    <div className={styles.offers__coupon__card__cont}>
      <div className={styles.offers__coupon__card__top}>
        <div className={styles.offers__coupon__card__top__left}>
          <CouponGiftIcon className={styles.offers__coupon__card__icon} />
          <span className={styles.offers__coupon__card__code}>
            {coupon.code}
          </span>
        </div>
        <button
          type="button"
          className={styles.offers__coupon__card__button}
          onClick={couponApplyHandler}
          style={{
            pointerEvents: disableCoupon() ? "none" : "all",
            color: disableCoupon() ? "rgba(0, 0, 0, 0.2)" : "#659AC9",
          }}
          disabled={couponToApply}
        >
          {couponToApply?.id === coupon.id ? (
            <CircularProgress
              style={{ color: "gray" }}
              size={15}
              thickness={5}
            />
          ) : (
            "Apply"
          )}
        </button>
      </div>

      {disableCoupon() ? (
        <div className={styles.offers__coupon__card__minimum__value}>
          Minimum Cart Value
          <span>₹{coupon?.minimum_price}</span>
        </div>
      ) : null}

      {getOfferMsg() && (
        <span
          className={styles.offers__coupon__card__off_and_redcash}
          style={{
            color: disableCoupon() ? "black" : "#31CCB0",
            fontSize: disableCoupon() ? "12px" : "15px",
          }}
          dangerouslySetInnerHTML={{
            __html: getOfferMsg(),
          }}
        ></span>
      )}

      {coupon.tnc && (
        <ul className={styles.offers__coupon__card__tnC__cont}>
          {coupon.tnc.split("\r\n").map((term, index) => {
            return (
              <li
                key={coupon.code + "-TnC-" + index}
                className={styles.offers__coupon__card__tnC}
              >
                {term}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const CouponDrawer = ({ open, setOpen }) => {
  const { fetchCoupons, couponsData, setErrorMessage, loading } = useCart();

  const [searchText, setSearchText] = useState("");
  const [noCouponErrorMessage, setNoCouponErrorMessage] = useState(
    "No Coupons Available"
  );
  // const [alertMessage, setAlertMessage] = useState("");

  useEffect(() => {
    setErrorMessage("");
  }, []);

  useEffect(() => {
    if (!couponsData?.length) {
      if (searchText)
        setNoCouponErrorMessage(RED_CART_ERROR_MESSAGES.coupon_invalid);
      else setNoCouponErrorMessage("No Coupons Available");
    }
  }, [couponsData]);

  useEffect(() => {
    !searchText && fetchCoupons();
  }, [searchText]);

  const searchCouponHandler = (e) => {
    let couponRegex = /^[A-Z0-9]+$/i;
    if (searchText.match(couponRegex)) {
      ripple(e, 250);
      fetchCoupons(searchText);
    }

    // gtag event

    gtag("event", "cart_coupon_search", {
      screen_name: "cart",
    });
  };

  return (
    <>
      <div className={styles.offers__coupon__drawer__Cont}>
        <div className={styles.offers__coupon__drawer__sticky}>
          {isMobile() && <hr className={styles.offers__coupon__drawer__hr} />}
          <div className={styles.offers__coupon__drawer__top}>
            <ChevronLeftIcon
              className={styles.offers__coupon__drawer__back_icon}
              onClick={() => setOpen(false)}
            />
            <span className={styles.offers__coupon__drawer__top__head}>
              Apply Coupons
            </span>
          </div>
          <form
            className={styles.offers__coupon__drawer__input__cont}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              className={styles.offers__coupon__drawer__input}
              type="text"
              placeholder="Enter Coupon Code"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              className={styles.offers__coupon__drawer__input__button}
              type="submit"
              onClick={searchCouponHandler}
              disabled={loading}
            >
              Search
            </button>
          </form>
          {couponsData.length ? (
            <div className={styles.offers__coupon__drawer__select__text}>
              Select coupons from the list
            </div>
          ) : null}
        </div>
        {loading ? (
          <div
            className={`${styles.offers__coupon__cards__cont} ${styles.offers__coupon__cards__shimmer__cont}`}
          >
            {Array.apply(null, Array(3)).map((val, index) => (
              <ShimmerCard
                key={index}
                cardBorderRadius={"5px"}
                cardHeight={isMobile() ? "120px" : "150px"}
                cardWidth={isMobile() ? "100%" : "400px"}
                forceShimmer={true}
              />
            ))}
          </div>
        ) : couponsData.length ? (
          <div className={styles.offers__coupon__cards__cont}>
            {couponsData.map((coupon) => (
              <CouponCard
                key={coupon.code}
                setOpen={setOpen}
                coupon={coupon}
                // setAlertMessage={setAlertMessage}
              />
            ))}
          </div>
        ) : (
          <span className={styles.offers__coupon__not__found}>
            {noCouponErrorMessage}
          </span> //searchText ? "Coupon Not Found" :
        )}
      </div>
      {/* <AlertSnackbar message={alertMessage} setMessage={setAlertMessage} elemId={"coupon"}/> */}
    </>
  );
};

const Coupon = () => {
  const { offer, cartInfo, applyCoupon } = useCart();
  const [openCouponDrawer, setOpenCouponDrawer] = useState(false);

  const disableCoupon = () => {
    if (offer.type !== null && offer.type !== "coupon") return true;
    return false;
  };

  const couponDivClickHandler = (e) => {
    if (offer.type !== "coupon") {
      ripple(e, 250);
      setOpenCouponDrawer(true);
    }
  };

  const getCouponMessage = () => {
    if (cartInfo.coupon.amount && cartInfo.coupon.redcash)
      return `you get <em>₹${cartInfo.coupon.amount}</em> off + <em>₹${cartInfo.coupon.redcash}</em> redcash on this booking`;
    if (cartInfo.coupon.amount)
      return `you saved <em>₹${cartInfo.coupon.amount}</em> on this booking`;
    if (cartInfo.coupon.redcash)
      return `you get <em>₹${cartInfo.coupon.redcash}</em> redcash on this booking`;
  };

  return (
    <>
      <div
        className={`${styles.offers__coupon__section} ${
          disableCoupon() ? styles.offers__disable__offer : ""
        }`}
        style={{
          cursor: isMobile()
            ? "none"
            : offer.type === "coupon"
            ? "default"
            : "pointer",
        }}
        onClick={(e) => couponDivClickHandler(e)}
      >
        <div className={styles.offers__coupon__left__section}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/af990455-e982-4f05-9406-5bf5b1d9acc4.png"
            width={isMobile() ? 16 : 21}
            height={isMobile() ? 16 : 21}
            layout="intrinsic"
          />

          <div className={styles.coupon__section__head}>
            <p>
              {offer.type === "coupon"
                ? "Applied " + offer.coupon.code
                : "Select Coupon Code"}
            </p>
            {offer.type === "coupon" && (
              <p
                className={styles.coupon__section__savings}
                dangerouslySetInnerHTML={{
                  __html: getCouponMessage(),
                }}
              ></p>
            )}
          </div>
        </div>

        {offer.type === "coupon" ? (
          <p
            onClick={(e) => {
              ripple(e, 250);
              setTimeout(() => {
                applyCoupon(null);
              }, 250);
            }}
            style={{ color: " #E5184E" }}
          >
            Remove
          </p>
        ) : (
          <p>Select</p>
        )}
      </div>

      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={openCouponDrawer}
        onClose={() => setOpenCouponDrawer(false)}
        onOpen={() => setOpenCouponDrawer(true)}
        sx={{
          "& .MuiDrawer-paper": {
            height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
          },
          // "& .MuiDrawer-root": {
          //   zIndex: "2100",
          // },
          // "&.MuiDrawer-modal": {
          //   zIndex: "2100",
          // },
          // "& .MuiModal-root": {
          //   zIndex: "2100",
          // }
        }}
      >
        <CouponDrawer open={openCouponDrawer} setOpen={setOpenCouponDrawer} />
      </SwipeableDrawer>
    </>
  );
};

export { Coupon as default, CouponDrawer, CouponCard };
