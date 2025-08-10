import { useEffect, useState } from "react";
import styles from "./loginButton.module.css";
import Image from "next/legacy/image";

import { useSelector, useDispatch } from "react-redux";
import {
  selectloginSlider,
  setloginSliderstate,
  selectVerifySlider,
} from "../../src/slice/LoginPageSlice";

const LoginButton = ({ message, onLoginButtonClick, onLoginButtonClickAdd, style={} }) => {

  const dispatch = useDispatch();

  const [isMobile, setIsMobile] = useState(true);

  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);

  useEffect(() => {
    if (window && window.screen.width > 480)
      setIsMobile(false);
  }, [])

  const loginClickHandler = () => {
    if (onLoginButtonClick && !onLoginButtonClickAdd) {
      (onLoginButtonClick)();
    } else {
      dispatch(setloginSliderstate(true));
      if (onLoginButtonClickAdd && !onLoginButtonClick) {
        (onLoginButtonClickAdd)();
      }
    }
  }

  return (
    <div className={styles.btlContainer} style={style}>
      <Image
        width={200}
        height={200}
        alt="Image..."
        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0a846b16-dc1e-4507-9caa-fc6a6234f94e.svg"
      />
      <p className={styles.btlPara}>
        {message}
      </p>
      <button
        type="button"
        className={styles.btlBtn}
        onClick={loginClickHandler}
      >
        Log In
      </button>
      {/* {isMobile &&
        <>
          <Drawer
            anchor="right"
            open={loginSlider}
            onClose={() => { dispatch(setloginSliderstate(false)) }}
          >
            <Login />
          </Drawer>
          <Drawer
            anchor="right"
            open={verifySlider}
            onClose={() => dispatch(setVerifyOtpSliderstate(false))}
          >
            <VerifyOtp />
          </Drawer>
        </>
      } */}
    </div>
  )
}

LoginButton.defaultProps = {
  message: "Please Log In",
  onLoginButtonClick: undefined,
  onLoginButtonClickAdd: undefined,
}

export default LoginButton;