import { useEffect, useState } from "react";
import { useCart } from "../../../../src/providers/cart";
import { useDeviceType } from "../../../../customHooks";

import { CircularProgress, SwipeableDrawer } from "@mui/material";
import ShimmerCard from "../../../shimmerCard/shimmerCard";

import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
  ripple
} from "../../../../shared/utils";
import { RED_CART_V5_MESSAGES } from "../../../../shared/variables";

import { RxCross2 } from "react-icons/rx";
import SellTag from "../../../../assets/svg/sell-tag.svg"
import styles from "./Offers.module.css";

const CouponCard = ({ coupon, couponToApply, setCouponToApply }) => {
  const { applyCoupon, cartInfo } = useCart();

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
            "<em>" + coupon.additional_discount + "% Off</em>" + " + ";
        else if (coupon.additional_discount_type === "amount")
          offerMsg +=
            "<em>" +
            "₹" +
            coupon.additional_discount +
            " Off" +
            "</em>" +
            " + ";
      }

      // ----------RedCash Cashback------------------
      if (coupon.discount_type === "percentage")
        offerMsg += "<em>" + coupon.discount + "% Redcash</em>";
      else if (coupon.discount_type === "amount")
        offerMsg += "<em>" + "₹" + coupon.discount + " Redcash</em>";
    } else {
      if (coupon.discount_type === "percentage")
        offerMsg += "<em>" + coupon.discount + "% Off</em>";
      else if (coupon.discount_type === "amount")
        offerMsg += "<em>" + "₹" + coupon.discount + " Off</em>";
    }
    return offerMsg;
  };

  const couponApplyHandler = (e) => {
    ripple(e, 250);
    setCouponToApply(coupon);
    applyCoupon(coupon);
  };

  const disableCoupon = () => {
    if ((coupon.minimum_price ?? 0) > cartInfo.discountedPrice)
      return true;
    return false;
  };

  return (
    <div className={styles.couponCard}>
      <div className={styles.couponCardHead}>
        <SellTag />
        <span>{coupon.code}</span>
        <button
          type="button"
          onClick={couponApplyHandler}
          style={{
            pointerEvents: disableCoupon() ? "none" : "all",
            color: disableCoupon() ? "#A2A2A2" : "#0E3F6C",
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
        <div className={styles.couponMinimumPrice}>
          Minimum Cart Value&nbsp;
          <span>₹{coupon?.minimum_price}</span>
        </div>
      ) : null}

      {getOfferMsg() && (
        <span
          className={styles.couponOfferDetails}
          style={{
            color: disableCoupon() ? "#2F3032" : "#659AC9",
            fontSize: disableCoupon() ? "13px" : "14px",
          }}
          dangerouslySetInnerHTML={{
            __html: getOfferMsg(),
          }}
        ></span>
      )}

      {coupon.tnc && (
        <ul className={styles.couponTnC}>
          {coupon.tnc.split("\r\n").map((term, index) => (
            <li key={coupon.code + "-TnC-" + index}>{term}</li>
          ))}
        </ul>
      )}
    </div >
  );
};

const CouponDrawer = ({ open, setOpen }) => {
  const { fetchCoupons, couponsData, offer, cartInfo, setErrorMessage, setError, loading, applyCoupon, isCouponValid } = useCart();
  const deviceType = useDeviceType()

  const [searchText, setSearchText] = useState("");
  const [couponToApply, setCouponToApply] = useState(null);
  const [applyCouponLoading, setApplyCouponLoading] = useState(false);

  useEffect(() => {
    fetchCoupons();
    setErrorMessage(null);
  }, []);

  useEffect(() => {
    if (!loading) {
      applyCouponLoading && setApplyCouponLoading(false);
      couponToApply && setCouponToApply(null);
    }
  }, [loading])

  const applyCouponEvent = () => {
    gtag && gtag("event", "cart_apply_coupon", {
      page_title: "Payment",
    });
  }

  useEffect(() => {
    if (
      offer.type === "coupon" &&
      cartInfo.coupon.coupon &&
      !cartInfo.coupon.error
    ) {
      applyCouponEvent();
      setOpen(false);
    }
    setSearchText('')
  }, [cartInfo.coupon]);

  const crossHandler = () => {
    !loading && setOpen(false);
  }

  const applyCouponHandler = async (e) => {
    let couponRegex = /^[A-Z0-9]+$/i;
    const trimmedSearchText = searchText?.trim();
    if (trimmedSearchText.match(couponRegex)) {
      ripple(e, 250);
      setApplyCouponLoading(true);
      let res = await isCouponValid(trimmedSearchText)
      if (res.status) {
        applyCoupon(res.coupon, true)
      } else {
        setErrorMessage(res.error);
        setError(true)
      }
    } else {
      setErrorMessage(RED_CART_V5_MESSAGES.coupon_invalid);
      setError(true)
    }
  };

  return (
    <div className={styles.couponDrawerCont}>
      <div className={styles.couponDrawerSticky}>
        <div className={styles.redcashSummaryHeadCont}>
          <span>Apply Coupons</span>
          <RxCross2 onClick={crossHandler} />
        </div>
        <div className={styles.couponFormCont}>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            {searchText &&
              <button
                type="submit"
                disabled={loading}
                onClick={applyCouponHandler}
              >
                {applyCouponLoading ? <CircularProgress size='14px' thickness={5} style={{ verticalAlign: 'middle', color: 'gray' }} /> : "Apply"}
              </button>
            }
          </form>
        </div>
      </div>
      {(loading && !applyCouponLoading && !couponToApply) ? (
        <div>
          {Array.apply(null, Array(3)).map((val, index) => (
            <ShimmerCard
              key={index}
              cardBorderRadius={"15px"}
              cardHeight={deviceType === 'mobile' ? "120px" : "150px"}
              cardWidth={deviceType === 'mobile' ? "calc(100% - 32px)" : "400px"}
              forceShimmer={true}
            />
          ))}
        </div>
      ) : couponsData.length ? (
        <div className={styles.couponListCont}>
          <p>Select coupons from the list</p>
          <div className={styles.couponCardsCont}>
            {couponsData.map((coupon) => (
              <CouponCard
                key={coupon.code}
                setOpen={setOpen}
                coupon={coupon}
                couponToApply={couponToApply}
                setCouponToApply={setCouponToApply}
              />
            ))}
          </div>
        </div>
      ) : (
        <span className={styles.noCouponsAval}>
          No Coupons Available
        </span>
      )}
    </div>
  );
};

