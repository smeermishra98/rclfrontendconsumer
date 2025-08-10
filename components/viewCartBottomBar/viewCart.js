import React from "react";
import { useRouter } from "next/router";
import styles from "./viewCart.module.css";
import { useCart } from "../../src/providers/cart";

const ViewCart = ({ isRecommended }) => {
  const router = useRouter();
  const { cart, cartInfo } = useCart();

  return (
    <>
      {cart && cart.length ? (
        <div
          className={`${styles.viewCart} ${isRecommended ? styles.showInDesktop : ""
            }`}
          onClick={() => {
            if (window?.gtag) {
              gtag("event", "cart_view_bottom_bar", {
                eventAction: `Bottom_Nav | https://redcliffelabs.com${router.asPath}`,
                eventLabel: `${cart?.length > 0 &&
                  cart
                    .map((item) => item?.product?.package?.name)
                    .toString()
                    .replaceAll(",", " | ")
                  }`,
              });
            }
            router.push("/checkout");
          }}
        >
          <div>
            {cart.length +
              (cart.length === 1 ? " Item" : " Items") +
              " | ₹" +
              cartInfo.offerPrice}
          </div>
          <div>VIEW CART</div>
        </div>
      ) : null}
    </>
  );
};

export default ViewCart;
