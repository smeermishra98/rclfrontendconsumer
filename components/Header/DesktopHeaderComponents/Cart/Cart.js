import React from "react";
import { useDispatch } from "react-redux";
import Link from "next/link";
import CartIcon from "../../../../assets/svg/shopping-cart.svg";
import * as cartStyles from "./Cart.module.css";
import { useRouter } from "next/router";
import { setloginSliderstate } from "../../../../src/slice/LoginPageSlice";
import { useCart } from "../../../../src/providers/cart";

const Cart = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { cart } = useCart()

  const handleCartClick = () => {
    // const userDetails = JSON.parse(localStorage.getItem("user"));
    // const token = userDetails && userDetails?.token;

    if (!login) {
      dispatch(setloginSliderstate(true));
    }
    // else {
    //   router.push('/cart')
    // }
  };

  return (
    <div
      //onClick={handleCartClick}
      className={cartStyles.header_cartSection}
    >
      <Link href={"/checkout"}>
        <a style={{ display: "flex", alignItems: "center" }}>
          <div className={cartStyles.cartIconContainer}>
            <CartIcon className={cartStyles.cartIcon} />
            {cart?.length > 0 ? (
              <span className={cartStyles.cartCount}>{cart.length}</span>
            ) : null}
          </div>
          <span className={cartStyles.cartText}> Cart </span>
        </a>
      </Link>
    </div>
  );
};

export default Cart;
