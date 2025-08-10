import React, { useState, useEffect } from "react";
import { Checkbox } from "@mui/material";
import styles from "./Offers.module.css";
import { useCart } from "../../../../src/providers/cart";

function MemberDiscount() {
  const {
    cartInfo,
    applyMemberDiscount,
    membersToPackageIds,
    offer,
    deemAsVIP,
    cart,
  } = useCart();
  const [discountAmount, setDiscountAmount] = useState(0);

  useEffect(() => {
    let discount = 0;
    let cumulativePrice = 0;

    if (deemAsVIP()) {
      cumulativePrice =
        cartInfo.totalPrice -
        cartInfo.vipPhleboCostDiscount -
        cartInfo.vipDiscount;
    } else {
      cumulativePrice = cartInfo.totalPrice;
    }

    if (membersToPackageIds?.length === 2) {
      discount = 0.05 * cumulativePrice;
    } else if (membersToPackageIds?.length === 3) {
      discount = 0.1 * cumulativePrice;
    } else if (membersToPackageIds?.length > 3) {
      discount = 0.15 * cumulativePrice;
    }

    setDiscountAmount(Math.ceil(discount));
  }, [cartInfo, membersToPackageIds]);

  const disableOffer = () => {
    let onePlusOnePackagePresent = false;

    for (let i = 0; i < cart?.length; i++) {
      const element = cart[i];
      if (element.product?.package.no_patients > 1) {
        onePlusOnePackagePresent = true;
        break;
      }
    }

    if (
      (offer.type === null || offer.type === "member_discount") &&
      cartInfo.totalPrice > 798 &&
      !onePlusOnePackagePresent
    ) {
      return false;
    } else {
      return true;
    }

  };

  function sendGaData() {
    window.gtag("event",cartInfo?.memberShipDiscount?.applied ? "rcl_member_discount_checkbox_click_remove" : "rcl_member_discount_checkbox_click", {
      location:'cart_payment_page'
    });

    window.Moengage.track_event(cartInfo?.memberShipDiscount?.applied ? "rcl_member_discount_checkbox_click_remove" : "rcl_member_discount_checkbox_click", {
      location:'cart_payment_page'
    });
  }
  
  useEffect(() => {
    if (membersToPackageIds?.length > 1 && disableOffer()==false) {
      applyMemberDiscount(true);
    }
  }, [membersToPackageIds?.length]);

  return disableOffer() || membersToPackageIds?.length === 1 ? null : (
    <>
      <div
        className={`${styles.offerCont} ${styles.redcashCont} ${
          disableOffer() || membersToPackageIds?.length === 1
            ? styles.disableOffer
            : ""
        } `}
      >
        <span>
          <Checkbox
            checked={cartInfo?.memberShipDiscount?.applied}
            sx={{
              "&.Mui-checked": {
                color: "#0E3F6C",
                cursor : "pointer"
              },
              "& .MuiSvgIcon-root": { fontSize: 24 },
              marginLeft: "4px",
            }}
            onChange={(e) => {
              applyMemberDiscount(!cartInfo?.memberShipDiscount?.applied),sendGaData()
            }}
          />
        </span>

        <p className={styles.offerHead}>
          Redeem ₹{disableOffer() ? 0 : discountAmount} Member Discount
        </p>
      </div>
    </>
  );
}

export default MemberDiscount;
