import React, { useEffect, useState } from "react";
import { FaChevronLeft } from "react-icons/fa";
import styles from "./Form.module.css";
import MenuItem from "@mui/material/MenuItem";
import {
  selectVerifyDoc,
  getOtp,
  setloginSliderstate,
  setVerifyOtpSliderstate,
  setDocToggle,
  selectDoctor,
} from "../../src/slice/LoginPageSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import Select from "@mui/material/Select";
import { useDispatch, useSelector } from "react-redux";
import { Specialities } from "../../components/Doc/Notes";

import { useAddDoctorMutation } from "../../src/services/addFeedback";
import {
  verifyUserName,
  verifyUserNumber,
  verifyUserNumberOnBlur,
  verifyUserEmailOnBlur,
  getFormattedNumber,
  verifyString,
  verifyCity,
} from "../../components/formValidateFunctions";
import { PrefixApi } from "../../src/slice/PrefixApi";
import { useDeviceType } from "../../customHooks";
import Cross from "../../assets/svg/cross.svg";

function Form({
  setOpenDoctorForm,
  setLoginInitiated,
  setDoctorDetails,
  doctorDetails,
}) {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  const [userName, setUserName] = useState("");
  const [nameError, setNameError] = useState("");
  const [userNumber, setUserNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [typedCityName, setTypedCityName] = useState("");
  const [cityError, setCityError] = useState("");
  const [state, setState] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [designation, setDesignation] = useState("");
  const [designationError, setDesignationError] = useState("");
  const [submitEnable, setSubmitEnable] = useState(false);
  const [statesList, setStatesList] = useState([]);

  useEffect(() => {
    fetch(`${PrefixApi}core/state/`)
      .then((res) => {
        res.json().then((statesArr) => setStatesList(statesArr));
      })
      .catch((err) => {
        console.log("err", err);
        setLoginInitiated(false);
        setOpenDoctorForm(false);
        setDoctorDetails(null);
      });

    if (doctorDetails) {
      setUserName(doctorDetails?.name);
      setUserNumber(doctorDetails?.phoneNumber);
      setUserEmail(doctorDetails?.email);
      setDesignation(doctorDetails?.designation);
      setState(doctorDetails?.address_line2);
      setSpeciality(doctorDetails?.speciality);
      setTypedCityName(doctorDetails?.typedCityName);
    }
  }, []);

  useEffect(() => {
    if (
      nameError != "" ||
      phoneError != "" ||
      emailError != "" ||
      designationError != "" ||
      cityError != ""
    ) {
      setSubmitEnable(false);
    } else {
      setSubmitEnable(true);
    }
  }, [nameError, phoneError, emailError, designationError, cityError]);

  //HANDEL USERNAME FUNCTON BELOW THIS COMMENT
  const handelUserName = (e) => {
    const newUserName = e.target.value;
    verifyUserName(newUserName, setUserName, setNameError);
  };

  const handeString = (e) => {
    const type = "destination";
    const design = e.target.value;
    verifyString(design, setDesignation, setDesignationError, type);
  };

  const handeStringCity = (e) => {
    const type = "city";
    const city = e.target.value;
    verifyCity(city, setTypedCityName, setCityError, type);
  };

  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userNumber, setPhoneError, "withoutPrefix");
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 1
  const handelPhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(
        newNumber,
        setUserNumber,
        setPhoneError,
        "withoutPrefix"
      );
    } else {
      e.target.value = getFormattedNumber(userNumber);
    }
  };
  //handelemail verification
  const handelUserEmail = (e) => {
    setUserEmail(e.target.value);
    setEmailError("");
  };

  const handleEmailValidationOnBlur = () => {
    verifyUserEmailOnBlur(userEmail, setEmailError);
  };

  const handleChange = (event) => {
    setState(event.target.value);
    setTypedCityName("");
  };

  const doctorSignUpHandler = async (e) => {
    e.preventDefault();
    const body = {
      phoneNumber: userNumber,
    };

    window.userPhoneNumber = userNumber;
    const data = await dispatch(getOtp(body));
    const result = unwrapResult(data);
    dispatch(setVerifyOtpSliderstate(true));

    if (result?.phone_number) {
      const doctorBody = {
        name: userName,
        email: userEmail,
        phonenumber: userNumber,
        usergroup: "DoctorCustomer",
        city: typedCityName,
        address_line2: state,
        speciality,
        designation,
        signup_source: "woltersKluwer",
        signup_url: `${process.env.BASE_URL}/redcliffelabs-in-association-with-wolters-kluwer`,
      };

      setDoctorDetails({ ...doctorBody });
      setOpenDoctorForm(false);
    }
  };

  return (
    <div className={`${styles.docLogin} activeClass mt-2 h_100`}>
      <div
        id="doctor_sign_up_form"
        className={`${styles.formParent} ${styles.mx_auto}`}
      >
        <div>
          {deviceType === "mobile" ? (
            <div className={styles.form_header}>
              <FaChevronLeft
                onClick={() => {
                  setOpenDoctorForm(false);
                }}
                className={styles.cur_pointer}
              />
              <p style={{ color: "#ccc" }} className={styles.cur_pointer}>
                <strong className={styles.text_dark}>Signup</strong>
              </p>
            </div>
          ) : (
            <div className={styles.form_header_desktop}>
              <p style={{ color: "#ccc" }} className={styles.cur_pointer}>
                <strong className={styles.text_dark}>Signup</strong>
              </p>
              <Cross
                onClick={() => {
                  setOpenDoctorForm(false);
                }}
                className={styles.cur_pointer}
              />
            </div>
          )}

          <form onSubmit={doctorSignUpHandler}>
            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>Name*</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={userName}
                onBlur={handelUserName}
                required
                onChange={handelUserName}
                className={styles.form_input}
              />
              <small className={styles.form_error}>{nameError}</small>
            </div>
            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>Mobile number*</label>
              <input
                onBlur={handlePhoneValidationOnBlur}
                onChange={handelPhoneChange}
                type="text"
                placeholder="Enter your mobile number"
                value={userNumber}
                className={styles.form_input}
                required
              />
              <small className={styles.form_error}>{phoneError}</small>
            </div>
            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>Email Id*</label>
              <input
                type="text"
                onChange={handelUserEmail}
                value={userEmail}
                required
                onBlur={handleEmailValidationOnBlur}
                placeholder="Enter your email id"
                className={styles.form_input}
              />
              <small className={styles.form_error}>{emailError}</small>
            </div>
            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>State</label>

              <Select
                className={styles.normal_text}
                value={state}
                onChange={handleChange}
                required
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                <MenuItem value="" selected disabled>
                  <span className={styles.grey}>Select state</span>
                </MenuItem>
                {statesList?.map((val) => {
                  return (
                    <MenuItem
                      className={styles.normal_text}
                      key={val.id}
                      value={val.name}
                    >
                      <span>{val.name}</span>
                    </MenuItem>
                  );
                })}
              </Select>

              <small className={styles.form_error}></small>
            </div>

            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>City</label>
              <input
                onChange={handeStringCity}
                type="text"
                placeholder="Enter your city"
                value={typedCityName}
                className={styles.form_input}
                required
              />
              <small className={styles.form_error}>{cityError}</small>
            </div>

            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>Speciality</label>
              <Select
                className={styles.normal_text}
                value={speciality}
                onChange={(e) => {
                  setSpeciality(e.target.value);
                }}
                displayEmpty
                required
                inputProps={{ "aria-label": "Without label" }}
              >
                <MenuItem value="" selected disabled>
                  <span className={styles.grey}>Select your speciality</span>
                </MenuItem>

                {Specialities.map((specail, index) => {
                  return (
                    <MenuItem
                      className={styles.normal_text}
                      key={index}
                      value={specail}
                    >
                      <span>{specail}</span>
                    </MenuItem>
                  );
                })}
              </Select>
              <small className={styles.form_error}></small>
            </div>
            <div className={styles.form_inputfield}>
              <label className={styles.form_name_text}>Designation</label>
              <input
                type="text"
                required
                value={designation}
                onChange={handeString}
                placeholder="Enter your designation"
                className={styles.form_input}
              />
              <small className={styles.form_error}>{designationError}</small>
            </div>

            <button
              id="water_form1"
              disabled={!submitEnable ? "disabled" : ""}
              className={
                !submitEnable
                  ? `${styles.disabled} ${styles.button_enable}`
                  : styles.button_enable
              }
            >
              {" "}
              Sign Up{" "}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Form;
