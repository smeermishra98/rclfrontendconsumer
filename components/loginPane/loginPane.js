import Drawer from "@mui/material/Drawer";
import Login from "../LoginV5/LoginV5";
import VerifyOtp from "../LoginV5/VerifyOtpV5";
import {
  selectloginSlider,
  setloginSliderstate,
  setOnLoginSuccess,
  selectLoginSuccessAction,
  selectVerifySlider,
  setVerifyOtpSliderstate,
  selectUserDetails,
} from "../../src/slice/LoginPageSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDrawerAnchor, getURLObj } from "../../shared/utils";
import { useRouter } from "next/router";

const LoginPane = ({ deviceType }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const loginSuccessAction = useSelector(selectLoginSuccessAction);
  const userDetails = useSelector(selectUserDetails)

  const handleLoginDrawerClose = () => {
    if (deviceType !== "mobile") {
      dispatch(setloginSliderstate(false))
    }
    // else {
    //   router.back();
    // }
  }

  const handleOTPDrawerClose = () => {
    if (deviceType !== "mobile") {
      dispatch(setVerifyOtpSliderstate(false))
      dispatch(setloginSliderstate(false));
    }
    // else {
    //   window.history.go(-2);
    // }
  }

  useEffect(() => {
    if (deviceType === 'mobile') {
      if (router.asPath.includes("#verify-otp")) {
        !verifySlider && dispatch(setVerifyOtpSliderstate(true))
        loginSlider && dispatch(setloginSliderstate(false))
      } else if (router.asPath.includes("#login")) {
        verifySlider && dispatch(setVerifyOtpSliderstate(false))
        !loginSlider && dispatch(setloginSliderstate(true))
      } else {
        loginSlider && dispatch(setloginSliderstate(false))
        verifySlider && dispatch(setVerifyOtpSliderstate(false));
      }
    }
  }, [router])

  useEffect(() => {
    if (loginSlider && (deviceType === 'mobile')) {
      !router.asPath.includes("#login") &&
        router.push({
          ...getURLObj(router.asPath),
          hash: "login",
        })
    }
  }, [loginSlider])

  useEffect(() => {
    if(verifySlider && (deviceType === 'mobile') && !router.asPath.includes('verify-otp')) {
      router.push({
        ...getURLObj(router.asPath),
        hash : "verify-otp"
      })
    }

    if (!verifySlider && userDetails?.user?.token && loginSuccessAction) {
      if (loginSuccessAction?.pathToPush) {
        router.push(loginSuccessAction?.pathToPush)
      }
      dispatch(setOnLoginSuccess(null));
    }
  }, [verifySlider])

  return (
    <>
      <Drawer
        open={loginSlider}
        onClose={handleLoginDrawerClose}
        anchor={getDrawerAnchor()}
        style={{
          zIndex: 9999,
        }}
      >
        <Login />
      </Drawer>
      <Drawer
        open={verifySlider}
        onClose={handleOTPDrawerClose}
        anchor={getDrawerAnchor()}
        style={{
          zIndex: 9999,
        }}
      >
        <VerifyOtp />
      </Drawer>
    </>
  );
};

Login.defaultProps = {
  anchor: undefined,
};

export default LoginPane;
