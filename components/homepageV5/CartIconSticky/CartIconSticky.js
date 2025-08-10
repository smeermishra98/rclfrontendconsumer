import { useRouter } from "next/router";
import CartStickyIcon from "../../../assets/svg/CartStickyIcon.svg";
import { useCart } from "../../../src/providers/cart";
import styles from "./CartIconSticky.module.css";

const CartIconSticky = () => {
  const { cart } = useCart();

  const router = useRouter();

  return (
    <>
      {cart.length ? (
        <div
          className={styles.cartIconContainer}
          onClick={() => {
            router.push("/checkout");
            // Track Moengage event
            window.Moengage?.track_event("rcl_cart_click", { version: 'v5' });
          }}
        >
          <span className={styles.cartCount}>{cart.length}</span>
          <div className={styles.cartCircle}>
            <CartStickyIcon />
          </div>
        </div>
      ) : null}
    </>
  );
};

export default CartIconSticky;
