import Axios from "axios";
import Image from "next/legacy/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AiOutlineInstagram } from "react-icons/ai";
import {
    FaFacebookF,
    FaLinkedinIn,
    FaQuestion,
    FaTwitter,
    FaYoutube
} from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import { useSelector } from "react-redux";
import { getCity } from "../../src/slice/citySlice";
import { PrefixApi } from "../../src/slice/PrefixApi";
import styles from "./Footer.module.css";
import RedcliffeImaging from "./RedcliffeImaging";

const Footer = () => {
  const [thankYourSub, setThankYouSub] = useState("");
  const [newsLetter, setNewsLetter] = useState("");
  const [emailError, setEmailError] = useState("");
  var footerImage =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/bf8ae4e8-1f26-45a6-8011-938ad23ad65a.svg";

  const citySel = useSelector(getCity);

  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      // setName(userDetails?.useProfile?.profile?.fullname);
      //  setTel(userDetails?.useProfile?.profile?.phonenumber)
      setNewsLetter(userDetails?.useProfile?.profile?.email);
    } else {
      // setName("");
      // setTel("");
      setNewsLetter("");
    }
  }, [userDetails]);
  const onOpenModal = () => {
    window.location.href = process.env.BASE_URL + "/imaging";
    // return;
  };

  const handelNewsLetter = (e) => {
    e.preventDefault();
    const body = {
      email: newsLetter,
    };
    Axios.post(`${PrefixApi}blog/news_letter/create/`, body).then((res) => {
      if (res.data.status == true) {
        setThankYouSub("Thankyou For Subscription");
      } else {
        setThankYouSub("You Have Already Subscribed");
      }
    });
    setNewsLetter("");

    setTimeout(() => {
      setThankYouSub("");
    }, 3000);
  };

  const validateEmail = (e) => {
    const regex =
      /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
    if (e.target.value == "") {
      setEmailError("");
    } else if (!regex.test(e.target.value)) {
      setEmailError("Enter a Valid Email");
    } else {
      setEmailError("");
    }
  };

  const emailMessage = () => {
    return;
  };

  let newsletterDetail;

  return (
    <>
      <div className={styles.MainFooterWrapper}>
        <div className={styles.footer}>
          <footer>
            {/* <ScrolltoTop /> */}
            <div className={styles.footerContent}>
              <div
                className={`${styles.about} ${styles.colxs12} ${styles.colsm6} ${styles.colmd3}`}
              >
                <Link href="/">
                  <a className={styles.achorWrapper}>
                    <Image
                      src={footerImage}
                      alt="Logo"
                      className={styles.Footer__logo}
                      width={135}
                      height={50}
                      loading="lazy"
                      layout="responsive"
                    />
                  </a>
                </Link>
                <p className={`${styles.footerdes} ${styles.positionDes}`}>
                  Redcliffe Labs is India's fastest growing technology empowered
                  diagnostics service provider having its sample collection
                  service in more than 220+ cities with 80 Labs and 1700+
                  Walk-in Wellness and Collection Centres across India. It aims
                  to make Health tests accessible to all Indians through a
                  perfect fusion of technology and world class state-of-the-art
                  owned labs. All labs and collection points follow NABL & ISO
                  guidelines supervised by a medical team including 100+ Doctors
                  & Scientists across pan India. We aim to provide affordable
                  yet high end quality diagnostic services to all.
                </p>
                <br />
                {/* <li className={""} style={{ listStyle: "none" }}>
                  <a
                    href="//www.dmca.com/Protection/Status.aspx?ID=1b99e4c6-1519-4b52-b455-ec7671f343f9"
                    tiitle="DMCA.com Protection Status"
                    className="dmca-badge"
                  >
                    {" "}
                    <img
                      src="https://www.dmca.com/PP2020/images/status/logo-w.png"
                      alt="DMCA.com Protection Status"
                      width="25%"
                      height="auto"
                    />
                  </a>
                  <p className={styles.dmcapara}>
                 The Content on this website is DMCA protected
                </p>
                </li> */}
              </div>
              <div className={styles.FooterTwoDiv}>
                <div className={styles.firstDiv}>
                  <div
                    className={`${styles.usefulllinks} ${styles.colxs12} ${styles.colsm6} ${styles.colmd3}`}
                  >
                    <h2>Quick Links</h2>
                    <ul
                      onClick={() => {
                        Scroll();
                      }}
                      className={styles.links}
                      style={{ listStyleType: "none" }}
                    >
                      <li className={""}>
                        <Link href={`/${citySel.toLowerCase()}/tests`}>
                          <a>Tests</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href={`/${citySel.toLowerCase()}/package`}>
                          <a>Health Package</a>
                        </Link>
                      </li>
                      {/* <li className={""}>
                      <Link href="/franchising-opportunities">Partner With Us</Link>
                    </li> */}
                      {/* <li className={""}>
                      <Link href="/corporate-tieups">
                        <a>Corporate</a>
                      </Link>
                    </li> */}
                      <li className={""}>
                        <a href="https://redcliffelabs.com/myhealth/">
                          My Health
                        </a>
                      </li>
                      <li className="link">
                        {/* <div onClick={onOpenModal}>Redcliffe Imaging</div>
                      <Link href="/Imaging">Redcliffe Imaging</Link> */}
                        <RedcliffeImaging />
                      </li>
                      <li className={""}>
                        <Link href="/patient-testimonials">
                          <a>Patient Review</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/ourdoctors">
                          <a>Clinical Advisory</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/franchising-opportunities">
                          <a>Collection Centre Partner</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/redcliffelabs-in-association-with-wolters-kluwer">
                          <a>UpToDate Subscription</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/strategic-alliance">
                          <a>Strategic Alliance</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <a href="/gift-card">Gift A Card</a>
                      </li>
                    </ul>
                  </div>

                  <div
                    className={`${styles.services} ${styles.colxs12} ${styles.colsm6} ${styles.colmd3}`}
                  >
                    <h2>Popular Packages</h2>
                    <ul
                      onClick={() => {
                        Scroll();
                      }}
                      className="links"
                      style={{ listStyleType: "none" }}
                    >
                      <li onClick={() => {}} className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/package/smart-full-body-checkup`}
                        >
                          <a>Smart Full Body Checkup</a>
                        </Link>
                      </li>

                      <li className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/tests/kidney-function-test-kft`}
                        >
                          <a>Kidney Function Test</a>
                        </Link>
                      </li>

                      <li className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/tests/liver-function-test-lft`}
                        >
                          <a>Liver Function Test</a>
                        </Link>
                      </li>

                      <li value="covid-rtpcr-test" className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/tests/covid-rtpcr-test`}
                        >
                          <a>Covid - 19 RTPCR</a>
                        </Link>
                      </li>
                      <li value="advance-full-body-checkup" className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/package/advance-full-body-checkup`}
                        >
                          <a>Advance Full Body Checkup</a>
                        </Link>
                      </li>
                      <li value="healthy-heart-package" className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/package/healthy-heart-package`}
                        >
                          <a>Healthy Heart Package</a>
                        </Link>
                      </li>

                      <li value="blood-sugar-test-package" className={""}>
                        <Link
                          href={`/${citySel.toLowerCase()}/package/blood-sugar-test-package`}
                        >
                          <a>Blood Sugar Test</a>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className={styles.nextDiv}>
                  <div
                    className={`${styles.usefulllinks} ${styles.colxs12} ${styles.colsm6} ${styles.colmd3} ${styles.colKnowMore}`}
                  >
                    <h2>Know More</h2>
                    <ul
                      onClick={() => {
                        Scroll();
                      }}
                      className={styles.links}
                      style={{ listStyleType: "none" }}
                    >
                      <li className={""}>
                        <Link href="/about-us">
                          <a>About us</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/contact-us">
                          <a>Contact us</a>
                        </Link>
                      </li>
                      {/* <li className={""}>
                      <Link href="/franchising-opportunities">Partner With Us</Link>
                    </li> */}
                      <li className={""}>
                        <a href={process.env.BASE_URL + "/career"}>Career</a>
                      </li>
                      <li className={""}>
                        <Link href="/media">
                          <a>Media Coverage</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/faq">
                          <a>FAQs</a>
                        </Link>
                      </li>
                      <li className={""}>
                        <Link href="/our-labs-and-technology">
                          <a>Our Labs & Technology</a>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <br />
                  <br />

                  <div
                    id="contact-details"
                    className={`${styles.contactinfo} ${styles.colxs12} ${styles.colsm6} ${styles.colmd3}`}
                  >
                    <h2>Follow us on</h2>
                    <div className={styles.followUs__icon}>
                      <span className="cur_pointer">
                        <Link
                          target="_blank"
                          href="https://www.instagram.com/redcliffelabs/"
                          className={styles.followUs__link}
                        >
                          <a className={styles.nextTab} target="_blank">
                            <AiOutlineInstagram />
                          </a>
                        </Link>
                      </span>
                      <span className="cur_pointer">
                        <Link
                          target="_blank"
                          href="https://www.facebook.com/RedcliffeLabs/"
                          className={styles.followUs__link}
                        >
                          <a className={styles.nextTab} target="_blank">
                            <FaFacebookF />
                          </a>
                        </Link>
                      </span>
                      <span className="cur_pointer">
                        <Link
                          target="_blank"
                          href="https://twitter.com/redcliffelab"
                          className={styles.followUs__link}
                        >
                          <a className={styles.nextTab} target="_blank">
                            <FaTwitter />
                          </a>
                        </Link>
                      </span>
                      <span className="cur_pointer">
                        <Link
                          target="_blank"
                          href="https://www.linkedin.com/company/redcliffe-labs/"
                          className={styles.followUs__link}
                        >
                          <a className={styles.nextTab} target="_blank">
                            <FaLinkedinIn />
                          </a>
                        </Link>
                      </span>
                      <span className="cur_pointer">
                        <Link
                          target="_blank"
                          href="https://www.youtube.com/c/RedcliffeLabs"
                          className={styles.followUs__link}
                        >
                          <a className={styles.nextTab} target="_blank">
                            <FaYoutube />
                          </a>
                        </Link>
                      </span>
                    </div>

                    <h2 className={styles.contactUsH2}>Contact </h2>
                    <div className={styles.contactUs__icon}>
                      <div className={`${styles.contactIconsDiv} link`}>
                        <a
                          href="mailto:care@redcliffelabs.com"
                          className={styles.followUs__link}
                        >
                          <FiMail color="#0a406b" />
                        </a>
                        <a href="mailto:care@redcliffelabs.com">
                          care@redcliffelabs.com
                        </a>
                      </div>

                      <div className={`${styles.contactIconsDiv} link`}>
                        <a
                          href="tel:+918988980606"
                          className={styles.followUs__link}
                        >
                          <FiPhone color="#0a406b" />
                        </a>

                        <a href="tel:+918988980606">898 898 0606</a>
                      </div>

                      <div className={`${styles.contactIconsDiv} link`}>
                        <Link href="/query">
                          <a className={styles.followUs__link}>
                            <FaQuestion />
                          </a>
                        </Link>

                        <Link href="/query">
                          <a>Query</a>
                        </Link>
                      </div>
                    </div>
                    <li className={""} style={{ listStyle: "none" }}>
                      <a
                        href="https://www.dmca.com/Protection/Status.aspx?ID=1b99e4c6-1519-4b52-b455-ec7671f343f9&cdnrdr=1&refurl=https://redcliffelabs.com/"
                        title="DMCA.com Protection Status"
                        className="dmca-badge"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {" "}
                        <Image
                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/cc7ba6e2-c912-4fc4-9064-c09b5128fc48.png"
                          alt="DMCA.com Protection Status"
                          width="80"
                          height="25"
                          // className={styles.dmcaicon_4444}
                          loading="lazy"
                        />
                      </a>
                      <p style={{ fontSize: "10px" }}>
                        The Content on this website is DMCA protected
                      </p>
                    </li>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.NewsLetter}>
              <div className={`${styles.copyright} ${styles.copyNews}`}>
                <Link href="/">
                  <a>Redcliffe Labs&nbsp;</a>
                </Link>
                <p style={{ width: "100%" }}>
                  {" "}
                  © 2023 - 2024. All rights reserved.
                </p>
              </div>
              <form
                onSubmit={handelNewsLetter}
                className={styles.newsLetterForm}
              >
                <h3>Subscribe To Our Newsletter</h3>
                <div className={styles.inputNewsLetter}>
                  <input
                    placeholder="Enter Email ID"
                    type="email"
                    required
                    value={newsLetter}
                    onChange={(e) => {
                      setNewsLetter(e.target.value), validateEmail(e);
                    }}
                  />
                  <button disabled={!emailError == ""} type="submit">
                    Submit
                  </button>
                </div>
                <span className={styles.error}>{emailError}</span>

                <p>
                  <span>{thankYourSub}</span>
                </p>

                {/* {successMsg ?  newsletterDetail?.status ? ( <SuccessModel status={newsletterDetail?.status} /> ): null}  */}
              </form>
            </div>
            <hr
              style={{
                margin: "2rem 0",
                border: "0",
                borderTop: "1px solid #ddd",
              }}
            />
            <div className={styles.bottom_content}>
              <div
                className={styles.copyright}
                style={{
                  display: "flex",
                  // alignItems: "center",
                  justifyContent: "flex-start",
                }}
              >
                <p
                  style={{ margin: "0", marginTop: "0rem" }}
                  className={styles.footerMargin}
                >
                  Disclaimer: As per &quot;Pre-Natal Diagnostic Techniques
                  (Regulation and prevention of Misuse) Act, 1994&quot;, our
                  labs strictly does not determine the sex of the fetus.
                </p>
              </div>
              <div className={styles.social_icons}>
                <div className="link">
                  <Link href="/terms-of-use">
                    <a>Terms of Use</a>
                  </Link>
                </div>
                <div className="link">
                  <Link href="/privacy-policy">
                    <a>Privacy Policy</a>
                  </Link>
                </div>
              </div>
              <div className={`${styles.copyright} ${styles.newBottomLogo}`}>
                <Link href="/">
                  <a>Redcliffe Labs</a>
                </Link>{" "}
                <p className={styles.rightsText} style={{ width: "100%" }}>
                  {" "}
                  © 2023 - 2024. All rights reserved.
                </p>
              </div>
            </div>
            <div className={styles.bottomcontent}></div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default Footer;
