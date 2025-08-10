import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { getFamilyCartData } from "../../../../src/slice/CartPageSlice";
import { getLocalCart } from "../../../../src/slice/localcartSlice";
import CartIcon from "../../../../assets/svg/shopping-cart.svg";
import * as mobileCartStyles from "./MobileCart.module.css";

const MobileCart = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const familyCartDetails = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const cartDataApi = useSelector((state) => state.BookingSlice);
  const { cartLoading, cartData, members } = cartDataApi;
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const [cartLength, setCartLength] = useState(0);
  const [login, setLogin] = useState(false);
  const [localCart, setLocalCart] = useState([]);

  const cartItems = useSelector(getLocalCart);



  // useEffect(() => {
  //   if (typeof window !== undefined) {
  //     dispatch(setCart(JSON.parse(localStorage.getItem("localCart"))));
  //   } else {
  //     dispatch(setCart(cartItems));
  //   }
  // }, [cartItems]);

  // useEffect(() => {
  //   if (cartItems.length > 0) {
  //     setLocalCart(cartItems);
  //   } else {
  //     setLocalCart(JSON.parse(localStorage.getItem("localCart")));
  //   }
  // }, [cartItems]);
  // useEffect(() => {
  //   let LocalCart =
  //     localCart?.length > 0
  //       ? localCart
  //       : localStorage.getItem("localCart")
  //       ? JSON.parse(localStorage.getItem("localCart"))
  //       : [];


  //   if (LocalCart && LocalCart.length > 0) {
  //     setCartLength(LocalCart.length);
  //   }
  // }, [localCart]);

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
  }, [userDetails]);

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
      <CartIcon id="mobile-cart-icon" className={mobileCartStyles.cartIcon} />
      {/* <Image
        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c5d62e58-5bf6-45ba-a1b2-0c6cfe2a482f.svg"
        alt="cart"
        width={20}
        height={18}
        id="mobile-cart-icon"
      /> */}
      {cartItems?.length > 0 ? (
        <span className={mobileCartStyles.cart_count}>{cartItems.length}</span>
      ) : null}
    </div>
  );
};

export default MobileCart;
