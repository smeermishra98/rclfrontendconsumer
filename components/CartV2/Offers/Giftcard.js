import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import GiftCardIcon from "../../../assets/svg/gift-card-cart.svg";
import { isMobile, ripple } from "../../../shared/utils";
import { RED_CART_ERROR_MESSAGES } from "../../../shared/variables";
import { useCart } from "../../../src/providers/cart";
import styles from "./Offers.module.css";

const Giftcard = () => {
  const { offer, applyGiftCard, setErrorMessage, setError } = useCart();
  const [giftCardCode, setGiftCardCode] = useState("");
  const [giftCardLoading, setGiftCardLoading] = useState(false);

  const disableGiftcard = () => {
    if (offer.type !== null && offer.type !== "giftcard") return true;
    return false;
  };

  const giftcardApplyRemoveHandler = async (e) => {
    gtag("event", "cart_giftcard_code_enter", {});

    if (offer.type === "giftcard") {
      applyGiftCard(null);
      setGiftCardCode("");
    } else {
      const giftcardRegex = /^[A-Z0-9]+$/i;
      if (giftCardCode.match(giftcardRegex)) {
        ripple(e, 250);
        try {
          setGiftCardLoading(true);
          let res = await applyGiftCard(giftCardCode);
          setGiftCardLoading(false);
        } catch {
          setGiftCardLoading(false);
        }
      } else {
        setError(true);
        setErrorMessage(RED_CART_ERROR_MESSAGES.giftcard_invalid);
      }
    }
  };

  useEffect(() => {
    if (offer.type !== null && offer.type !== "giftcard") {
      giftCardCode && setGiftCardCode("");
    }
  }, [offer]);

  return (
    <div
      className={`${styles.offers__gift__card__section} ${
        disableGiftcard() ? styles.offers__disable__offer : ""
      }`}
    >
      <div className={styles.offers__gift__input__wrap}>
        <div className={styles.offers__gift__card__left__section}>
          <GiftCardIcon
            style={{ fontSize: isMobile() ? "1.8rem" : "2.1rem" }}
          />
          <div className={styles.coupon__section__head}>
            <p>Pay Via Giftcard</p>
          </div>
        </div>
        {giftCardLoading ? (
          <CircularProgress
            style={{ color: "grey", marginRight: "10px" }}
            size={15}
            thickness={6}
          />
        ) : (
          <p
            style={{ color: offer.type === "giftcard" ? "#e5184e" : "#2e2e2e" }}
            onClick={giftcardApplyRemoveHandler}
          >
            {offer.type === "giftcard" ? "Remove" : "Apply"}
          </p>
        )}
      </div>
      {offer.type === "giftcard" ? (
        <div className={styles.offers__gift__card__applied}>
          {offer.giftcard.code}
          <span>&nbsp;applied</span>
        </div>
      ) : (
        <input
          type="text"
          placeholder="Giftcard Code"
          value={giftCardCode}
          onChange={(e) => setGiftCardCode(e.target.value)}
        />
      )}
    </div>
  );
};

export default Giftcard;
