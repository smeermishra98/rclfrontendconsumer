import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import { ImCross } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import { getCityList } from "../../src/slice/citySlice";
import styles from "./requestCallback.module.css";
import axios from "axios";
import { useDeviceType } from "../../customHooks";
import { Hash256 } from "../../common/utils";
const RequestCallback = ({
  openDrawer,
  closeDrawer,
  setStarted,
  route,
  sourceUrl,
}) => {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const router = useRouter();
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [userCity, setUserCity] = useState("");
  const [displayCityList, setDisplayList] = useState(true);
  const [msgTrue, setMsgTrue] = useState("");
  const [requestedBtn, setRequestedBtn] = useState(false);
  const [nameError, setNameError] = useState("");
  // let time = new Date();
  const [time] = useState(new Date());

  useEffect(() => {
    dispatch(getCityList());
  }, []);

  let citiesObj = useSelector((state) => state.city.navCities);
  const userDetails = useSelector((state) => state.loginPageSlice);
  let cities = citiesObj?.cities ?? [];
  const handelName = (e) => {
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

  const handelPhoneNumber = (e) => {
    setNumber(e.target.value);
    setPhoneError("");

    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setPhoneError("");
    } else if (!e.target.value.match(phoneno) || parseInt(number[0]) < 6) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const setInputCity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 320,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 2,
    padding: "30px 0px",
  };
  const generateLeadForm = async (e) => {
    e.preventDefault();
    const data = {
      body: {
        name: name,
        phone_no: number,
        city: userCity,
        message: "",
        source: deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web",
        url: `https://redcliffelabs.com${router.asPath}`,
        delay: true,
      },
    };

    axios
      .post(
        `${process.env.GENERATE_LEAD}generate-lead-by-user/`,

        data.body
      )
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
    window.dataLayer = window.dataLayer || [];

    await Hash256(number).then((hash) =>
      window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
    );
    gtag("event", "recommendation", {
      eventAction: `get_started_lead_form_tap`,
      eventLabel: `https://redcliffelabs.com${route}
      }`,
    });
    setStarted(false);
    setName("");
    setNumber("");
    dataLayer &&
      gtag("event", "get_continue_tap", {
        screen_name: "Recommendation",
        source: sourceUrl,
        eventAction: `${getUserAgent(window.navigator.userAgent)}`,
      });
  };

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  return (
    <Modal
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      open={openDrawer}
      // onClose={closeDrawer}
    >
      <Box sx={style}>
        <div className={styles.drowerDiv}>
          <form onSubmit={(e) => generateLeadForm(e)}>
            <div
              className={styles.crossIcon}
              onClick={() => {
                closeDrawer(),
                  gtag("event", "recommendation", {
                    eventAction: `Get Started`,
                    eventLabel: `https://redcliffelabs.com${route}
                    }`,
                  });
                gtag("event", "lead_form_cross_tap", {
                  screen_name: "Recommendation",
                  time_spent: (new Date() - time) / 1000,
                  source: sourceUrl,
                });
              }}
            >
              <ImCross style={{ fontSize: 10 }} />
            </div>
            <h1> Help us know you better 🙂</h1>
            <div>
              <input
                required
                placeholder="Enter Name"
                value={name}
                onChange={(e) => handelName(e)}
                type="text"
              />
            </div>
            <div>
              <input
                placeholder="Enter Phone number"
                required
                type="number"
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
                onChange={(e) => setUserCity(e.target.value)}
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
              {userCity !== "" && cities
                ? cities
                    .filter((name) => {
                      if (userCity == "") {
                        return name;
                      } else if (
                        name.toLowerCase().includes(userCity.toLowerCase())
                      ) {
                        return name;
                      }
                    })
                    .map((values, index) => {
                      if (index < 2) {
                        return (
                          <>
                            <div
                              onClick={() => setInputCity(values)}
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
                    })
                : null}
            </div>

            <button
              type="submit"
              disabled={nameError || phoneError ? "disabled" : null}
              style={{ opacity: nameError || phoneError ? 0.6 : 1 }}
            >
              Continue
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

export default RequestCallback;
