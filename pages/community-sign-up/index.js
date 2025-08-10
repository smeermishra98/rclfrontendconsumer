import React, { useEffect, useState } from "react";
import Form from "../../components/Doc/Form";
import { useGetStateListQuery } from "../../src/services/getCityApi";
import styles from "../../styles/community.module.css";
import { useRouter } from "next/router";
import VerifyOtp from "../../components/Login/VerifyOtp";

function index() {
  const [otpSent, setOtpSent] = useState(false);

  const {
    data: StateList,
    isLoading: stateLoading,
    isFetching,
  } = useGetStateListQuery();

  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("OtpForm", false);

      const form = document.getElementById("doctor_sign_up_form");
      if (form) {
        form.style.position = "unset";

        form.style.top = "0%";
        form.style.left = "0%";
        form.style.width = "90%";
        form.style.transform = "unset";
        form.style.border = "1px solid lightGray";
        form.style.padding = "10px";
        form.style.borderRadius = "10px";
      }
    }
  }, []);

  return (
    <>
      {!otpSent ? (
        <div className={styles.community__form__wrapper}>
          <Form stateArray={StateList ?? []} setOtpSent={setOtpSent} />
        </div>
      ) : (
        <div
          className={styles.community__form__wrapper}
          style={{
            border: "1px solid lightGray",
            borderRadius: "10px",
          }}
        >
          <VerifyOtp />
        </div>
      )}
    </>
  );
}

export default index;
