import React, { useEffect, useState } from "react";
import * as styles from "./contact-us.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { IoLocationSharp, IoCallOutline, IoMailOutline } from "react-icons/io5";
import { FieldError } from "../../components/FieldError";
import { onKeyPress, validation } from "../../common/utils";
import { useGetCityListQuery } from "../../src/services/getCityApi";
import { useAddCallMutation } from "../../src/services/addFeedback";
// import Link from "next/link";
import { useSelector } from "react-redux";
import Head from "next/head";

const ContactUs = () => {
  const { data: CityList, isLoading: cityLoading } = useGetCityListQuery();
  var url = `https://redcliffelabs.com/contact-us`;
  const [addCall] = useAddCallMutation();
  const [cityFocus, setCityFocus] = useState(false);
  const [city, setCity] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [successMsg, setSuccessMsg] = useState(false);
  const [emailError, setEmailError] = useState("");

  const [state, setState] = useState({
    name: "",
    phone_no: "",
    email: "",
    city: "",
    contact: "",
    message: "",
  });

  const userDetails = useSelector((state) => state.loginPageSlice);
  useEffect(() => {
    if (userDetails?.useProfile?.profile?.fullname) {
      setState({
        ...state,
        name: userDetails?.useProfile?.profile?.fullname ?? "",
        phone_no: userDetails?.useProfile?.profile?.phonenumber ?? "",
        email: userDetails?.useProfile?.profile?.email ?? "",
      });
    }
  }, [userDetails]);

  const [error, setError] = useState();
  const onChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
    const newError = validation(state);
    setError({
      ...error,
      [e.target.name]: undefined,
      [e.target.name]: newError.value,
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const error = validation(state);
    setError(error);
    if (!Object.keys(error)?.length) {
      addCall({ ...state, source: "consumer_website", optin: true, url });
      setState({
        ...state,
        name: "",
        phone_no: "",
        email: "",
        city: "",
        contact: "none",
        message: "",
      });
      setSuccessMsg(true);
      setTimeout(() => {
        setSuccessMsg(false);
      }, 3000);
    }
  };

  const handleMobileNumber = (e) => {
    onChange(e);
    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setPhoneError("");
    } else if (
      !e.target.value.match(phoneno) ||
      parseInt(e.target.value[0]) < 6
    ) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const handleEmailChange = (e) => {
    onChange(e);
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


  return (
    <>
      <Head>
        <title>
          Redcliffe Labs Contact Details | Redcliffe Labs Office Location
        </title>
        <meta
          name="description"
          content="We are here to help you with all your health needs. Get in touch with us for all your queries. Contact us at +91 898 898 8787 or click to fill out the form and we will contact you."
        />
      </Head>
      <Header />

      <div className={styles.contact_usDiv}>
        <div className={styles.Main_container}>
          <div className={styles.contactLeftSide}>
            <h1>Contact Us</h1>
            <p className={styles.MobileView}>Need Help?</p>
            <span className={styles.MobileView}>
              We would love to hear from you!
            </span>
            <p className={styles.WebView}>
              Need Help? We would love to hear from you!
            </p>
          </div>
          <div className={styles.contactRightSide}></div>
        </div>
      </div>

      <div className={styles.contact_usForm}>
        <div className={styles.contact_Address}>
          <div className={styles.urls}>
            <span className={styles.homeUrl}>Home</span>
            <span className={styles.borderUrl}></span>
            <span className={styles.ContactUrl}>Contact Us</span>
          </div>
          <div className={styles.mobile_urls}>
            <span className={styles.Contact_Url}></span>
          </div>
          <div className={styles.addressDiv}>
            <h2>Head Office</h2>
            <p>
              H 55 Electronic City, Sector 63, Noida, Uttar Pradesh - 201301
            </p>
            <span className={styles.locationIcon}>
              <IoLocationSharp />
            </span>
            <a href="https://goo.gl/maps/by8mJDP1SharUVMSA">
              <span
                className={`${styles.address_heading} ${styles.getDirectionULine}`}
              >
                Get Directions
              </span>
            </a><br/>         
            <a href="tel:+91 898 898 8787">
              {/* {" "} */}
              <span className={styles.address_icon}>
                <IoCallOutline />
              </span>
              <span className={styles.address_heading}>+91 898 898 8787</span>
            </a><br/>
            {/* <p>Call our Experts</p> */}
            <a href="mailto:care@redcliffelabs.com">
              <span className={styles.address_icon}>
                <IoMailOutline />
              </span>
              <span className={styles.address_heading}>
                care@redcliffelabs.com
              </span>
            </a>
            {/* <p>Email us</p> */}
          </div>
          <div className={styles.addressDiv}>
            <h2>Regional Office</h2>
            <p>
               704, 7th Floor, Tower C, Unitech cyber park, Sector 39, Gurugram, Haryana 122002
            </p>
            <span className={styles.locationIcon}>
              <IoLocationSharp />
            </span>
            <a href="https://maps.app.goo.gl/qwL5sH1mnUQKbFnh6">
              <span
                className={`${styles.address_heading} ${styles.getDirectionULine}`}
              >
                Get Directions
              </span>
            </a><br/>
            <a href="tel:+91 898 898 8787">
              {/* {" "} */}
              <span className={styles.address_icon}>
                <IoCallOutline />
              </span>
              <span className={styles.address_heading}>+91 898 898 8787</span>
            </a><br/>
            {/* <p>Call our Experts</p> */}
            <a href="mailto:care@redcliffelabs.com">
              <span className={styles.address_icon}>
                <IoMailOutline />
              </span>
              <span className={styles.address_heading}>
                care@redcliffelabs.com
              </span> 
            </a>
            {/* <p>Email us</p> */}
          </div>
        </div>
        <div className={styles.contact_Form}>
          <p>
            Our experts & support team is here to answer any and all of your
            queries.
          </p>
          <form onSubmit={onSubmit}>
            <div className={styles.contactSForm}>
              <div className={styles.bottom_form}>
                <div
                  className={`${styles.d_flex} ${styles.flex_column} ${styles.formInputDiv}`}
                >
                  <label className={styles.labels}>ENTER NAME</label>
                  <input
                    value={state.name}
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    onChange={onChange}
                    className={styles.contactInput}
                  />
                  <FieldError text={error?.name} />
                </div>

                <div
                  className={`${styles.d_flex} ${styles.flex_column} ${styles.formInputDiv}`}
                >
                  <label className={styles.labels}>MOBILE NUMBER</label>
                  <input
                    value={state.phone_no}
                    type="text"
                    name="phone_no"
                    onChange={handleMobileNumber}
                    onKeyPress={onKeyPress}
                    placeholder="Enter Mobile Number"
                    className={styles.contactInput}
                  />
                  {error?.phone_no ? (
                    <FieldError text={error?.phone_no} />
                  ) : (
                    <span className={styles.error}>{phoneError}</span>
                  )}
                </div>
              </div>

              <div className={styles.bottom_form}>
                <div
                  className={`${styles.d_flex} ${styles.flex_column} ${styles.formInputDiv}`}
                >
                  <label className={styles.labels}>EMAIL ID</label>
                  <input
                    type="text"
                    title="Please enter valid email"
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
                    name="email"
                    value={state.email}
                    onChange={handleEmailChange}
                    placeholder="Enter Email Id"
                    className={styles.contactInput}
                  />
                  {error?.email ? (
                    <FieldError text={error?.email} />
                  ) : (
                    <span className={styles.error}>{emailError}</span>
                  
                  )}
                </div>
                <div
                  className={`${styles.d_flex} ${styles.flex_column} ${styles.formInputDiv}`}
                  style={{ position: "relative" }}
                >
                  <label className={styles.labels}>ENTER CITY</label>
                  <input
                    type="text"
                    name="city"
                    onChange={onChange}
                    value={state?.city}
                    placeholder="Enter City"
                    onBlur={() => {
                      setTimeout(() => {
                        setCityFocus(false);
                      }, 500);
                    }}
                    onFocus={() => setCityFocus(true)}
                    className={styles.contactInput}
                  />
                  {state?.city && state?.city !== "" && (
                    <div>
                      {cityLoading ? (
                        <h5></h5>
                      ) : (
                        <div className={styles.cityList}>
                          {cityFocus &&
                            CityList &&
                            CityList.cities
                              .filter((name) => {
                                if (state?.city == "") {
                                  return name;
                                } else if (
                                  name
                                    .toLowerCase()
                                    .includes(state?.city.toLowerCase())
                                ) {
                                  return name;
                                }
                              })
                              .map((filteredName, index) => {

                                if (index <= 1) {
                                  return (
                                    <div
                                      className={styles.cityItem}
                                      key={index}
                                      onClick={() => {
                                        setState({
                                          ...state,
                                          city: filteredName,
                                        });
                                        setCity(filteredName);
                                      }}
                                    >
                                      {" "}
                                      <span>{filteredName}</span>{" "}
                                    </div>
                                  );
                                }
                              })}
                        </div>
                      )}
                    </div>
                  )}
                  <FieldError text={error?.city} />
                </div>
              </div>

              <div
                className={`${styles.d_flex} ${styles.flex_column} ${styles.formInputDiv} ${styles.formInputDiv2}`}
              >
                <label className={styles.labels}>PURPOSE OF CONTACT</label>
                <select
                  className={`${styles.contactSelect} ${styles.selectDropNew}`}
                  name="contact"
                  onChange={onChange}
                  value={state.contact}
                  defaultValue={"none"}
                >
                  <option value="none">Select the reason</option>
                  <option value="Sales Enquiry">
                    Sales Enquiry
                  </option>
                  <option value="Collection centre Enquiry">
                    Collection centre Enquiry
                  </option>
                  <option value="Job Enquiry">Job Enquiry</option>
                  <option value="Media / PR Enquiry">Media / PR Enquiry</option>
                  <option value="Support Related Enquiry">
                       Support Related Enquiry
                  </option>
                </select>
                <FieldError text={error?.contact} />
              </div>
              <div
                className={`${styles.d_flex} ${styles.flex_column} ${styles.textarea}  ${styles.formInputDiv} ${styles.formInputDiv2}`}
              >
                <label className={styles.labels}>ENTER YOUR TEXT</label>
                <textarea
                  placeholder="Max 500 Characters"
                  name="message"
                  onChange={onChange}
                  value={state.message}
                />
                <FieldError text={error?.message} />
              </div>
              <div className={styles.successDiv}>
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
              </div>
              <button className={styles.contact_form_submit} type="submit">
                SUBMIT FEEDBACK
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default ContactUs;
