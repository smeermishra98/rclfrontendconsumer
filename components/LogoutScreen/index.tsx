import React from "react";
import Image from "next/image";
import BagIcon from "/assets/images/bag.png";
import { useDispatch } from "react-redux";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";

import styles from "./style.module.scss";

type Props = {
    icon?: any;
    text: string;
};

const LogoutScreen = ({ icon, text }: Props) => {
  const dispatch = useDispatch();

  return (
    <div className={styles.login}>
      <div className={styles.login__img}>
        <Image
          src={icon ?? BagIcon}
          alt="Login image"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <p> {text ?? "Please Log in to view your data"}  </p>
      <button type="button" onClick={() => dispatch(setloginSliderstate(true))}>
        Log In
      </button>
    </div>
  );
};

export default LogoutScreen;
