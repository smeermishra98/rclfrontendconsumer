import Head from "next/head";
import React, { useState, useEffect } from "react";
import styles from "./corporate.module.css";
import Header from "../../components/Header";
// import Footer from "../../components/Footer";
import { useAddCallMutation } from "../../src/services/addFeedback";
import { useSelector } from "react-redux";
import { Modal } from "react-responsive-modal";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
} from "react-icons/fa";
import { GrMail } from "react-icons/gr";
import { FiPhone, FiMail } from "react-icons/fi";
import { useDeviceType } from "../../customHooks";
// import { iteratorSymbol } from "immer/dist/internal";

const Index = (props) => {
  const deviceType = useDeviceType();
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [addCall] = useAddCallMutation();
  const [emailError, setEmailError] = useState("");
  const [buttonDisable, setButtonDisable] = useState(true);
  const [messageName, setMessageName] = useState("");
  const [messageTel, setMessageTel] = useState("");
  const [tel, setTel] = useState("");
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const [cityNameError, setCityNameError] = useState("");
  const [message, setMessage] = useState("");


  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setName(userDetails?.useProfile?.profile?.fullname);
      setTel(userDetails?.useProfile?.profile?.phonenumber);
      setEmail(userDetails?.useProfile?.profile?.email);
    } else {
      setName("");
      setTel("");
      setEmail("");
    }
  }, [userDetails]);

  const emailValidation = (e) => {
    setEmail(e.target.value);

    const regex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    if (e.target.value.match(regex)) {
      setEmailError("");
    } else {

      setEmailError("invalid email");
    }
  };

  const handleCompanyName = (e) => {
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;

    if (!e.target.value.match(characterRegex)) {
      setCityNameError("Enter Character only");
      // setButtonDisable(true);

    }
    if (e.target.value != "" && e.target.value.match(characterRegex)) {
      setCityNameError("");
      // setButtonDisable(false);
    }
    if (e.target.value == "") {
      setCityNameError("");
      // setButtonDisable(true);
    }
    setCompany(e.target.value);
  };
  /////////////
  const handleSubmit = (e) => {

    e.preventDefault();
    const body = {
      name,
      phone_no: tel,
      source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
      email: `${email}`,
      city: `${company}`,
      message: `${text}`,
      url: `https://redcliffelabs.com/corporate-tieups`,
    };

    if (body.phone_no.length < 10 || body.phone_no.length > 11) {

      setMessageTel("Enter 10 Digit Mobile Number");
    } else {
      addCall(body);
      setMessageTel("");
      setMessageName("");
      setName("");
      setTel("");
      setCompany("");
      setEmail("");
      setText("");
      setMessage("Your form has been submitted successfully!");
      setTimeout(() => {
        setMessage("");
      }, 5000);
    }
  };

  const handleNameChange = (e) => {
    // const regex = /\d/;
    const regex = /^[a-zA-Z\s]+$/g;


    if (regex.test(e.target.value)) {


      setButtonDisable(true);
      // setValue("#"+validator.trim(e.target.value)+"#")
      setMessageName("Please Enter Character Only");
    } else if (!regex.test(e.target.value)) {

      if (e.target.value !== "") {
        setButtonDisable(false);
        setMessageName("Enter Character only");
      } else {
        setMessageName("");
      }
    } else {
      setButtonDisable(false);
      setMessageName("");
    }

    setName(e.target.value);
  };

  const handleTelChange = (e) => {
    const whitespace = / /g;
    // const whitespace = /^((\+){1}91){1}[1-9]{1}[0-9]{9}$/;
    // const whitespace = ^[7-9][0-9]{9}$;


    e.preventDefault();

    if (
      isNaN(e.target.value) ||
      whitespace.test(e.target.value) ||
      e.target.value.length > 11 ||
      e.target.value[0] == 1 ||
      e.target.value[0] == 2 ||
      e.target.value[0] == 3 ||
      e.target.value[0] == 4 ||
      e.target.value[0] == 5
    ) {
      //  if(whitespace.test(e.target.value))
      setButtonDisable(true);
      setMessageTel("Enter 10 Digit Mobile Number");
    } else if (e.target.value[0] == 0) {
      if (
        e.target.value[1] == 1 ||
        e.target.value[1] == 2 ||
        e.target.value[1] == 3 ||
        e.target.value[1] == 4 ||
        e.target.value[1] == 5 ||
        e.target.value.length !== 11
      ) {
        setButtonDisable(true);
        setMessageTel("Enter 11 Digit Mobile Number");
      } else {
        setButtonDisable(false);
        setMessageTel("");
      }
    } else if (e.target.value[0] == "+" || e.target.value[0] == "-") {
      setButtonDisable(true);
      setMessageTel("Enter Only Mobile Number");
    } else if (e.target.value[0] !== 0) {
      if (
        e.target.value[0] == 1 ||
        e.target.value[0] == 2 ||
        e.target.value[0] == 3 ||
        e.target.value[0] == 4 ||
        e.target.value[0] == 5 ||
        e.target.value.length !== 10
      ) {
        setButtonDisable(true);
        setMessageTel("Enter 10 Digit Mobile Number");
      } else {
        setButtonDisable(false);
        setMessageTel("");
      }
    } else if (!isNaN(e.target.value)) {
      setButtonDisable(false);
      setMessageTel("");
    }
    setTel(e.target.value);
  };

  return (
    <div>
      <Head>
        <title>
          Corporate Tieups: Top - Notch consistent Laboratory Services at your
          Doorstep.
        </title>
        <meta
          name="description"
          content="Redcliffe Labs is an accredited advanced diagnostic laboratory that aims at providing top-notch consistent and accurate laboratory services with modern technology and equipment all-inclusive of logistics management and looking for corporate tieups."
        />
      </Head>

      <Header />

      <div>
        <div className={`${styles.corporateImg} ${styles.corporateImg2}`}>
          <div className={styles.topSection}>
            <div className={styles.corporate_leftSide}>
              <div className={styles.coroHead}>
                <span className={styles.corporateHeadingBlue}>
                  LOOKING FOR{" "}
                </span>
                <h1 className={styles.corporateHeadingPink}>
                  CORPORATE TIE - UP
                </h1>
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/05740976-e7cb-4cd8-974b-ecb93b18939a.webp"
                  className={styles.spImg}
                  width={140}
                  height={48}
                />
              </div>

              <div className={styles.corporate_cards}>
                <div
                  className={styles.card_corporateMain}
                  onClick={onOpenModal}
                >
                  <img
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8b0f0e3b-b931-43d4-b507-dc58798f1934.webp"
                    alt="card1"
                    width={61}
                    height={71}
                  />
                  <span>Annual Health Checkup</span>
                </div>
                <div
                  className={`${styles.card_corporateMain} ${styles.pink}`}
                  onClick={onOpenModal}
                >
                  <img
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69df4136-662a-4549-a67a-3945293d35bd.webp"
                    alt="card2"
                    width={61}
                    height={71}
                  />
                  <span>Pre Employment Health Check up</span>
                </div>
                <div
                  className={styles.card_corporateMain}
                  onClick={onOpenModal}
                >
                  <img
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69df4136-662a-4549-a67a-3945293d35bd.webp"
                    alt="card3"
                    width={61}
                    height={71}
                  />
                  <span>Preventive Health Check Up Camps</span>
                </div>
                <div
                  className={`${styles.card_corporateMain} ${styles.pink}`}
                  onClick={onOpenModal}
                >
                  <img
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/99f17741-4859-48f5-9c97-37f6c48bfed3.webp"
                    alt="card3"
                    width={61}
                    height={71}
                  />
                  <span>
                    Privilege <br />
                    Discount
                  </span>
                </div>
              </div>
<div className={styles.newReq}>
<div className={styles.serving_section}>
                <span className={styles.servingText}>
                  Serving in more than{" "}
                </span>
                <span className={styles.citiesServing}>
                  150+ <br />
                  cities
                </span>
              </div>

{/* <a className="btn" href="" id="handler">Book Now</a> */}
</div>
              
              <div className={`${styles.bottomSection} ${styles.topSec}`}>
                <span className="">For Corporate Enquiry</span>
                <span className={styles.phoneInquiry}>
                  <a href="tel:+919980553983">
                    <FaPhoneAlt /> 9980553983
                  </a>
                </span>
                <span className={styles.emailINquiry}>
                  <a href="mailto:corporate@redcliffelabs.com">
                    <GrMail /> corporate@redcliffelabs.com
                  </a>
                </span>
              </div>
            </div>
            <div className={styles.corporate_rightSide}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/ffcfcc7c-b1db-48ff-849f-8f1db3b230a3.png"
                alt="redcliplabs"
              />
            </div>
          </div>
          <Modal
            open={open}
            onClose={onCloseModal}
            center
            classNames={{
              overlay: "customOverlay",
              modal: styles.react_responsive_modal_modal,
            }}
          >
            <div className={`${styles.formContainer} ${styles.modalForm}`}>
              <h2>Get In Touch </h2>
              <form
                className={`${styles.form} ${styles.container}`}
                onSubmit={handleSubmit}
              >
                <div className={styles.d_flex}>
                  <div
                    className={`${styles.col_xs_12} ${styles.col_sm_6} w_50 `}
                  >
                    <div className={styles.inputContainer}>
                      {/* <input value={name} type="text"  placeholder="Your Name*" onChange={(e) => setName(e.target.value)} /> */}
                      <input
                        type="text"
                        placeholder="Enter Name*"
                        onChange={handleNameChange}
                        value={name}
                        required
                      ></input>
                      <br />
                      <span
                        style={{
                          color: "red",
                          fontSize: "18px",
                          margin: "-11px 12px",
                          position: "absolute",
                        }}
                      ></span>
                    </div>
                  </div>
                  <div
                    className={`${styles.col_xs_12} ${styles.col_sm_6} w_50`}
                  >
                    <div className={styles.inputContainer}>
                      <input
                        onChange={emailValidation}
                        value={email}
                        required
                        type="email"
                        placeholder="Your Email*"
                      />
                    </div>
                    <span
                      style={{
                        color: "red",
                        fontSize: "18px",
                        margin: "-11px 12px",
                        position: "absolute",
                      }}
                    ></span>
                  </div>
                </div>
                <div className={styles.d_flex}>
                  <div
                    className={`${styles.col_xs_12} ${styles.col_sm_6} w_50`}
                  >
                    <div className={styles.inputContainer}>
                      {/* <input value={tel} required type="tel" placeholder="Enter Phone*" onChange={(e) => setTel(e.target.value)} /> */}
                      <input
                        type="tel"
                        required
                        value={tel}
                        placeholder="Enter Phone*"
                        onChange={handleTelChange}
                      ></input>
                      <br />
                      <span
                        style={{
                          color: "red",
                          margin: "-11px 12px",
                          position: "absolute",
                          fontSize: "18px",
                        }}
                      ></span>
                    </div>
                  </div>
                  <div
                    className={`${styles.col_xs_12} ${styles.col_sm -
                      6} w_50 d-flex-grid`}
                  >
                    <div
                      className={styles.inputContainer}
                      style={{ position: "relative" }}
                    >
                      <input
                        required
                        type="text"
                        onChange={handleCompanyName}
                        value={company}
                        placeholder="Company Name*"
                      />
                    </div>
                    <span
                      style={{
                        color: "red",
                        fontSize: "18px",
                        margin: "-11px 12px",
                        position: "absolute",
                      }}
                    ></span>
                  </div>
                </div>
                <div className="col-xs-12">
                  <div className="inputContainer">
                    <textarea
                      name="message"
                      id="message"
                      rows="10"
                      required
                      value={text}
                      placeholder="Remarks*"
                      onChange={(e) => setText(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                <div className="successDiv">
                  {" "}
                  <p style={{ color: "green", fontSize: "18px" }}>{message}</p>
                </div>
                <br />
                <br />
                <button
                  // disabled={
                  //   messageTel !== "" ||
                  //   messageName !== "" ||
                  //   cityNameError !== "" ||
                  //   emailError !== ""
                  //     ? true
                  //     : false
                  // }
                  type="submit"
                  className={`${styles.btn_primary} ${styles.d_flex}`}
                  style={{ margin: "auto" }}
                >
                  Submit
                </button>
                <br />
              </form>
            </div>
          </Modal>
        </div>

        <div className={`${styles.PartnerWrapper} ${styles.corporate}`}>
          {/* <div className="section">
          <h4 className="head">CORPORATE </h4>
        </div> */}
          <div
            className={`${styles.container} ${styles.contentContainer}`}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div className={styles.content}>
              {/* <h2 className="titleTop">
              If you are a Phlebotomist / Healthcare Professional / Aspirant
              Entrepreneur Redcliffe Labs is the right lab to start
              your entrepreneurial Journey
            </h2>
            <p>
              If you have any questions or queries, our customer support team is
              always there to assist you. Feel free to contact us and we will
              get back to you as soon as possible.
            </p> */}
            </div>
          </div>
          <div className={styles.formContainer}></div>
          <div className={`${styles.container} ${styles.contentContainer}`}>
            <div className={styles.content}>
              <h2
                className={styles.title}
                style={{ textAlign: "center", padding: "0 0.5rem" }}
              >
                Please get in touch and our expert support team will answer your
                questions.
              </h2>
              <p style={{ textAlign: "center", fontSize: "15px" }}>
                Please do not hesitate to get in touch with your inquiry, your
                feedback, or with any comments you might have.
              </p>
              <p
                style={{
                  textAlign: "center",
                  marginBottom: "0.5rem",
                  fontWeight: "700",
                  // color: "black !important",
                  fontSize: "15px",
                }}
              >
                Call us for instant assistance to this number
              </p>
              <h2 style={{ textAlign: "center" }}>
                <a
                  href="tel:+919980553983"
                  className={styles.title}
                  style={{ color: "#0a406b", marginBottom: "1rem" }}
                >
                  9980553983
                </a>
              </h2>
              <p
                style={{
                  textAlign: "center",
                  marginBottom: "0.5rem",
                  fontWeight: "700",
                  // color: "black !important",
                  fontSize: "15px",
                }}
              >
                Or Email us with any questions or inquiries
              </p>
              <h2 style={{ textAlign: "center" }}>
                <a
                  href="mailto:corporate@redcliffelabs.com"
                  className={styles.title}
                  style={{
                    color: "#0a406b",
                    marginBottom: "1rem",
                    cursor: "pointer",
                    textTransform: "initial",
                  }}
                >
                  corporate@redcliffelabs.com
                </a>
              </h2>
              <div className={styles.socialicons} style={{ marginTop: "1rem" }}>
                <div>
                  <a
                    className={styles.color}
                    target="_blank"
                    rel="noreferrer"
                    href="https://twitter.com/redcliffelab"
                  >
                    <FaTwitter fontSize="1.3rem" />
                  </a>
                </div>
                <div>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className={styles.color}
                    href="https://www.facebook.com/RedcliffeLabs/"
                  >
                    <FaFacebook fontSize="1.3rem" />
                  </a>
                </div>
                <div>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className={styles.color}
                    href="https://www.linkedin.com/company/redcliffe-labs/"
                  >
                    <FaLinkedin fontSize="1.3rem" />
                  </a>
                </div>
                <div>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className={styles.color}
                    href="https://www.instagram.com/redcliffelabs/"
                  >
                    <FaInstagram fontSize="1.3rem" />
                  </a>
                </div>
                <div>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className={styles.color}
                    href="https://in.pinterest.com/Redcliffe_Labs"
                  >
                    <FaPinterest fontSize="1.3rem" />
                  </a>
                </div>
                <div>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    className={styles.color}
                    href="https://www.youtube.com/c/RedcliffeLabs"
                  >
                    <FaYoutube fontSize="1.3rem" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.footerLp}>
        <div className={styles.footerContainer}>
          <div className={styles.footerFirstRow}>
            <div className={styles.logoIMg}>
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/52f0edfe-5ef0-4bec-a319-8c1eee0564f6.svg"
                alt="white-logo"
                width={114}
                height={39}
              />
            </div>
            <div className={styles.footerDesc}>
              <p>
                Redcliffe Labs is an accredited advanced diagnostic laboratory
                that aims at providing top-notch consistent and accurate
                laboratory services with modern technology and equipment all
                inclusive of logistics management.
              </p>
            </div>
          </div>
          <div className={styles.footerSecondRow}>
            <div className={styles.footerLogo}>
              <span>Contact Us</span>
              <a href="mailto:corporate@redcliffelabs.com">
                <div className={styles.emailLogo}>
                  <span>
                    <FiMail />
                  </span>
                  corporate@redcliffelabs.com
                </div>
              </a>

              <a href="tel:+919980553983">
                <div className={styles.phoneLogo}>
                  <span>
                    <FiPhone />
                  </span>
                  9980553983
                </div>
              </a>
            </div>
          </div>
          <div className={styles.borderDiv}></div>
          <div className={styles.footerThirdRow}>
            <div className={styles.footerMsg}>
              <p>
                Redcliffe Labs <br /> © 2022. All rights reserved.
              </p>
              <p>
                Disclaimer: As per &#34;Pre-Natal Diagnostic Techniques
                (Regulation and prevention of Misuse) Act, 1994&#34;, our labs
                strictly does not determine the sex of the fetus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Index;
