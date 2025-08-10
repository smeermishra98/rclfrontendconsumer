import { React, useState, useEffect } from "react";
import * as styles from "./../WhyUs/WhyUs.module.css";
import * as styles1 from "./../OurSpecialities/OurSpecialities.module.css";
import styles2 from "./ContactUs.module.css";
// import  from "next/";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaUserCircle, FaMapPin } from "react-icons/fa";
import { generateLead } from "../../src/slice/HomePageSlice";
import { useSelector, useDispatch } from "react-redux";
import NumberFormat from "react-number-format";
import { useDeviceType } from "../../customHooks";
import { useRouter } from 'next/router';

const ContactUs = () => {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const router = useRouter();
  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [userCity, setUserCity] = useState("");
  const [displayCityList, setDisplayList] = useState(true);
  const [mobileErr, setMobileErr] = useState("");
  const [successMsg, setSuccessMsg] = useState(false);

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


  const setInputcity = (val) => {
    setUserCity(val);
    setDisplayList(false);
  };
  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleCityChange = (e) => {
    setUserCity(e.target.value);
  };

  const handleLeadGenerateSubmit = (e) => {
    e.preventDefault();
    const data = {
      body: {
        name: name,
        phone_no: number,
        optin: optIn,
        city: userCity,
        message: "",
        source: deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web",
        url: `https://redcliffelabs.com${router.asPath}`,
      },
    };
    if (mobileErr == "" && number != "") {
      dispatch(generateLead(data));
      setName("");
      setNumber("");
      setOptIn(false);
      setUserCity("");
      setMobileErr("");
      setSuccessMsg(true);
      setTimeout(() => {
        setSuccessMsg(false);
      }, 3000);
    }
  };

  const validatePhoneNumber = (value) => {
    let phoneno = /[^\d]/g;
    if (value == "") {
      setMobileErr("");
    } else if (
      value.match(phoneno) ||
      parseInt(value[0]) < 6 ||
      value.length < 10
    ) {
      setMobileErr("Enter a valid number");
    } else {
      setMobileErr("");
    }
  };

  const handleMobileChange = (value) => {
    setNumber(value);
  };



  return (
    <div style={{ marginBottom: "0" }} className={styles1.parentContainer}>
      <div className={styles.container}>
        <div className={styles.dflex}>
          <div className={styles.left}>
            <div className={styles.heading}>Contact Us</div>
            <div className={styles.subHeading}>
              To know more about Redcliffe Labs or our Diagnostic Centre, please
              get in touch with our dedicated customer care team. Our team is
              available 7 days a week to assist you with your queries.
            </div>
            <hr style={{ marginTop: "2rem" }} />
            <div className={styles.subHeading}>
              <div>
                <div>Contact Us:</div>{" "}
                <a href="tel:+91898 898 8787">898 898 8787</a>
              </div>
              <div>
                <div>Email:</div>
                <a href="mailto:care@redcliffelabs.com">
                  care@redcliffelabs.com
                </a>
              </div>
              <div>
                <div className={styles2.mobMargin}>Address:</div>H 55 Electronic
                City, Sector 63, Noida, Uttar Pradesh - 201301
              </div>
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles2.form}>
              <h1>Get In Touch With Us</h1>
              <h4>Feel Free to Connect With Us For Any Queries</h4>
              <form action="generateLead" onSubmit={handleLeadGenerateSubmit}>
                <div className={styles2.inputDiv}>
                  <FaUserCircle />
                  <input
                    value={name}
                    onChange={handleName}
                    type="text"
                    placeholder="Enter Name"
                    maxLength={30}
                  />
                </div>
                <br />
                <div className={styles2.inputDiv}>
                  <span>+91</span>
                  <NumberFormat
                    value={number}
                    placeholder="Your Phone Number"
                    onValueChange={(values) => {
                      const { formattedValue, value } = values;
                      handleMobileChange(value);
                      validatePhoneNumber(value);
                    }}
                    format="### ### ####"
                  />
                </div>
                <span className={styles2.errMsg}>{mobileErr}</span>
                <br />
                <div className={styles2.inputDiv}>
                  <FaMapPin />
                  <input
                    type="text"
                    placeholder="Enter City"
                    onChange={handleCityChange}
                    value={userCity}
                  />
                </div>

                <div
                  className={
                    userCity !== ""
                      ? `${styles2.cityList} `
                      : `${styles2.displayNone}`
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
                                  onClick={() => setInputcity(values)}
                                  key={index}
                                  className={
                                    displayCityList
                                      ? `${styles2.cityListVal}`
                                      : `${styles2.displayNone}`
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

                <div className={styles2.inputDivCheckbox}>
                  <input
                    value={optIn}
                    onChange={(e) => {
                      setOptIn(!optIn);
                    }}
                    checked={optIn}
                    type="checkbox"
                    placeholder=""
                  />
                  <IoLogoWhatsapp />{" "}
                  <div className={styles2.waUpdate}>
                    Opt-in for WhatsApp updates
                  </div>
                </div>

                {successMsg ? (
                  <span
                    style={{
                      color: "green",
                      fontSize: "1.4rem",
                      fontWeight: "600",
                    }}
                  >
                    Your form has been submitted successfully!
                  </span>
                ) : null}

                <button
                  type="submit"
                  disabled={mobileErr !== ""}
                  className="btn btn-primary text_white w_90 normal_text"
                  style={{ marginTop: "1rem" }}
                >
                  SUBMIT
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
