import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

import styles from "./CartBottomStripe.module.scss";

// imported SVG's
import ArrowIcon from "../../../../assets/svg/blueArrowup.svg";

import { useCart } from "../../../../src/providers/cart";

const CartItemsDrawer = dynamic(() =>
  import("../CartItemsDrawer/CartItemsDrawer", { ssr: false })
);
import { useDeviceType } from "../../../../customHooks";

const CartBottomStripe = ({ showOnDesktop, bottom }) => {
  const router = useRouter();
  const deviceType = useDeviceType();

  // cart items
  const { cart } = useCart();

  // total price for added items to the cart
  let totalPrice = 0;

  const [showCartItemsDrawer, setShowCartItemsDrawer] = useState(false);

  for (const item of cart) {
    const packageCityPrices = item?.product?.package?.package_city_prices;
    const packagePrice =
      packageCityPrices && packageCityPrices?.offer_price
        ? packageCityPrices?.offer_price
        : item?.product?.package?.offer_price || 0;

    totalPrice += packagePrice;
  }

  // bottom drawer close on nothing in cart
  useEffect(() => {
    if (cart?.length === 0) {
      setShowCartItemsDrawer(false);
    }
  }, [cart?.length]);

  // GA Tag
  const cartViewEvent = () => {
    const items = cart.map((cartItem, idx) => {
      return {
        item_id: cartItem?.product?.package?.id + "",
        item_name: cartItem?.product?.package?.name,
        index: idx,
        item_brand: "RedCliffe Labs",
        item_category: cartItem?.product?.package?.package_or_test,
        item_list_id: "cart_view",
        item_list_name: "Cart View",
        price:
          cartItem?.product?.package?.package_city_prices?.offer_price ??
          cartItem?.product?.package?.offer_price,
        quantity: 1,
      };
    });

      window?.gtag("event","rcl_cart_strip_price_click", {
        page_title: `${router.pathname}`,
        items: items,
       });
   
      window?.Moengage?.track_event("rcl_cart_strip_price_click", {
        page_title: `${router.pathname}`,
        items: items,
       });
   
  };

  useEffect(() => {
    if (showCartItemsDrawer) {
      cartViewEvent();
    }
  }, [showCartItemsDrawer]);

  const viewCartClickHandler = () => {
    if (sessionStorage.getItem("booking-edit") && deviceType === "mobile") {
      let bookingEditData = JSON.parse(sessionStorage.getItem("booking-edit"));
      bookingEditData?.bookingId &&
        router.push("/checkout?edit=" + bookingEditData?.bookingId);
    } else router.push("/checkout");
  };

//----------------------------------------------event----------------------------------
  const viewCartEvent = () => {
    window?.gtag("event", "rcl_cart_strip_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_cart_strip_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

  };


  return (
    <>
      {cart?.length > 0 && (
        <div
          className={`${styles.cartBottomStripe} ${
            showCartItemsDrawer ? styles.cartBottomStripe__modified : ""
          }
          ${showOnDesktop === false ? styles.cartBottomStripe__displayNone : ""}
          ${
            router.asPath.includes("#profile-menu")
              ? styles.cartBottomStripe__displayNoneMobile
              : ""
          }
          `}
          style={{ bottom: bottom }}
        >
          <div
            className={styles.cartBottomStripe__left}
            onClick={() => setShowCartItemsDrawer(true)}
          >
            <span className={styles.cartBottomStripe__left__priceAndQuantity}>
              {cart?.length + (cart?.length === 1 ? " Test" : " Tests")} |
              &#8377; {totalPrice}
            </span>
            <ArrowIcon className={styles.cartBottomStripe__left__arrowIcon} />
          </div>
          <div className={styles.cartBottomStripe__right}>
            <button
              className={styles.cartBottomStripe__right__btn}
              onClick={()=>{viewCartEvent(),viewCartClickHandler()}}
            >
              View Cart
            </button>
          </div>
        </div>
      )}
      {showCartItemsDrawer && (
        <CartItemsDrawer
          showCartItemsDrawer={showCartItemsDrawer}
          setShowCartItemsDrawer={setShowCartItemsDrawer}
        />
      )}
    </>
  );
};

CartBottomStripe.defaultProps = {
  showOnDesktop: false,
  bottom: 0,
};

export default CartBottomStripe;
