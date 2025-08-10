import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { getFamilyCartData } from "../../../../../src/slice/CartPageSlice";
import { getLocalCart } from "../../../../../src/slice/localcartSlice";
// <<<<<<< HEAD
// import CartIcon from "../../../../../assets/svg/shopping-cart.svg"
// =======
// import CartIcon from "../../../../assets/svg/shopping-cart.svg"
import * as mobileCartStyles from "./MobileCart.module.css";

const MobileCart = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const familyCartDetails = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const [cartLength, setCartLength] = useState(0);
  const [login, setLogin] = useState(false);
  const localCart = useSelector(getLocalCart);
  useEffect(() => {
    // let token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1dWlkIjoiMzMyZmFkYmQtZmJiZi00Y2UxLWIyOTctODMzMmQ5MjJlNzc2IiwiZXhwIjoxNjUyNTM0NTQ5LCJpc19zdGFmZiI6ZmFsc2UsInVzZXJfZ3JvdXAiOiJDdXN0b21lciJ9.0OFVCFvnMJZuU2UFe8_JjseXc-gKTA04dfDtBdM7sNw"
    // dispatch(getFamilyCartData(token));
    // setLogin(true);
    try {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      // var citySelect = ""
      if (token) {
        setLogin(true);
        !familyCartDetails?.length &&
          dispatch(getFamilyCartData({ token: token }));
      }
    } catch {

    }
  }, []);

  useEffect(() => {

    let len = 0;

    if (login) {
      if (familyCartDetails && Array.isArray(familyCartDetails)) {
        familyCartDetails.forEach((pack) => {
          len += pack?.members?.length;
        });
        if (len != 0) {
          document.getElementById("mobile-cart-icon").style.marginLeft =
            "-10px";
        } else {
          document.getElementById("mobile-cart-icon").style.marginLeft = "0";
        }
      }
    } else {
      let LocalCart = localCart;
        // localCart.length > 0
        //   ? localCart
        //   : JSON.parse(localStorage.getItem("localCart"));


      // if (LocalCart && (LocalCart.length > 0)) {
      //   setCartLength(LocalCart.length)
      // } else {
      //   if (LocalCart && LocalCart.length > 0) {
      //     setCartLength(LocalCart.length)
      //   } else {
      //     setCartLength(0)
      //   }

      // }
      if (LocalCart) {
        len = LocalCart.length ?? 0;
      } else len = 0;
    }

    setCartLength(len);
  }, [familyCartDetails, localCart]);

  useEffect(() => {
    if (userDetails?.user?.username) {
      setLogin(true);
    } else {
      setLogin(false);
    }
  }, [userDetails]);

  return (
    <div
      className={mobileCartStyles.iconContainer}
      onClick={() => router.push("/checkout")}
    >
      {/* <CartIcon
        id="mobile-cart-icon"
        className={mobileCartStyles.cartIcon}
      /> */}
      {/* <Image
        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5d62e58-5bf6-45ba-a1b2-0c6cfe2a482f.svg"
        alt="cart"
        width={20}
        height={18}
        id="mobile-cart-icon"
      /> */}
      {cartLength > 0 ? (
        <span className={mobileCartStyles.cart_count}>{cartLength}</span>
      ) : null}
    </div>
  );
};

export default MobileCart;
