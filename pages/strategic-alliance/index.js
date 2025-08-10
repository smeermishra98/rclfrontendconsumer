import { React, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Image from "next/image";
import * as styles from "./Alliance.module.css";
import GoogleReviews from "../../components/GoogleReviews";
import { BsArrowLeftShort, BsArrowRightShort } from "react-icons/bs";
import Header from "../../components/Header";
import { generateFranchiseLead } from "../../src/slice/BookingSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import Footer from "../../components/Footer";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Head from "next/head";
import { useRouter } from "next/router";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";
import { useDeviceType } from "../../customHooks";
import { partnershipData } from "../../components/partnershipData";
import Thankyou from "../../assets/svg/Thankyou.svg";

const Alliance = () => {
  const deviceType = useDeviceType();
  const [viewMore, setViewMore] = useState(false);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameEror] = useState("");
  const [numErr, setNumErr] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [message, setMessage] = useState("");
  const { citySelect } = useSelector((state) => state.city);
  const dispatch = useDispatch();
  const [userAgent, setUserAgent] = useState("");
  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };
  useEffect(() => {
    setUserAgent(getUserAgent(window.navigator.userAgent));
  }, []);
  const [open, setOpen] = useState(false);
  const [toMapCards, setToMapCards] = useState(
    partnershipData?.whyUsCards.slice(0, 8)
  );

  const handleViewMore = () => {
    if (viewMore) {
      deviceType === "desktop"
        ? setToMapCards(partnershipData?.whyUsCards)
        : setToMapCards(partnershipData?.whyUsCards.slice(0, 8));
      setViewMore(false);
    } else {
      setToMapCards([
        ...partnershipData?.whyUsCards,
        ...partnershipData?.moreCards,
      ]);
      setViewMore(true);
    }
  };

  const router = useRouter();
  const [activePartner, setActivePartner] = useState(
    partnershipData.partners[0]
  );
  const [showRightbtn, setShowRightbtn] = useState(false);
  const [showLeftbtn, setShowLeftbtn] = useState(true);
  const scrollLeft = () => {
    const element = window.document.querySelector("#nav");
    element.scrollLeft += 100;
  };
  const scrollRight = () => {
    const element = window.document.querySelector("#nav");
    element.scrollLeft -= 100;
  };
  const [readMoreLst, setReadMoreLst] = useState([]);
  const handleReadMore = (i) => {
    if (readMoreLst?.length > 0 && readMoreLst?.includes(i)) {
      readMoreLst.length > 1
        ? setReadMoreLst(readMoreLst.filter((x) => x != i))
        : setReadMoreLst([]);
    } else {
      setReadMoreLst([...readMoreLst, i]);
    }
  };

  const validateNumber = () => {
    const regex = /^[6-9]\d{9}$/;
    if (!regex.test(number)) {
      setNumErr("Please Enter a Valid Phone Number");
      return false;
    } else {
      setNumErr("");
      return true;
    }
  };

  const validateEmail = () => {
    const regex =
      /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
    if (!regex.test(email)) {
      setEmailErr("Please Enter a Valid Email");
      return false;
    } else {
      setEmailErr("");
      return true;
    }
  };

  const nameValidation = (e) => {
    setName(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("invalid user name");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };

  const handleEmail = (e) => {
    setEmailErr("");
    setEmail(e.target.value);
  };
  const handleNumber = (e) => {
    setNumErr("");
    setNumber(e.target.value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const valEmail = validateEmail();
    const valNumber = validateNumber();
    const data = {
      body: {
        name: name,
        mobile: number,
        city_name: citySelect,
        message: message,
        lead_type: "alliances",
        email,
      },
    };
    if (!nameError && valNumber && valEmail) {
      const lead = await dispatch(generateFranchiseLead(data));
      const leadData = unwrapResult(lead);
      if (leadData) {
        setName("");
        setEmail("");
        setNumber("");
        setMessage("");
        setOpen(true);
        setTimeout(() => {
          setOpen(false);
        }, [2000]);
      }
    }
  };

  const PartnershipsToBack = () => {
    router.back();
  };
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "90%",
    maxWidth: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
    borderRadius: "15px",
  };
  return (
    <>
      <Head>
        <title>Strategic Alliance and Partnership - Redcliffe Labs</title>
        <meta
          name="description"
          content="Partnerships with Redcliffe Labs allow you to use Micro Focus solutions with confidence. Learn more about our key partner relationships and integrated technologies."
        />
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
      </Head>
      {deviceType === "mobile" ? null : <Header />}
      {userAgent === "Web" && (
        <>
          {deviceType !== "mobile" ? null : (
            <MobileTitleBarV2
              title={"Partnerships"}
              onBack={() => PartnershipsToBack()}
            />
          )}
        </>
      )}
      <div className={styles.container}>
        <div className={styles.mainImg}>
          {deviceType !== "mobile" ? (
            <Image
              alt="banner"
              width={1250}
              height={420}
              style={{width:"100%",height:"100%"}}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6bac0d1c-8333-4a7b-b05e-f10ceb55dd1b.png"
            />
          ) : (
            <Image
              alt="banner"
              width={320}
              height={520}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a2f0fd03-dd9b-4609-aeeb-4f42aa91e1ba.webp"
            />
          )}
        </div>
        <div className={styles.leadingPartner}>
          <h1>
            What Puts Up Redcliffe Labs as The Leading Diagnostic Partner?
          </h1>
          <div className={styles.leadingCards}>
            {partnershipData.leadQualityCards?.map((card, i) => {
              return (
                <div key={i} className={styles.lcard}>
                  <Image src={card.img} width={280} height={170} alt="" style={{width:"100%"}}/>
                  <h1>{card.head}</h1>
                  <hr />
                  <p>{card.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className={styles.containerBg}>
        <div className={styles.container}>
          <div className={styles.whyRedcliffe}>
            <h1>
              Why partners opt for Redcliffe as their diagnostics service
              provider ?
            </h1>
            <div className={styles.whyRedcliffeCards}>
              {toMapCards?.map((card, i) => {
                return (
                  <div
                    key={i}
                    className={styles.wcard}
                    style={
                      deviceType === "desktop"
                        ? null
                        : readMoreLst?.length > 0 && readMoreLst?.includes(i)
                        ? { height: "250px" }
                        : { height: "250px" }
                    }
                  >
                    <div className={styles.whead}>
                      <Image src={card.img} width={40} height={40} alt="" />
                      <h1>{card.head}</h1>
                    </div>
                    <p>
                      {deviceType === "desktop"
                        ? card.content
                        : readMoreLst?.length > 0 && readMoreLst?.includes(i)
                        ? card.content
                        : card.content.slice(0, 155)}{" "}
                      &ensp;
                      {deviceType === "mobile" && card.content.length > 155 ? (
                        <span
                          onClick={() => {
                            handleReadMore(i);
                          }}
                        >
                          {readMoreLst?.length > 0 && readMoreLst?.includes(i)
                            ? "read less"
                            : "read more"}
                        </span>
                      ) : null}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className={styles.wCardButton}>
              <button onClick={handleViewMore}>
                {viewMore ? "View Less" : "View More"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.partners}>
          <h1>Our Glorifying Strategic Partners In Different Categories</h1>
          <div className={styles.partnerNavCont}>
            {showRightbtn ? (
              <div className={styles.arrowLeftCont}>
                <div onClick={scrollRight} className={styles.arrow}>
                  <BsArrowLeftShort />
                </div>
              </div>
            ) : null}
            <div id="nav" className={styles.partenerNav}>
              {partnershipData?.partners?.map((par, i) => {
                return (
                  <div
                    key={i}
                    onClick={() => {
                      setActivePartner(par);
                    }}
                    className={
                      activePartner.head == par.head
                        ? styles.partenerNavItem
                        : styles.partenerNavItemInactive
                    }
                  >
                    {par.head}
                  </div>
                );
              })}
            </div>
            {showLeftbtn ? (
              <div className={styles.arrowaRightCont}>
                <div onClick={scrollLeft} className={styles.arrow}>
                  <BsArrowRightShort />
                </div>
              </div>
            ) : null}
          </div>

          <div className={styles.partnerBox}>
            {userAgent === "Web" ? (
            <>
            {deviceType === "desktop" ? (
              <div
                className={
                  activePartner.partnerImages.length > 4
                    ? styles.partnerLogos
                    : styles.partnerLogos1
                }
              >
                {activePartner.partnerImages.map((img) => {
                  return img?.link ? (
                    <a href={img.link} target="_blank" rel="noreferrer">
                      <Image src={img.img_src} width={125} height={125} alt="" />
                    </a>
                  ) : (
                    <Image src={img.img_src} width={125} height={125} alt="" />
                  );
                })}
              </div>
            ) : (
              <>
                <div className={styles.partnerLogosMob}>
                  {activePartner.partnerImages.map((img) => {
                    return img?.link ? (
                      <a href={img.link} target="_blank" rel="noreferrer">
                        <Image
                          src={img.img_src}
                          width={75}
                          height={75}
                          alt=""
                          style={{pointerEvents:"none"}}
                        />
                      </a>
                    ) : (
                      <Image src={img.img_src} width={75} height={75} alt="" />
                    );
                  })}
                </div>
              </>
            )} 
            </> 
            ):(
            <>
            <div className={styles.partnerLogosMob}>
            {activePartner.partnerImages.map((img) => {
             return (
               <Image
                src={img.img_src}
                width={75}
                height={75}
                alt="partner image"
                style={{pointerEvents:"none"}}
                />
                ) 
                })}
            </div>
            </>
           )}
            <div className={styles.partnerTxt}>
              <div>{activePartner.head}</div>
              <p>{activePartner.content}</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.googleReviews}>
        <GoogleReviews
          props={partnershipData?.googleReviews}
          alliance={true}
          bgColor={"#F5F5F5"}
        />
      </div>

      {userAgent === "Web" && (
      <div className={styles.container}>
        <div className={styles.getInTouchDiv}>
          <div className={styles.getInTouch}>
            <h1>Get In Touch</h1>
            <p>Feel free to reach out for any partnership enquiries.</p>
            <p> Fill the form so our experts can get back to you.</p>
            {/* {deviceType === "desktop" ? (
              <>
                <br />
                <div>or</div>
                <br />
                <h1>Call Us At</h1>
                <a style={{ width: "100px" }} href="tel:+919980553983">
                  <button>9980553983</button>
                </a>
              </>
            ) : null} */}
          </div>
          <div className={styles.form}>
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <br />
              <input
                required
                name="name"
                value={name}
                placeholder="Enter Name"
                maxLength={40}
                type="text"
                onChange={nameValidation}
              />
               <div className={styles.inputError}>{nameError}</div>
              <label htmlFor="number">Phone Number</label>
              <br />
              <input
                required
                name="number"
                value={number}
                placeholder="Enter Phone Number"
                maxLength={10}
                onChange={handleNumber}
                onBlur={validateNumber}
                type="text"
              />
              <div className={styles.inputError}>{numErr ?? null}</div>
              <label htmlFor="email">Email</label>
              <br />
              <input
                required
                name="email"
                value={email}
                placeholder="Enter Your Email Id"
                type="text"
                onChange={handleEmail}
                onBlur={validateEmail}
              />
              <div className={styles.inputError}>{emailErr ?? null}</div>
              <label htmlFor="message">Message</label>
              <br />
              <textarea
                value={message}
                name="message"
                cols="30"
                rows="5"
                maxLength={500}
                placeholder="Start typing here..."
                onChange={(e) => {
                  e.target.value != " " ? setMessage(e.target.value) : null;
                }}
              />
              <button
                style={nameError || emailErr != "" || numErr != "" ? {opacity: "0.7",pointerEvents: "none"} : null}
                type="submit"
                disabled={nameError || emailErr != "" || numErr != ""}
              >
                Submit
              </button>
            </form>
          </div>
          {/* {deviceType === "mobile" ? (
            <>
              <div className={`${styles.getInTouch} ${styles.callUs}`}>
                <br />
                <div>or</div>
                <br />
                <h1>Call Us At</h1>
                <a href="tel:+919980553983">
                  <button>9980553983</button>
                </a>
              </div>
            </>
          ) : null} */}
        </div>
        {
          <Modal
            open={open}
            onClose={() => {
              setOpen(false);
            }}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <div className={styles.modalCheck}>
                <Thankyou />
              </div>
              <div className={styles.modaltxt}>
                <span>Great! your submission is done</span>
              </div>
            </Box>
          </Modal>
        }
      </div>
      )}
      {userAgent === "Web" && <Footer />}
    </>
  );
};
export default Alliance;
