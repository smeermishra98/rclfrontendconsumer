import Link from "next/link";
import { useCart } from "../../../src/providers/cart";
import CartIcon from "../../../assets/svg/buy.svg";
import styles from "../header.module.scss";
import { useRouter } from "next/router";

const DesktopCart = () => {
  const { cart } = useCart();
  const router = useRouter();

  const cartClickHandler = () => {
    // ripple(e, 250);
    window?.gtag("event", "rcl_cart_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_cart_click", {
      screen_name: `https://redcliffelabs.com${router?.asPath}`
    });
 
  };

  return (
    <Link
      className={styles.header__desktop__options__icon}
      href="/checkout"
      onClick={cartClickHandler}
    >
      <span className={styles.header__desktop__options__icon__text}>Cart</span>
      {cart.length > 0 && (
        <span className={styles.header__desktop__options__icon__cartCount}>
          {cart.length}
        </span>
      )}
      <CartIcon />
    </Link>
  );
};

export default DesktopCart;
