import { useEffect } from "react";
import { useRouter } from "next/router";
import ShoppingCartIcon from "../../../assets/svg/shopping-cart-2.svg"
import * as styles from "./cart.module.css";
import { useCart } from "../../../src/providers/cart";

const Cart = ({ onClick }) => {
  const router = useRouter();
  const { cart } = useCart();

  const cartClickHandler = () => {
    if (onClick)
      onClick()
    else
      router.push('/checkout')
  }

  useEffect(() => {
    router.prefetch('/checkout')
  })

  return (
    <div
      className={styles.header_cartSection}
      onClick={cartClickHandler}
    >
      {/* <Link href={"/checkout"}>
        <a style={{ display: "flex", alignItems: "center" }} title="checkout"> */}
      <div className={styles.cartIconContainer}>
        <ShoppingCartIcon className={styles.cartIcon} />
        {(cart?.length > 0) ? (
          <span className={styles.cartCount}>{cart?.length}</span>
        ) : null}
      </div>
      {/* </a>
      </Link> */}
    </div>
  );
};

export default Cart;