const Coupon = ({setCartErrorMessage}) => {
  const { offer, cartInfo, applyCoupon, loading, setErrorMessage } = useCart();
  const deviceType = useDeviceType();

  const [openCouponDrawer, setOpenCouponDrawer] = useState(false);

  const disableCoupon = () => {
    if (offer.type !== null && offer.type !== "coupon")
      return true;
    return false;
  };

  const selectCouponHandler = (e) => {
    if (offer.type !== "coupon") {
      ripple(e, 250);
      setOpenCouponDrawer(true);
    }
  };

  const removeCouponHandler = (e) => {
    ripple(e, 250);

    if (offer?.coupon?.collection_charge) {
      setErrorMessage("Special Offers Removed");
    }

    setTimeout(() => {
      applyCoupon(null);
    }, 250);
  };

  const getCouponMessage = () => {
    if (cartInfo.coupon.amount && cartInfo.coupon.redcash)
      return `you get <em>₹${cartInfo.coupon.amount} off</em> + <em>₹${cartInfo.coupon.redcash} redcash</em> with this coupon`;
    if (cartInfo.coupon.amount)
      return `<em>you saved ₹${cartInfo.coupon.amount}</em> with this coupon`;
    if (cartInfo.coupon.redcash)
      return `you get <em>₹${cartInfo.coupon.redcash} redcash</em> on this booking`;
  };

  //----------------Event---------------
  const couponClickEvent = () => {
    window?.gtag("event", "rcl_cart_coupon_click", {
      page_title: "Payment"
    });

    window?.Moengage?.track_event("rcl_cart_coupon_click", {
      page_title: "Payment"
    });
  }

  const couponRemoveEvent = () => {
    window?.gtag("event", "rcl_cart_coupon_click_remove", {
      page_title: "Payment"
    });

    window?.Moengage?.track_event("rcl_cart_coupon_click_remove", {
      page_title: "Payment"
    });
  }
  //----------------End Event---------------

  return (
    <>
      <div
        className={`${styles.offerCont} ${styles.couponCont} ${disableCoupon() ? styles.disableOffer : ""} ${offer.type === 'coupon' ? styles.selectedOffer : ''}`}
        onClick={(e) =>{ couponClickEvent(), selectCouponHandler(e)}}
        style={{
          cursor: deviceType === 'mobile' ? 'none' : cartInfo.coupon.applied ? 'default' : 'pointer'
        }}
      >
        <SellTag />
        <div>
          <p className={styles.offerHead}>
            {offer.type === "coupon"
              ? <>Applied <em>{offer.coupon.code}</em></>
              : "Select a coupon code"}
          </p>
          {offer.type === "coupon" && (
            <p
              className={styles.offerSubHead}
              dangerouslySetInnerHTML={{
                __html: getCouponMessage(),
              }}
            ></p>
          )}
        </div>
        {offer.type === "coupon" && (
          <span onClick={(e) => { couponRemoveEvent(),removeCouponHandler(e) }}>
            Remove
          </span>
        )}
      </div>

      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={openCouponDrawer}
        onClose={() => { !loading && setOpenCouponDrawer(false) }}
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