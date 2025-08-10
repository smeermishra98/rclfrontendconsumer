import React, { useState } from "react";
import styles from "./vip_form.module.css";
import AlertModalV5 from "../CartV5/AlertModalV5/AlertModalV5"

const FormInput = ({ labelText, id, placeHolder, type, value, onChange }) => {

 const phoneEventListener=(e) =>{
    const input = document.getElementById('phone');
    if (input) {
        input.addEventListener('wheel', function(e) {
            e.preventDefault();
        });
    }
  };

  return (
    <div className={styles.vip_form_input}>
      <label className={styles.vip_form_label} htmlFor={id}>
        {labelText}
      </label>
      <input
        name={id}
        id={id}
        placeholder={placeHolder}
        type={type}
        value={value}
        onChange={(e)=>{onChange(e),phoneEventListener(e)}}
        required
      />
    </div>
  );
};

const VipForm = ({ setSuccessMessage }) => {
  const [sanitized, setSanitizedNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [nameError, setNameError] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [initialFormData, setInitialFormData] = useState({
    name: "",
    phone: "",
    code: ""
  });

  const mobileNumberSanitizer = (e) => {
    let val = e.target.value;
    if (/\s/g.test(val)) {
      val = val.replace(/[\s.]+/g, "");
    }
    let numberVerificationMessage =/^(\+91|91|0)?[6-9][0-9]{9}$/;
    if (val.match(numberVerificationMessage)) {
      return val;
    }
    return "";
  };

  const formOnChange = (e) => {
    const { value, name } = e.target;
    const sanitizedNumber = mobileNumberSanitizer(e);
    setSanitizedNumber(sanitizedNumber);
    setInitialFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "phone") {
      setPhoneError("");
      if (sanitizedNumber !== "") {
        setPhoneError("");
      } else if (sanitizedNumber === "" && e.target.value !== "") {
        setPhoneError("Enter a valid number");
      } else {
        setPhoneError("");
      }
    }
    if (name === "name") {
      setNameError("");

      const regex = /^[a-zA-Z\s]+$/g;
      if (e.target.value == "") {
        setNameError("");
      } else if (!e.target.value.match(regex)) {
        setNameError("Enter a valid name");
      } else {
        setNameError("");
      }
    }
    if(phoneError === "" && nameError === ""){
    setInitialFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const checkDisabled = () => {
    if (
      (initialFormData?.code.trim() !== "") &&
      (initialFormData?.name.trim() !== "") && (initialFormData?.phone !== "") &&
      phoneError === "" && nameError === ""
    ) {
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    let phone = "";
    if (
      sanitized.startsWith("+91") ||
      sanitized.startsWith("0") ||
      sanitized.startsWith("00") ||
      sanitized.startsWith("91")
    ) {
      phone = sanitized.slice(-10);
    } else {
      phone = sanitized || initialFormData?.phone?.slice(-10);
    }

    const data = {
      name: initialFormData?.name,
      type: "TIMESPRIME_VIP",
      mobile: phone,
      code: initialFormData?.code,
    };

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
    try {
      await fetch(`${process.env.API_URL}/api/v1/auth/activate-vip/`, options)
        .then((res) => res.json())
        .then((res) => { res?.error ? (setErrorMessage(res?.error), setShowAlertModal(true)) : (setSuccessMessage(res?.status)) });
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <>
      <div className={styles.vip_form}>
        {/* name and mobile inputs */}
        <div className={styles.vip_form_inputs}>
          <FormInput
            labelText={"Name"}
            id="name"
            placeHolder={"Enter Name"}
            type={"text"}
            value={initialFormData.name}
            onChange={formOnChange}
          />
          {nameError && <span className={styles.formError}>{nameError}</span>}

          <FormInput
            labelText={"Mobile Number"}
            id="phone"
            placeHolder={"Enter Mobile Number"}
            type={"number"}
            value={initialFormData.phone}
            onChange={formOnChange}
          />
          {phoneError && <span className={styles.formError}>{phoneError}</span>}

          <FormInput
            labelText={"Coupon Code"}
            id="code"
            placeHolder={"Enter Coupon Code"}
            type={"text"}
            value={initialFormData.code}
            onChange={formOnChange}
          />
        </div>

        <button
          type="button"
          className={
            checkDisabled()
              ? styles.vip_form_btn_disabled
              : styles.vip_form_btn
          }
          disabled={checkDisabled()}
          onClick={() => handleSubmit()}
        >
          Submit
        </button>
      </div>
      <AlertModalV5
        open={showAlertModal}
        setOpen={setShowAlertModal}
        message={errorMessage}
        btnText={"OK"}
        onClose={() => {
          if (errorMessage)
            setTimeout(() => {
              setErrorMessage(null);
            }, [3000]);
          setShowAlertModal(false);
        }}
        onBtnClick={() => {
          if (errorMessage)
            setTimeout(() => {
              setErrorMessage(null);
            }, [3000]);
          setShowAlertModal(false);
        }}
      />
    </>
  );
};

export default VipForm;