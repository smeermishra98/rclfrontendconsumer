import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getCart } from "../../../../../src/slice/BookingSlice"
import CartIcon from "../../../../../assets/svg/shopping-cart.svg"
import * as cartStyles from "./Cart.module.css";
import { useRouter } from "next/router";
import { setloginSliderstate } from "../../../../../src/slice/LoginPageSlice"

const Cart = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const cartDetails = useSelector(state => state.BookingSlice.cartData);
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails)
  const [cartLength, setCartLength] = useState(0);
  const [login, setLogin] = useState(false);
  const citySel = useSelector((state) => state.city.citySelect);



  useEffect(() => {
    try {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      // var citySelect = "";
      if (token) {
        setLogin(true);
        const data = { token: token, city: citySel === undefined ? "" : citySel };
        !cartDetails?.length && dispatch(getCart(data));
      }
    } catch {

    }
  }, [dispatch]);

  useEffect(() => {

    let len = 0;
    if (cartDetails && cartDetails?.length) {
      len = cartDetails[0]?.product?.length ?? 0;
    }
    setCartLength(len);
  }, [cartDetails]);

  useEffect(() => {
    if (userDetails?.user?.username) {
      setLogin(true);
    }
    else {
      setLogin(false);
    }
  }, [userDetails])

  const handleCartClick = () => {
    // const userDetails = JSON.parse(localStorage.getItem("user"));
    // const token = userDetails && userDetails?.token;

    if (!login) {
      dispatch(setloginSliderstate(true));
    }
    else {
      // router.push('/imaging/cart')
      // window.location.href = process.env.BASE_URL + "/imaging/cart";
    }
  }

  return (
    <div onClick={handleCartClick} className={cartStyles.header_cartSection}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div className={cartStyles.cartIconContainer}>
          <CartIcon className={cartStyles.cartIcon} />
          {login === true && cartLength > 0 ? (
            <span className={cartStyles.cartCount}>{cartLength}</span>
          ) : null}
        </div>
        <span className={cartStyles.cartText}> Cart </span>
      </div>
    </div>
  );
};

export default Cart;
