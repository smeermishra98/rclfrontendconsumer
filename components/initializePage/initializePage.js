import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getUserProfile,
  selectVerifySlider,
  selectUserDetails, setUserDetails,
} from "../../src/slice/LoginPageSlice";
import { selectloginSlider } from "../../src/slice/LoginPageSlice";
import { logout } from "../../src/slice/loginSlice";
import { setCity, setInitialized } from "../../src/slice/citySlice";
import { useCart } from "../../src/providers/cart";
import dynamic from "next/dynamic";
import BackdropLoader from "../backdropLoader/backdropLoader";
import { RED_HISTORY } from "../../shared/variables";
import { useRouter } from "next/router";
import { useDeviceType, useValidateCoupon, useLoggedIn } from "../../customHooks";
import { PrefixApi } from "../../src/slice/PrefixApi";

const LoginPane = dynamic(() => import("../loginPane/loginPane"), {
  loading: () => <BackdropLoader />,
  ssr: false,
});

const InitializePage = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { setCart, deleteCart } = useCart();
  const deviceType = useDeviceType();
  const loggedIn = useLoggedIn()

  const [loginPaneCalled, setLoginPaneCalled] = useState(false);
  const [sessionStatus, setSessionStatus] = useState("");

  const userProfileError = useSelector(
    (state) => state.loginPageSlice.userProfileError
  );
  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const userDetails = useSelector(selectUserDetails);

  // const clearUser = () => {
  //   localStorage.removeItem("user");
  //   dispatch(clearUserDetails());
  //   dispatch(clearUserProfile());   //not needed
  // }

  // const [count, setCount] = useState(0);

  const checkCartStatus = async () => {
    try {
      let cartRes = await fetch(`${PrefixApi}cart/`, {
        headers: {
          "Authorization" : "Token " + userDetails?.user?.token
        }
      })
      let cartData = await cartRes.json();
      if (cartData?.length && cartData[0]?.edit === true) {
        deleteCart()
      }
    } catch { }
  }

  // useEffect(() => {

  //   setCount(count + 1);
  // },[loginSlider])

  useEffect(() => {
    // ---------------USER CHECK------------
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user && user?.token;
      if (token) {
        dispatch(getUserProfile({ token: token }));
        dispatch(setUserDetails(user));
        useValidateCoupon(token);
      }
    } catch {
      dispatch(logout());
    }
    // ---------------END USER CHECK------------

    // ---------------CITY CHECK----------------
    let city = localStorage.getItem("city");

    if (city) {
      dispatch(setCity(city));
    }
    // ---------------END CITY CHECK----------------

    // --------------------Initialize Cart----------------------
    setCart(JSON.parse(localStorage.getItem("cartdata") || '{"cart":[]}').cart);
    dispatch(setInitialized(true));

    let sessionStartTime = window.sessionStorage.getItem("sessionStartTime");
    if (sessionStartTime) {
      setSessionStatus("old");
      RED_HISTORY.initialKey =
        window.sessionStorage.getItem("historyInitialKey");
    } else {
      window.sessionStorage.setItem("sessionStartTime", Date());
      window.sessionStorage.setItem(
        "historyInitialKey",
        window?.history?.state?.key
      );
      setSessionStatus("new");
    }
  }, [])

  useEffect(() => {
    if (loggedIn) {
      //----------------------Check whether to exit from edit mode--------------------
      if (sessionStorage.getItem('booking-edit')) {
        let editExpiryTime = JSON.parse(sessionStorage.getItem('booking-edit'))?.expiryTime;
        if (editExpiryTime && (editExpiryTime < Date.now())) {
          window.sessionStorage.removeItem('booking-edit');
          deleteCart();
        }
      } else {
        checkCartStatus()
      }
      //----------------------------------END-------------------------------------------
    }
  }, [loggedIn])

  // useEffect(() => {
  //   if (sessionStatus && !isLpPage() && window?.history?.state?.key === RED_HISTORY.initialKey) {
  //     window.location.replace(window.location.origin)
  //     RED_HISTORY.initialKey = null
  //   }
  //   // console.log("historyState", window.history.state);
  // }, [router])

  // useEffect(() => {
  //   if ((sessionStatus === 'new') && !isLpPage() && router && RED_HISTORY.initialKey === "" && window.location.pathname !== '/') {
  //     RED_HISTORY.initialKey = window?.history?.state?.key
  //     if (router.asPath.lastIndexOf('/') === (router.asPath.length - 1))
  //       router.push(router.asPath + "#")
  //     else
  //       router.push(router.asPath + "/#")
  //   }
  // }, [sessionStatus]) //router

  useEffect(() => {
    if (userProfileError !== null) {
      dispatch(logout());
    }
  }, [userProfileError]);

  useEffect(() => {
    if ((loginSlider || verifySlider) && !loginPaneCalled)
      setLoginPaneCalled(true);
  }, [loginSlider, verifySlider]);

  return <>{loginPaneCalled ? <LoginPane deviceType={deviceType} /> : null}</>;
};

export default InitializePage;
