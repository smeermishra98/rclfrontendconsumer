import Head from "next/head";
import React, { useState, useEffect } from "react";
import styles from "./query.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import { useDispatch, useSelector } from "react-redux";
import { generateLead } from "../../src/slice/HomePageSlice";
import { BiChevronLeft } from "react-icons/bi";
import { useDeviceType } from "../../customHooks";

const Index = (props) => {
  const deviceType = useDeviceType();
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [text, setText] = useState("none");
  const [buttonDisable, setButtonDisable] = useState(true);
  const [messageName, setMessageName] = useState("");
  const [messageTel, setMessageTel] = useState("");
  const [optin, setOptin] = useState(false);
  const [open, setOpen] = useState(false);
  const [customText, setCustomText] = useState("");

  const dispatch = useDispatch();
  const { citySelect } = useSelector((state) => state.city);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setName(userDetails?.useProfile?.profile?.fullname);
      setTel(userDetails?.useProfile?.profile?.phonenumber);
      setButtonDisable(false);
      //setEmail(userDetails?.useProfile?.profile?.email)
    } else {
      setName("");
      setTel("");
      //setEmail("")
    }
  }, [userDetails]);
  useEffect(() => {
    window.scroll({
      top: 0,
      // left: 100,
      behavior: "smooth",
    });
  }, []);

  const [screenWidth, setScreenWidth] = useState();
  useEffect(() => {
    if (window !== undefined) {
      setScreenWidth(window.screen.width);
    }
  }, [screenWidth]);

  const handelUserName = (e) => {
    setName(e.target.value);
    let characterRegex = /^([A-Za-z]+[ ]?)+$/;
    if (e.target.value == "") {
      setButtonDisable(false);
      setMessageName("");
    } else if (!e.target.value.match(characterRegex)) {
      setButtonDisable(true);
      setMessageName("Enter a valid name");
    } else {
      setButtonDisable(false);
      setMessageName("");
    }
  };

  const handleTelChange = (e) => {
    e.preventDefault();
    // const whitespace = / /g;
    // const whitespace = /^((\+){1}91){1}[1-9]{1}[0-9]{9}$/;
    // const whitespace = ^[7-9][0-9]{9}$;
    let newUserNumber = e.target.value;
    if (newUserNumber?.length <= 10) {
      const validNumberRegex = /^[6-9][0-9]{9}$/;
      if (newUserNumber.match(validNumberRegex)) {
        setMessageTel("");
        setTel(newUserNumber);
        setButtonDisable(false);
      } else {
        setButtonDisable(true);
        setMessageTel("Enter your 10 digit mobile number");
        setTel(newUserNumber);
      }
    } else {
      e.target.value = tel;
    }

    // if (
    //   isNaN(e.target.value) ||
    //   whitespace.test(e.target.value) ||
    //   e.target.value.length > 11 ||
    //   e.target.value[0] == 1 ||
    //   e.target.value[0] == 2 ||
    //   e.target.value[0] == 3 ||
    //   e.target.value[0] == 4 ||
    //   e.target.value[0] == 5
    // ) {
    //   //  if(whitespace.test(e.target.value))
    //   setButtonDisable(true);
    //   setMessageTel("Enter your 10 digit mobile number");
    // } else if (!isNaN(e.target.value)) {
    //   setButtonDisable(false);
    //   setMessageTel("");
    // }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      body: {
        name: name,
        phone_no: tel,
        source: deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web",
        city: citySelect ? citySelect : "",
        email: "",
        // message: `${text ? text : "Booking_Test"}`,
        message: `${text ? (text==="Others" && customText!=="" ? customText : text) : "I_want_to_book_a_test"}`,
        url: "https://redcliffelabs.com/query",
        optin: optin,
      },
    };

    if (data.body.phone_no.length < 10 || data.body.phone_no.length > 11) {
      setMessageTel("Enter your 10 digit mobile number");
    } else if (data.body.name.length === 0) {
      setMessageName("Enter a valid name");
    } else {
      dispatch(generateLead(data));
      setMessageTel("");
      setMessageName("");
      setText("none");
      onOpenModal();
      setCustomText("");
      // history.push(`${location.pathname}?utm_source=${url: "https://redcliffelabs.com/query"}`)
    }

    setName("");
    setTel("");
    setCustomText("");
  };

  const handleOptions = (e) => {
    setText(e.target.value);
  };

  const handleCustomTextChange = (e) => {
    setCustomText(e.target.value); 
  };

  return (
    <div>
      <Head>
        <title>
          Query: Send us your Query and Share your Experience with Us -
          Redcliffe Labs
        </title>
        <meta
          name="description"
          content="Send us your query and share your experience with us. It will help us to improve further and serve you better"
        />
      </Head>
      {/* <Meta
            title="Terms of Use - Redcliffe Labs"
            description="Please read these Terms & Conditions carefully before you access any information and utilize Redcliffe Labs services."
            ></Meta> */}
      {screenWidth > 480 ? <Header /> : null}
      {/* <Hero text="REDCLIFFE LABS TERMS OF USE" link="Terms Of Use" /> */}
      {/* <div
        className={styles.HeroWrapper}
        image="/static/media/page-title-bg.fc1ff722.png"
      >
        <div className={styles.container}>
          <div className={styles.content}>
            <h2>QUERY</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div> */}
      {screenWidth < 480 ? (
        <div className={styles.QueryHeaderMobileview}>
          <div className={styles.div1}>
            <Link href="/">
              <BiChevronLeft />
            </Link>
          </div>
          <div className={styles.div2}>
            <h1>Help Desk</h1>
          </div>
        </div>
      ) : null}

      <div className={styles.QueryWrapper}>
        {/* <div className={styles.section}>
          <h5 className={styles.head}>MESSAGE US</h5>
        </div> */}
        <div className={styles.Wrapper}>
          <div
            className={`${styles.containerWrapper} ${styles.contentContainer}`}
          >
            <div className={styles.content}>
              <h1>We’d Love To Hear From You</h1>
              {screenWidth > 480 ? (
                <p>
                  If you have any questions or queries, our customer
                  <br /> support team is always there to assist you. Feel free{" "}
                  <br /> to contact us and we will get back to you as <br />
                  soon as possible.
                </p>
              ) : null}
            </div>
          </div>
          <div className={styles.formContainermain}>
            <div className={styles.formContainer}>
              <form
                className={`${styles.form} ${styles.container}`}
                onSubmit={handleSubmit}
              >
                <div className={styles.queryTwoDiv}>
                  <div className={`${styles.col_xs_12} ${styles.col_sm_6}`}>
                    <div className={styles.inputContainer}>
                      <input
                        onChange={handelUserName}
                        required
                        placeholder="Enter Name*"
                        value={name}
                      />
                      <br />
                      <span
                        style={{
                          color: "red",
                          marginBottom: "12px",
                          position: "absolute",
                          fontSize: "1.5rem",
                        }}
                      >
                        {messageName}
                      </span>
                    </div>
                  </div>
                  <div className={`${styles.col_xs_12} ${styles.col_sm_6}`}>
                    <div className={styles.inputContainer}>
                      <input
                        required
                        placeholder="Enter Phone*"
                        onChange={handleTelChange}
                        value={tel}
                      />
                      <br />
                      <span
                        style={{
                          color: "red",
                          marginBottom: "12px",
                          position: "absolute",
                          fontSize: "1.5rem",
                        }}
                      >
                        {messageTel}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={styles.col_xs_12}>
                  <div className={styles.inputContainer}>
                    {/* <textarea
                  name="message"
                  id="message"
                  rows="10"
                  placeholder="Type Your Message Here*"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                ></textarea> */}
                    <select
                      value={text}
                      onChange={(e) => {
                        handleOptions(e);
                      }}
                      className={styles.select_query}
                    >
                      <option value="none" selected disabled>
                        Select a query
                      </option>
                      {/* <option value="Booking_Test">Booking Test</option> */}
                      <option value="Book_a_test/package">
                        Book a test/package
                      </option>
                      <option value="Sample_not_collected">
                      Sample not Collected
                      </option>
                      <option value="Report_not_Received/ Partial_Report_Received">
                      Report not Received/ Partial Report Received
                      </option>
                      <option value="Edit_booking_details">
                      Edit booking details
                      </option>
                      <option value="Reschedule/Cancel_booking">
                      Reschedule /Cancel Booking
                      </option>
                      <option value="Report_partial_reports">
                        Report related queries 
                      </option>
                      <option value="Report_Consultation_Query">
                      Report Consultation Query
                      </option>
                      <option value="Others">Others</option>
                    </select>

                    
                    {text === "Others" && (
                      <div   style={{marginTop:'3rem'}}>
                      <input
                        type="text"
                        required
                        placeholder="Enter your query"
                        value={customText}
                        onChange={(e) => {
                          handleCustomTextChange(e);
                        }}
                        className={styles.text_input}
                      />
                       <br />
                      <span
                        style={{
                          color: "red",
                          marginBottom: "12px",
                          position: "absolute",
                          fontSize: "1.5rem",
                        }}
                      >
                        {messageName}
                      </span>
                      </div>
                    )}
                  </div>
                
                </div>
                {/* <div className={styles.opt_Div}>
                <input
                  type="checkbox"
                  style={{ width: "22px", height: "22px" }}
                  checked={optin}
                  onChange={() => setOptin(!optin)}
                />
                <span className={styles.watsap}>
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g>
                      <path fill="none" d="M0 0h24v24H0z"></path>
                      <path
                        fillRule="nonzero"
                        d="M2.004 22l1.352-4.968A9.954 9.954 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.954 9.954 0 0 1-5.03-1.355L2.004 22zM8.391 7.308a.961.961 0 0 0-.371.1 1.293 1.293 0 0 0-.294.228c-.12.113-.188.211-.261.306A2.729 2.729 0 0 0 6.9 9.62c.002.49.13.967.33 1.413.409.902 1.082 1.857 1.971 2.742.214.213.423.427.648.626a9.448 9.448 0 0 0 3.84 2.046l.569.087c.185.01.37-.004.556-.013a1.99 1.99 0 0 0 .833-.231c.166-.088.244-.132.383-.22 0 0 .043-.028.125-.09.135-.1.218-.171.33-.288.083-.086.155-.187.21-.302.078-.163.156-.474.188-.733.024-.198.017-.306.014-.373-.004-.107-.093-.218-.19-.265l-.582-.261s-.87-.379-1.401-.621a.498.498 0 0 0-.177-.041.482.482 0 0 0-.378.127v-.002c-.005 0-.072.057-.795.933a.35.35 0 0 1-.368.13 1.416 1.416 0 0 1-.191-.066c-.124-.052-.167-.072-.252-.109l-.005-.002a6.01 6.01 0 0 1-1.57-1c-.126-.11-.243-.23-.363-.346a6.296 6.296 0 0 1-1.02-1.268l-.059-.095a.923.923 0 0 1-.102-.205c-.038-.147.061-.265.061-.265s.243-.266.356-.41a4.38 4.38 0 0 0 .263-.373c.118-.19.155-.385.093-.536-.28-.684-.57-1.365-.868-2.041-.059-.134-.234-.23-.393-.249-.054-.006-.108-.012-.162-.016a3.385 3.385 0 0 0-.403.004z"
                      ></path>
                    </g>
                  </svg>
                </span>
                <span className={styles.textt}>
                  Opt-in for WhatsApp updates{" "}
                </span>
              </div> */}
                <div className={styles.submit_div}>
                  <div
                    style={{ display: "flex", flexgrow: "1" }}
                    className={styles.submitdiv}
                  >
                    <button
                      type="submit"
                      className={styles.btn_primary}
                      disabled={messageTel !== "" || messageName !== ""}
                      style={
                        buttonDisable
                          ? { opacity: "0.6", cursor: "not-allowed" }
                          : { cursor: "pointer" }
                      }
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <Modal
              open={open}
              onClose={onCloseModal}
              center
              classNames={{
                overlay: "customOverlay",
                modal: `${styles.modalpop}`,
              }}
            >
              <div className={styles.message}>
                <p className={styles.leadMessage}>
                  We have received your information. We shall call you in few
                  minutes to confirm the details. For any queries please call us
                  at{" "}
                  <a href="tel:+91-898 898 8787" style={{ color: "#0000ff" }}>
                    898 898 8787
                  </a>{" "}
                  - Team Redcliffe Labs
                </p>
              </div>
            </Modal>
          </div>
        </div>

        <div className={styles.queryContent}>
          <div className={styles.query}>
            <h1>Do You Have Any Questions Or Queries?</h1>
            <p>
              Our dedicated customer support team is online from 8AM to 8PM to
              answer your queries. Please feel free to connect with us at your
              convenience, and we will get back to you at the earliest.
            </p>
            <h1>Escalation Matrix</h1>
            <p>
              If you have any queries or concerns regarding booking, reports or
              sample collection process or any complaint in general, you can
              share your query to the level 1 support team.
            </p>
          </div>
        </div>

        <div className={styles.levelContent}>
          <div className={styles.levelscard}>
            <span>
              <b>.</b>
              <h1>Level 1</h1>
            </span>
            <p>
              If you are initiating the query for the first time, you can call
              us at <a href="tel:8988980606"> 898 898 0606 </a> or write to us
              at{" "}
              <a href="mailto:care@redcliffelabs.com">
                {" "}
                care@redcliffelabs.com{" "}
              </a>
              . You will receive the first response within 12 - 24 working
              hours.
            </p>
          </div>
          <div className={styles.levelscard}>
            <span>
              <b>.</b>
              <h1>Level 2</h1>
            </span>
            <p>
              If in case you do not get a satisfactory response or the concern
              is not addressed within 24 hours, we request you to write an email
              to{" "}
              <a href="mailto:complaints@redcliffelabs.com">
                {" "}
                complaints@redcliffelabs.com{" "}
              </a>{" "}
              with your booking ID. You will receive the first response within
              12 - 24 working hours.
            </p>
          </div>
          <div className={styles.levelscard}>
            <span>
              <b>.</b>
              <h1>Level 3</h1>
            </span>
            <p>
              If you are not satisfied with the response received earlier, you
              can mail us at{" "}
              <a href="mailto:servicehead@redcliffelabs.com">
                {" "}
                servicehead@redcliffelabs.com{" "}
              </a>{" "}
              with your booking ID. You will receive the first response within
              12 hours.
            </p>
          </div>
        </div>

        {/* <div className={`${styles.container} ${styles.contentContainer}`}>
          <div className={styles.content}>
            <h2 className={styles.title}>
              Please get in touch and our expert support team will answer your
              questions
            </h2>
            <p>
              Please do not hesitate to get in touch with your inquiry, your
              feedback, or with any comments you might have.
            </p>
            <p className={styles.subHead}>
              Call us for instant assistance to this number
            </p>
            <h2
              style={{
                textAlign: "center",
                color: "#0a406b",
                marginBbottom: "1rem",
              }}
            >
              <a
                href="tel:+918988988787"
                className={styles.title}
                style={{ color: "#0a406b", marginBottom: "1rem" }}
              >
                898 898 8787
              </a>
            </h2>
            <div className={styles.social_icons}>
              <div>
                <a
                  className={styles.color}
                  rel="noreferrer"
                  target="_blank"
                  href="https://twitter.com/redcliffelab"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 512 512"
                    fontSize="1.3rem"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"></path>
                  </svg>
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"
                  className={styles.color}
                  href="https://www.youtube.com/c/RedcliffeLabs"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 576 512"
                    fontSize="1.3rem"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"></path>
                  </svg>
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"
                  className={styles.color}
                  href="https://in.pinterest.com/Redcliffe_Labs"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 496 512"
                    fontSize="1.3rem"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M496 256c0 137-111 248-248 248-25.6 0-50.2-3.9-73.4-11.1 10.1-16.5 25.2-43.5 30.8-65 3-11.6 15.4-59 15.4-59 8.1 15.4 31.7 28.5 56.8 28.5 74.8 0 128.7-68.8 128.7-154.3 0-81.9-66.9-143.2-152.9-143.2-107 0-163.9 71.8-163.9 150.1 0 36.4 19.4 81.7 50.3 96.1 4.7 2.2 7.2 1.2 8.3-3.3.8-3.4 5-20.3 6.9-28.1.6-2.5.3-4.7-1.7-7.1-10.1-12.5-18.3-35.3-18.3-56.6 0-54.7 41.4-107.6 112-107.6 60.9 0 103.6 41.5 103.6 100.9 0 67.1-33.9 113.6-78 113.6-24.3 0-42.6-20.1-36.7-44.8 7-29.5 20.5-61.3 20.5-82.6 0-19-10.2-34.9-31.4-34.9-24.9 0-44.9 25.7-44.9 60.2 0 22 7.4 36.8 7.4 36.8s-24.5 103.8-29 123.2c-5 21.4-3 51.6-.9 71.2C65.4 450.9 0 361.1 0 256 0 119 111 8 248 8s248 111 248 248z"></path>
                  </svg>
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"
                  className={styles.color}
                  href="https://www.facebook.com/RedcliffeLabs/"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 512 512"
                    fontSize="1.3rem"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
                  </svg>
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"
                  className={styles.color}
                  href="https://www.linkedin.com/company/redcliffe-labs/"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 448 512"
                    fontSize="1.3rem"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
                  </svg>
                </a>
              </div>
              <div>
                <a
                  target="_blank"
                  rel="noreferrer"
                  className={styles.color}
                  href="https://www.instagram.com/redcliffelabs/"
                >
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    // stroke-width="0"
                    viewBox="0 0 448 512"
                    fontSize="1.3rem"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div> */}
      </div>
      <Footer />
    </div>
  );
};
export default Index;
