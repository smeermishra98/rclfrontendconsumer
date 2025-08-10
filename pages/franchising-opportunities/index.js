import Head from "next/head";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { useFrenchiseLeadMutation } from "../../src/services/verifyUserApi";
import styles from "./franchising.module.css";
// import FranchiseForm from "../../components/FranchiseForm";
// import ContactUsNew from "../../components/ContactUsNew/ContactUsNew";
import { FaMapPin, FaUserCircle } from "react-icons/fa";
import 'react-responsive-modal/styles.css';
import { Modal } from "react-responsive-modal";
import 'react-responsive-modal/styles.css';
// import { iteratorSymbol } from "immer/dist/internal";

const Index = (props) => {
  const [open, setOpen] = useState(false);
  const [userName, setUsername] = useState("");
  const [userMessage, setMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [userPhone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [userCity, setUserCity] = useState("");
  const [disable, setDisable] = useState(true);
  const [success, setSuccess] = useState("");
  const [displayCityList, setDisplay] = useState(true);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  ///handel frenchise submit

  const cities = useSelector((state) => state.city);
  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setUsername(userDetails?.useProfile?.profile?.fullname);
      setPhone(userDetails?.useProfile?.profile?.phonenumber);
      //setEmail(userDetails?.useProfile?.profile?.email)
    } else {
      setUsername("");
      setPhone("");
      //setEmail("")
    }
  }, [userDetails]);

  const [frenchiseLead] = useFrenchiseLeadMutation();


  const { navCities } = cities;
  const handelFranchiseForm = (e) => {
    e.preventDefault();
    const frenchiseBody = {
      name: userName,
      mobile: userPhone,
      city_name: userCity,
      message: userMessage !== "" ? userMessage : "For Partnership Enquiry",
      url: "https://redcliffelabs.com/franchising-opportunities",
    };
    frenchiseLead(frenchiseBody);
    setUsername("");
    setPhone("");
    setUserCity("");
    setMessage("");
    setSuccess("Your form has been submitted successfully");
    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  //handelPhonechange
  const handelPhoneChange = (e) => {
    setPhone(e.target.value);
    setPhoneError("");
  };

  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (
      !userPhone.match(phoneno) ||
      parseInt(userPhone[0]) < 6 ||
      userPhone.length < 10
    ) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  useEffect(() => {
    if (
      userName == "" ||
      userCity == "" ||
      userPhone == "" ||
      nameError != "" ||
      phoneError != ""
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }

  }, [userName, userCity, userPhone, nameError, phoneError]);

  const handelUserName = (e) => {
    // setshowPopUp()
    setUsername(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameError("");
    if (!e.target.value.match(characterRegex)) {
      setNameError("invalid user name");
    }
    if (e.target.value == "") {
      setNameError("");
    }
  };

  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    setDisplay(true);
  };

  return (
    <div>
      <Head>
        <title>
          Franchising Opportunities: Join Now to Become our Diagnostic Partner -
          Redcliffe Labs
        </title>
        <meta
          name="description"
          content="Embrace success as a Redcliffe Labs Diagnostic Partner. Join us in revolutionizing healthcare. Unlock franchising opportunities today!"
        />
        {/* OG Metas */}
        <meta property="og:url" content={"https://redcliffelabs.com/franchising-opportunities"} />
        <meta property="og:type" content={"Diagnostic Centre"} />
        <meta property="og:image" content={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"} />
        <meta
          property="og:title"
          content={"Franchising Opportunities: Join Now to Become our Diagnostic Partner - Redcliffe Labs"}
        />
        <meta property="og:site_name" content={"Redcliffe Labs"} />
        <meta
          property="og:description"
          content={"Embrace success as a Redcliffe Labs Diagnostic Partner. Join us in revolutionizing healthcare. Unlock franchising opportunities today!"}
        />
        {/* twitter metas */}
        <meta name="twitter:card" content={"summary"} />
        <meta name="twitter:site_name" content={"Redcliffe Labs"} />
        <meta
          name="twitter:title"
          content={"Franchising Opportunities: Join Now to Become our Diagnostic Partner - Redcliffe Labs"}
        />
        <meta
          name="twitter:description"
          content={"Embrace success as a Redcliffe Labs Diagnostic Partner. Join us in revolutionizing healthcare. Unlock franchising opportunities today!"}
        />
        <meta name="twitter:image" content={"https://staticcdn.redcliffelabs.com/media/gallary-file/None/226e8f94-c63a-404c-bce8-dff38b7966af.jpeg"} />
      </Head>

      <Header />
      <div className={styles.franchise_opprtunity}>
        <div className={styles.franchiseBanner}>
          <div className={styles.frnchiseContainer}>
            <div className={styles.frnLeft}>
              <div className={styles.textContent}>
                <div className={styles.frenchiseForm}>
                  <h1 className={styles.blue_Bold}>
                    <div>Start Your </div>
                    <div>
                      <span className={styles.boldpink}>
                        ENTREPRENEURIAL JOURNEY
                      </span>{" "}
                      With Us
                    </div>
                  </h1>
                  <p className={styles.font2_5}>For Partnership Enquiry</p>
                </div>
                <form
                  className={styles.franchiseForm}
                  onSubmit={handelFranchiseForm}
                  style={{ width: "90%" }}
                >
                  <div className={styles.inputField}>
                    <div className={styles.inputCustom}>
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/dff3a934-4276-4959-98e6-1c42027c37b1.png"
                        alt="number"
                      />
                      <input
                        required
                        onChange={handelPhoneChange}
                        onBlur={() => validatePhoneNumber()}
                        type="text"
                        value={userPhone}
                        maxLength={10}
                        placeholder="Enter Your Mobile Number*"
                      />
                    </div>
                    <span className={styles.error}>{phoneError}</span>
                  </div>
                  <div className={styles.inputField}>
                    <div className={styles.inputCustom}>
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/fb5bc5c9-a577-40c8-99f1-f7d373bd1f77.png"
                        alt="number"
                      />
                      <input
                        onChange={handelUserName}
                        value={userName}
                        required
                        type="text"
                        placeholder="Enter Your Name"
                      />
                    </div>
                    <span className={styles.error}>{nameError}</span>
                  </div>
                  <div className={styles.inputField}>
                    <div className={styles.inputCustom}>
                      <img
                        src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/31d3cc75-7b26-4a10-86f7-b2aac7c0ab76.png"
                        alt="number"
                      />
                      <input
                        onChange={handelCityChange}
                        value={userCity}
                        required
                        type="text"
                        placeholder="Enter City"
                      />
                      {/* <img
                      className={caret"
                      src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/1c11fe35-8e92-4484-bfd2-276ffb413bcc.png"
                      alt="caret"
                    /> */}
                    </div>
                    {displayCityList != "" ? (
                      <div
                        className={
                          userCity && userCity !== ""
                            ? "cityList"
                            : "displayNone"
                        }
                        id="cityList"
                      >
                        {userCity !== "" && navCities && navCities.cities
                          ? navCities.cities
                              .filter((name) => {
                                if (userCity == "") {
                                  return name;
                                } else if (
                                  name
                                    .toLowerCase()
                                    .includes(userCity.toLowerCase())
                                ) {
                                  return name;
                                }
                              })
                              .map((values, index) => {
                                if (index < 2) {
                                  return (
                                    <>
                                      <div
                                        onClick={() => {
                                          setUserCity(values),
                                            setDisplay(false);
                                        }}
                                        key={index}
                                        className={
                                          displayCityList
                                            ? "cityLIstLP"
                                            : "displayNone"
                                        }
                                      >
                                        <span>{values}</span>
                                      </div>

                                      {/* <div
                                className={cityItem"
                                key={index}
                                onClick={() => setCity(filteredName)}
                              >
                                {" "}
                                <span>{filteredName}</span>{" "}
                              </div> */}
                                    </>
                                  );
                                }
                              })
                          : null}
                      </div>
                    ) : null}

                    <span className={styles.error}></span>
                  </div>
                  {/* <div className={`${styles.aboutDesc} ${styles.pl1024}`}> */}
                  <button
                    disabled={disable ? "disabled" : ""}
                    className={
                      disable
                        ? `${styles.disabled} ${styles.frenchiseSubmit}`
                        : `${styles.frenchiseSubmit}`
                    }
                    type="submit"
                  >
                    Get A Call Now
                  </button>
                  <p className={styles.success}>{success}</p>
                </form>
              </div>
            </div>

            <div className={styles.frnRight}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d2be729-6cad-44b7-b3e9-6046779886d0.png"
                alt="banner"
              />
            </div>
          </div>
        </div>

        <section className={styles.diagnosticGame}>
          <div className={styles.chil}>
            <div className={styles.top_Header}>
              <h2>Changing The Diagnostics Game</h2>
              <p>
                We aim to meet our customers & health needs by providing
                complete healthcare services.
              </p>
            </div>
            <div className={styles.main_franchise}>
              <div className={styles.box_fran}>
                <p className={styles.bold}>80+</p>
                <p>Labs</p>
              </div>
              <div
                className={styles.box_fran}
                style={{ background: "#E8ECF8" }}
              >
                <p className={styles.bold}>2000+</p>
                <p>
                  Collection <br />
                  Centers
                </p>
              </div>
              <div
                className={styles.box_fran}
                style={{ background: "#DBF5F9" }}
              >
                <p className={styles.bold}>2.5 Lakh</p>
                <p>Test Daily</p>
              </div>
              <div className={styles.box_fran}>
                <p className={styles.bold}>3600+</p>
                <p>Test Menu</p>
              </div>
              <div
                className={styles.box_fran}
                style={{ background: "#D8EEF9" }}
              >
                <p className={styles.bold}>220+ Cities</p>
                <p>
                  Home Sample <br /> Collection Available
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bluedivContainer}>
          <div className={styles.child_Container}>
            <div className={`${styles.frnLeft} ${styles.diagnosticCON}`}>
              <h3>Partner Opportunities</h3>
              <p>
                Align your passion & talent with the India&apos;s most trusted
                and fastest growing network of pathology labs
              </p>
              <button onClick={onOpenModal}>ENQUIRE NOW</button>
              <div className={styles.franchise_modal_div}>
              
                <Modal
                  classNames={{
                    overlay: "customOverlay",
                    modal: styles.franchise_modal1,
                    root: styles.franchise_modal1_root,
                    
                  }}
                  style={{marginTop:"-110px"}}
                  open={open}
                  onClose={onCloseModal}
                  center
                >
                  <div className={styles.franchiseForm}>
                    <form onSubmit={handelFranchiseForm}>
                      <div className={styles.form_div}>
                        <h2
                          style={{
                            fontSize: "3rem",
                            margin: "2rem",
                            color: "#707070",
                          }}
                          className={styles.ForMargin}
                        >
                          {" "}
                          Get In Touch With Us{" "}
                        </h2>
                        <p className={`${styles.para1} ${styles.ForMargin}`}>
                          {" "}
                          Feel Free to Connect With Us For Any Queries{" "}
                        </p>

                        <div>
                          <div
                            className={`${styles.form_input} ${styles.ForMargin}`}
                          >
                            <span className={styles.userIcon}>
                              <FaUserCircle />
                            </span>
                            <div className={styles.inputDiv}>
                              <input
                                type="text"
                                required
                                placeholder="Enter Name"
                                onChange={handelUserName}
                                value={userName}
                              />
                            </div>
                          </div>
                          <span className={styles.FormError}>{nameError}</span>
                        </div>

                        <div>
                          <div
                            className={`${styles.form_input} ${styles.numBox} ${styles.ForMargin}`}
                          >
                            <span className={styles.numIcon}>+91</span>
                            <div className={styles.inputDiv}>
                              <input
                                type="text"
                                placeholder="Enter Phone Number"
                                onChange={handelPhoneChange}
                                onBlur={() => validatePhoneNumber()}
                                required=""
                                value={userPhone}
                              />
                            </div>
                          </div>
                          <span className={styles.FormError}>{phoneError}</span>
                        </div>

                        <div
                          className={`${styles.citySelect} {$ForMargin}`}
                          style={{ padding: "0", marginBottom: "0px" }}
                        >
                          <span className={styles.locIcon}>
                            {" "}
                            <FaMapPin />{" "}
                          </span>
                          <div className={styles.inputDiv}>
                            <input
                              type="text"
                              required
                              placeholder="Enter City"
                              onChange={handelCityChange}
                              value={userCity}
                              style={{ border: "none" }}
                              className={styles.padl10}
                            />
                          </div>
                        </div>
                        <div style={{ position: "relative" }}>
                          {displayCityList != "" ? (
                            <div
                              className={
                                userCity && userCity !== ""
                                  ? "cityList"
                                  : "displayNone"
                              }
                              id="cityList"
                            >
                              {userCity !== "" && navCities && navCities.cities
                                ? navCities.cities
                                    .filter((name) => {
                                      if (userCity == "") {
                                        return name;
                                      } else if (
                                        name
                                          .toLowerCase()
                                          .includes(userCity.toLowerCase())
                                      ) {
                                        return name;
                                      }
                                    })
                                    .map((values, index) => {
                                      if (index < 2) {
                                        return (
                                          <>
                                            <div
                                              onClick={() => {
                                                setUserCity(values),
                                                  setDisplay(false);
                                              }}
                                              key={index}
                                              className={
                                                displayCityList
                                                  ? "cityLIstLP"
                                                  : "displayNone"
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
                          ) : null}
                        </div>

                        <div>
                          <textarea
                            placeholder="Type your message here*"
                            value={userMessage}
                            required
                            onChange={(e) => setMessage(e.target.value)}
                          ></textarea>
                        </div>

                        {success ? (
                          <span className={styles.success}>
                            Your form has been submitted successfully!
                          </span>
                        ) : null}
                        <button
                          type="submit"
                          disabled={nameError ? "disabled" : ""}
                          className={nameError ? "disabled" : ""}
                        >
                          SUBMIT
                        </button>
                      </div>
                    </form>
                  </div>
                </Modal>
              </div>
            </div>
            <div className={styles.frnRight}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c4255ff8-4a02-4e27-a492-02d0cce8b0cc.png"
                alt="plane"
              />
            </div>
          </div>
        </section>

        <section className={styles.cardsForFrenchise}>
          <div className={styles.whypartnerWithus}>
            <h2>Why Partner With Redcliffe Labs</h2>
          </div>
          <div className={styles.partner_testimonial}>
            <div className={styles.partner_card}>
              <div className={styles.contentFrenchise}>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c0a42956-dd20-445f-bb16-a9b20ff9aba0.png"
                  alt="test"
                />
                <h3>Business Setup</h3>
                <p>
                  Accelerate your business with improved sales, profits and
                  enhanced customer base.
                </p>
              </div>
            </div>

            <div className={styles.partner_card}>
              <div className={styles.contentFrenchise}>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f0a18994-c16e-46f6-bf38-024427a23664.png"
                  alt="test"
                />
                <h3>Channel Team And Sales</h3>
                <p>
                  Increase your business growth by way of qualified leads &
                  smooth operations.
                </p>
              </div>
            </div>

            <div className={styles.partner_card}>
              <div className={styles.contentFrenchise}>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ea355422-dc91-4aa4-94ca-0e900504e2f4.png"
                  alt="test"
                />
                <h3>Branding And Marketing</h3>
                <p>
                  Region-specific marketing campaigns to build brand awareness{" "}
                </p>
              </div>
            </div>

            <div className={styles.partner_card}>
              <div className={styles.contentFrenchise}>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/e7eaf9c1-c282-4991-9cbe-9bab172009d9.png"
                  alt="test"
                />
                <h3>Awareness Program Set Up</h3>
                <p>
                  Build brand equity and increase customer loyalty through
                  personalized awareness programs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* <ContactUsNew
        telNumber="92890 14414"
        email="ccpartner@redcliffelabs.com"
        frenchise={true}
      /> */}
        <div className={styles.frenchiseBannerNew}>
          <div className={styles.contactUsdiv1}>
            <div className={styles.underdiv1}>
              <h2>Contact Us</h2>
              <div className={styles.contactdetails}>
                <div>
                  <div className={styles.contactIconsDiv}>
                    <span className={styles.phone}>Phone Number:</span>
                    <a
                      className={`${styles.A_tag} ${styles.phone_1} ${styles.spa}`}
                      href="tel:+9192890 14414"
                    >
                      92890 14414
                    </a>
                  </div>
                  <div className={styles.contactIconsDiv}>
                    <span className={styles.phone}>Email:</span>
                    <a
                      className={`${styles.A_tag} ${styles.phone_1} ${styles.spa2}`}
                      href="mailto:ccpartner@redcliffelabs.com"
                    >
                      ccpartner@redcliffelabs.com
                    </a>
                  </div>
                  <div className={styles.contactIconsDiv}>
                    <span className={styles.phone}> Address:</span>
                    <span
                      className={`${styles.A_tag} ${styles.phone_1} ${styles.spa3}`}
                    >
                      H55 , Electronic City, Noida, Uttar Pradesh 201301
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactUsdiv2}>
            <div className={styles.frenchiseImg}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/9e49f95a-b023-4727-aff1-f4936dbb7805.png"
                alt="banner"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
export default Index;
