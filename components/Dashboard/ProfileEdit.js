import React, { useEffect, useState } from "react";
import Image from "next/image";
import { getUserProfile } from "../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import styles from "./ProfileEdit.module.css";
import { useDeviceType } from "../../customHooks";
import { Select } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import {
  verifyUserName,
  verifyUserEmailOnBlur,
} from "../../shared/utils/validationFunctions";
import AlertSnackbar from "../CartV2/AlertSnackbar/AlertSnackbar";
import axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";

const genders = [
  {
    id: 1,
    name: "Male",
  },
  {
    id: 2,
    name: "Female",
  },
];

const ProfileEdit = () => {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const router = useRouter();
  const { useProfile } = useSelector((state) => state.loginPageSlice);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [customerPhonenumber, setCustomerPhonenumber] = useState("");
  const [errorAgeMessage, setAgeErrorMessage] = useState("");
  const [customer_Email, setCustomer_Email] = useState("");
  const [emailError, setEmailError] = useState("");
  const [errorNameMessage, setNameErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
      token: user?.token,
    };
    if (user?.token && !useProfile.profile) {
      dispatch(getUserProfile(data));
    }
  }, []);

  const handleMobileBackClick = () => {
    router.back();
  };

  const handelUserName = (e) => {
    const name = e.target.value;
    verifyUserName(name, setName, setNameErrorMessage);
  };

  const handleAge = (e) => {
    setAge(e.target.value);
    const characterRegex = /^\d+$/;
    if (e.target.value == "") {
      setAgeErrorMessage("");
    } else if (!e.target.value.match(characterRegex)) {
      setAgeErrorMessage("Please Enter Age Between 5 To 99");
    } else if (parseInt(e.target.value) < 5 || parseInt(e.target.value) > 99) {
      setAgeErrorMessage("Please Enter Age Between 5 To 99");
    } else {
      setAgeErrorMessage("");
    }
  };

  const handelUserEmail = (e) => {
    setCustomer_Email(e.target.value);
    setEmailError("");
  };

  const handleEmailValidationOnBlur = () => {
    verifyUserEmailOnBlur(customer_Email, setEmailError);
  };

  const handleCancelClick = () => {
    router.back();
  };

  useEffect(() => {
    setName(useProfile?.profile?.fullname);
    setCustomer_Email(useProfile?.profile?.email);
    setAge(useProfile?.profile?.age);
    setGender(
      useProfile?.profile?.gender ? useProfile?.profile?.gender : "Male"
    );
    setCustomerPhonenumber(useProfile?.profile?.phonenumber);
  }, [useProfile]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const route = () => {
      router.push("/dashboard/userprofile");
    };
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      body: {
        age: age,
        email: customer_Email,
        fullname: name,
        designation: gender === "Male" ? "Mr" : "Ms",
        gender: gender,
      },
      num: customerPhonenumber,
    };
    if (!emailError && !errorAgeMessage && !errorNameMessage) {
      //  await dispatch(updateProfile(data));
      axios
        .put(`${PrefixApi}auth/users/${data?.num}/`, data.body, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${data?.token}`,
          },
        })
        .then((res) => {
          let data2 = {
            token: data?.token,
          };
          dispatch(getUserProfile(data2));
          setSuccessMessage("Your profile has been successfully updated!");
          setTimeout(() => {
            route();
          }, 2000);
        })
        .catch((err) => {
          setSuccessMessage(err.message);
        });
    }
  };

  return (
    <div className={styles.up_topContainer}>
      {deviceType === "mobile" ? (
        <div className={styles.up_navi}>
          <Image
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/1af8e319-9c25-43e5-aed7-a53609a59dc4.png"
            width={24}
            height={24}
            onClick={handleMobileBackClick}
          />
          <p className={styles.up_naviPara}>Edit Profile</p>
        </div>
      ) : (
        <div className={styles.useRdetailsHeading}>Edit Profile</div>
      )}

      <div className={`${styles.profile}`}>
        <div>
          <form onSubmit={handleUpdateProfile}>
            <div className={`${styles.useRdetails}`}>
              <div className={styles.profile_container}>
                <label className={styles.profile_name_text}>Full Name</label>
                <div className={styles.profilename_box}>
                  <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={handelUserName}
                    onBlur={handelUserName}
                    required
                    maxLength={50}
                    className={styles.inputField}
                  />
                </div>
                <span className={styles.profile_error_message}>
                  {errorNameMessage}
                </span>
              </div>
              <div className={styles.profile_gender_container}>
                <div className={styles.aboutUnfilledData}>
                  <label className={styles.profile_name_text}>Gender</label>
                  <Select
                    className={styles.data}
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                    sx={{
                      padding: "0px !important",
                      fontSize: "15px ",
                    }}
                  >
                    {genders?.map((val) => {
                      return (
                        <MenuItem
                          className="normal_text"
                          key={val.id}
                          value={val.name}
                          sx={{ fontSize: "14px !important" }}
                        >
                          <span style={{ textTransform: "capitalize" }}>
                            {val.name}
                          </span>
                        </MenuItem>
                      );
                    })}
                  </Select>
                </div>

                <div className={styles.profile_container2}>
                  <label className={styles.profile_name_text}>Age</label>
                  <div className={styles.profilename_box}>
                    <input
                      type="text"
                      placeholder="Enter Your Age"
                      onChange={handleAge}
                      value={age}
                      required
                      className={styles.inputField_age}
                    />
                  </div>
                  <span className={styles.profile_error_message}>
                    {errorAgeMessage}
                  </span>
                </div>
              </div>

              <div className={styles.profile_container}>
                <label className={styles.profile_name_text}>
                  Mobile number
                </label>
                <div className={styles.profilename_box}>
                  <input
                    disabled={true}
                    type="number"
                    placeholder="Enter Your Mobile Number"
                    value={customerPhonenumber}
                    className={styles.inputField_number}
                  />
                </div>
              </div>
              <div className={styles.profile_container}>
                <label className={styles.profile_name_text}>Email Id</label>
                <div className={styles.profilename_box}>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={customer_Email}
                    required
                    onChange={handelUserEmail}
                    onBlur={handleEmailValidationOnBlur}
                    placeholder="Enter Your Email Id"
                  />
                </div>
                <span className={styles.profile_error_message}>
                  {emailError}
                </span>
              </div>

              <div className={styles.profile_button_container}>
                <div className={styles.up_EditBtnContainer}>
                  <button
                    onClick={handleCancelClick}
                    type="button"
                    className={styles.btnCancle}
                  >
                    Cancel
                  </button>
                  <button type="submit" className={styles.btnSave}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
        <AlertSnackbar
          message={successMessage}
          setMessage={setSuccessMessage}
          autoHideTime={3000}
        />
      </div>
    </div>
  );
};

export default ProfileEdit;
