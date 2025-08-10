import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateLead } from "../../src/slice/HomePageSlice";
import styles from "./modal.module.css";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { ImCross } from "react-icons/im";
import { fetchCityCore } from "../../src/slice/packageSlice";
import { useDeviceType } from "../../customHooks";
import getFilteredCities from "../../shared/utils/getFilteredCities";
const CallBackModal = ({ callbackDrawer, closecallbackDrawer, imaging, imagingCity }) => {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  let allCities = useSelector((state) => state.packageSlice.citiesCore);
  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setName(userDetails?.useProfile?.profile?.fullname);
      setNumber(userDetails?.useProfile?.profile?.phonenumber);
    } else {
      setName("");
      setNumber("");
    }
  }, [userDetails]);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [nameError, setNameError] = useState("");
  const [filteredCity, setFilteredCity] = useState([]);
  const [userCity, setUserCity] = useState("");
  const [displayCityList, setDisplayList] = useState(true);
  const [msgTrue, setMsgTrue] = useState("");
  const [requestedBtn, setRequestedBtn] = useState(false);
  const [sanitized, setSanitizedNumber] = useState("");

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  useEffect(() => {
    !allCities?.length && dispatch(fetchCityCore());
    setUserCity(imagingCity);
    setInputcity(imagingCity);
  }, []);

  useEffect(() => {

    if ( allCities && allCities.length > 0) {
      const cityExtract = allCities.map((item) => item.display_name);
      setFilteredCity(cityExtract);
    }
  }, [allCities]);

  const generateLeadForm = (e) => {
    e.preventDefault();
    let phone = "";

    if (
      sanitized.startsWith("+91") ||
      sanitized.startsWith("0") ||
      sanitized.startsWith("00") ||
      sanitized.startsWith("91")
    ) {
      phone = sanitized.substring(sanitized.length - 10);
    } else {
      phone = sanitized;
    }

    const data = {
      body: {
        name: name,
        phone_no: phone || number,
        city: userCity,
        message: "",
        source: imaging ? "Imaging" : "inactive_city",
        url: window.location.href,
      },
    };

    dispatch(generateLead(data));
    setName("");
    setNumber("");
    setUserCity("");
    // closecallbackDrawer();

    if (callbackDrawer === false) {
      setMsgTrue("");
    } else if (name && number) {
      setMsgTrue("Your request has been submitted successfully");
      if(imaging) {
        setTimeout(() => {
          setMsgTrue("");
          closecallbackDrawer();
        }, 2000);
      }
    } else {
      setMsgTrue("");
    }
  };

  const handeName = (e) => {
    setName(e.target.value);
    setNameError("");

    const regex = /^[a-zA-Z\s]+$/g;
    if (e.target.value == "") {
      setNameError("");
    } else if (!e.target.value.match(regex)) {
      setNameError("Enter a valid name");
    } else {
      setNameError("");
    }
  };

  const mobileNumberSanitizer = (e) => {
    let val = e.target.value;
    if (/\s/g.test(val)) {
      val = val.replace(/[\s.]+/g, "");
    }
    let numberVerificationMessage =
      /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/;
    if (val.match(numberVerificationMessage)) {
      return val;
    }

    return "";
  };

  const handelPhoneNumber = (e) => {
    const sanitizedNumber = mobileNumberSanitizer(e);
    setSanitizedNumber(sanitizedNumber);
    setNumber(e.target.value);
    setPhoneError("");
    // let phoneno = /^\d{10}$/
    if (sanitizedNumber !== "") {
      setPhoneError("");
    } else if (sanitizedNumber === "") {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: deviceType === "desktop" ? 400 : 300,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <Modal
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      open={callbackDrawer}
      onClose={closecallbackDrawer}
      // onOpen={opencallbackDrawer}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <div className={styles.drowerDiv}>
          <form
            onSubmit={(e) => generateLeadForm(e)}
            className={styles.formContainer}
          >
            <div className={styles.crossIcon} onClick={closecallbackDrawer}>
              <ImCross />
            </div>
            <h3>Request callback</h3>
            <div>
              <input
                required
                placeholder="Enter Name"
                value={name}
                onChange={handeName}
                type="text"
              />
            </div>
            <span className={styles.formError}>{nameError}</span>
            <div>
              <input
                placeholder="Enter Phone number"
                required
                type="text"
                value={number}
                onChange={handelPhoneNumber}
              />
            </div>
            <span className={styles.formError}>{phoneError}</span>
            <div>
              <input
                required
                placeholder="Enter City*"
                type="text"
                value={userCity}
                onChange={(e) => {
                  setUserCity(e.target.value);
                  setDisplayList(true);
                }}
              />
            </div>

            <div
              className={
                userCity !== ""
                  ? `${styles.cityList} `
                  : `${styles.displayNone}`
              }
              id="cityList"
            >
              {userCity !== "" && filteredCity
                ? getFilteredCities(userCity, filteredCity).map(
                    (values, index) => {
                      if (index < 2) {
                        return (
                          <>
                            <div
                              onClick={() => setInputcity(values)}
                              key={index}
                              className={
                                displayCityList
                                  ? `${styles.cityListVal}`
                                  : `${styles.displayNone}`
                              }
                            >
                              <span>{values}</span>
                            </div>
                          </>
                        );
                      }
                    }
                  )
                : null}
            </div>

            <button
              type="submit"
              disabled={nameError || phoneError ? true : false}
              style={{ opacity: nameError || phoneError ? 0.6 : 1 }}
            >
              Request Callback
            </button>
            <br />
            <div className={styles.successMsgDiv}>
              <span style={{ color: "green", fontSize: "1.5rem" }}>
                {msgTrue}
                {requestedBtn}
              </span>
            </div>
          </form>
        </div>
      </Box>
    </Modal>
  );
};

CallBackModal.defaultProps = {
  imaging: false,
  imagingCity: ""
}

export default CallBackModal;
