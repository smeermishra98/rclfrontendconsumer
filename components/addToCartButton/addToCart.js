import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { CircularProgress } from "@mui/material";
import styles from "./addToCart.module.css";
import { useRouter } from "next/router";
import { useCart } from "../../src/providers/cart";

const AddToCart = ({ packDetails, isInCart, onClick }) => {
  const {addPackageToCart} = useCart();

  const router = useRouter();
  const [packId, setPackId] = useState("");

  const SingleAddtocartState = useSelector(
    (state) => state.BookingSlice.SingleAddtocartState
  );

  const cartLoading = useSelector((state) => state.BookingSlice.cartLoading);

  useEffect(() => {
    if (SingleAddtocartState !== "loading" && !cartLoading && packId) {
      setPackId("");
      onClick && onClick();
    }
  }, [SingleAddtocartState, cartLoading]);

  const vibrate = () => {
    if (!("vibrate" in navigator)) {

      return;
    }
    navigator.vibrate(50);
  };

  useEffect(() => {
    if (router.asPath === "/recommendation" && isInCart) {
      try {
        gtag("event", "recommendation", {
          eventAction: `Package_preselected`,
          eventLabel: `${packDetails?.name}`,
        });
      } catch { }
    }
  }, []);

  const handleAddPackageToCart = () => {
    if (!isInCart) {
      vibrate();
      addPackageToCart(packDetails);

      if (router.asPath === "/recommendation") {
        try {
          gtag("event", "recommendation", {
            eventAction: packDetails?.name,
            eventLabel: packDetails?.name,
          });
        } catch { }
      }
    }
  };

  const getDiscount = () => {
    const offerPrice = packDetails?.package_city_prices?.offer_price ?? packDetails?.offer_price;
    const actualPrice = packDetails?.package_city_prices?.package_price ?? packDetails?.package_price;
    const discount = 100 - ((offerPrice / actualPrice) * 100)
    return Math.floor(discount);
  }
  const [calDiscount] = useState(getDiscount())

  return (
    <button
      disabled={SingleAddtocartState === "loading"}
      onClick={() => handleAddPackageToCart()}
      className={`${styles.packageAdd} ${isInCart ? styles.packageAdded : ""}`}
      style={{ cursor: "pointer" }}
    >
      {packId === packDetails?.id &&
        (SingleAddtocartState === "loading" || cartLoading) ? (
        <CircularProgress
          className={styles.addingToCart}
          style={{ cursor: "pointer" }}
          thickness={7}
          size="15px"
        />
      ) : isInCart ? (
        "ADDED"
      ) : (
        "ADD"
      )}
    </button>
  );
};

export default AddToCart;
