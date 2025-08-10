import React, { useState, useEffect } from "react";
import "./ContactUsNew.css";
import { connect, useDispatch, useSelector } from "react-redux";
import {
  getCity,
  getCall,
  postFrenchiseInfo,
} from "../../../Redux/Actions";
import { FaUserCircle, FaMapPin } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { useLocation } from "react-router";
import "../../packageDetailsPage/Newlp.css";
import PatientActions from "../../../components/Cart/PatientDetailsAction";
import ImagingLpForm from "../../../components/Redcliffe-Imaging/Homepage/ImagingLpForm";
import { useDeviceType } from "../../customHooks";

function ContactUsNew(props) {
  const deviceType = useDeviceType();
  const { page, telNumber, email, frenchise } = props;

  const [userName, setUserName] = useState("");
  const [userMessage, setMessage] = useState("");
  const [userNumber, setUserNumber] = useState("");
  const [userCity, setUserCity] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneEror] = useState("");
  const [displayCityList, setDisplay] = useState(true);
  const [loginForm, setLoginForm] = useState(true);
  const [success, setSucess] = useState(false);
  const [checkboxState, setCheckboxState] = useState(true);


  useEffect(() => {
    dispatch(getCity());
    const userFromLocal = JSON.parse(localStorage.getItem("user"));
    var token = userFromLocal?.token;
    if (token) {
      props?.getProfileDetails(token);
    }
  }, []);

  //calling city name api

  useEffect(() => {
    if (props?.userProfile?.username) {
      setUserNumber(props?.userProfile?.phonenumber);
      setUserName(props?.userProfile?.fullname);
    } else {
      setUserNumber("");
      setUserName("");
    }
  }, [props?.userProfile]);

  //comment
  //GETTING DATA FROM STORE (CITIES NAME) STARTS HERE
  const navCity = useSelector((state) => state.navCityList);
  const { navCities } = navCity;
  const citiesFromArray = navCities;


  const cityList = useSelector((state) => state.cityList);
  const { cities, loading } = cityList;

  const dispatch = useDispatch();

  //use location imported
  const location = useLocation();

  var url = `https://redcliffelabs.com${location.pathname}${
    frenchise ? "" : "contact-us"
  }`;

  //HANDEL USERNAME FUNCTON BELOW THIS COMMENT
  const handelUserName = (e) => {
    setUserName(e.target.value);
    const characterRegex =/^([A-Za-z]+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("invalid user name");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 2
  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (!userNumber.match(phoneno) || parseInt(userNumber[0]) < 6) {
      setPhoneEror("Enter a valid number");
      return false;
    } else {
      return true;
    }
  };
  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 1
  const handelPhoneChange = (e) => {
    setUserNumber(e.target.value);
    setPhoneEror("");
  };

  const handelSubmit = (e) => {
    e.preventDefault();
    const checkVal = validatePhoneNumber();

    if (checkVal) {
      const body = {
        optin: checkboxState,
        name: userName,
        phone_no: userNumber,
        source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        city: userCity,
        url,
        message: userMessage,
      };

      const frenchiseBody = {
        name: userName,
        mobile: userNumber,
        city_name: userCity,
        message: userMessage,
        url,
      };

      setUserNumber("");
      setUserName("");
      setUserCity("");
      setMessage("");
      setSucess(true);
      setTimeout(() => {
        setSucess(false);
      }, 2000);

      frenchise
        ? dispatch(postFrenchiseInfo(frenchiseBody))
        : dispatch(getCall(body));
    }
  };

  const setInputcity = (val) => {
    setUserCity(val);
    setDisplay(false);
  };

  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    setDisplay(true);
  };

  const handleCheckChange = (e) => {
    setCheckboxState(!checkboxState);
  };

  return (
    <div className="conatactUsNew-Main_div conatactUsNew-Main_div2">
      <div className={frenchise ? "frenchiseBannerNew":"contactUsNew"}>
        <div className="contactUsdiv1">
          <div className="underdiv1">
            <h2
            // style={{
            //   color: " #E5184E",
            //   fontFamily: "fangsong",
            //   fontSize: "45px",
            // }}
            >
              Contact Us
            </h2>
            <p style={{ marginTop: "20px", fontSize: "16px" }}>
              We have an advanced and well-equipped testing laboratory which is
              built in accordance with the globally recognized Standard and a
              complement of highly trained experts and technologists to meet the
              laboratory testing requirements of our patients.
            </p>
            {/* <p style={{ marginTop: "20px", fontSize: "16px" }}>
              Apart from the Noida region, Redcliffe Lab is also a profound
              diagnostic centre all across India because of the patient-led
              approach and accurate screening tests with timely results.
            </p> */}

            {/* for Contact */}

            <div className="contactdetails">
              <div className="contact-inner">
                <div className="contactIconsDiv">
                  <span className="phone">Phone Number:</span>
                  <a className="A-tag phone-1 spa" href={`tel:+91${telNumber}`}>
                    {telNumber}
                  </a>
                </div>
                <div className="contactIconsDiv">
                  <span className="phone">Email:</span>

                  <a
                    className="A-tag phone-1 spa2"
                    href={`mailto:${
                      email != "" ? email : "care@redcliffelabs.com"
                    }`}
                  >
                    {email != "" ? email : "care@redcliffelabs.com"}
                  </a>
                </div>

                <div className="contactIconsDiv">
                  <span className=" phone"> Address:</span>
                  <span className=" A-tag phone-1 spa3">
                    H55 , Electronic City, Noida, Uttar Pradesh 201301
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contactUsdiv2">
          <div className={frenchise ? "frenchiseImg" : "LoginFormDivHome"}>
            {/* <CommonForm /> */}

            {page != "imaging" ? (
              frenchise ? (
                <img
                  src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/9e49f95a-b023-4727-aff1-f4936dbb7805.png"
                  alt="banner"
                />
              ) : (
                <form
                  className={loginForm ? "modal-form login-form " : "hide"}
                  onSubmit={handelSubmit}
                >
                  <div className="form__div">
                    {/* <h4>Book Your Test</h4> */}
                    <h2
                      style={{
                        fontSize: "3rem",
                        margin: "2rem 0",
                        color: "#707070",
                      }}
                      className="ForMargin"
                    >
                      Get In Touch With Us
                    </h2>
                    <p className="para1 ForMargin">
                      Feel Free to Connect With Us For Any Queries
                    </p>
                    <div>
                      <div className="form__input ForMargin">
                        <span className="userIcon">
                          <FaUserCircle />
                        </span>
                        <div className="inputDiv">
                          <input
                            type="text"
                            placeholder="Enter Name"
                            onChange={handelUserName}
                            value={userName}
                          />
                        </div>
                      </div>
                      <span className="FormError">{nameError}</span>
                    </div>

                    {/* <div className="phone_number">
                    +91 */}
                    <div>
                      <div className="form__input numBox ForMargin">
                        <span className="numIcon">+91</span>
                        <div className="inputDiv">
                          <input
                            type="text"
                            placeholder="Enter Phone Number"
                            required
                            onChange={handelPhoneChange}
                            value={userNumber}
                          />
                        </div>
                      </div>
                      <span className="FormError">{phoneError}</span>
                    </div>

                    {/* </div>   */}
                    <div
                      className="citySelect ForMargin"
                      style={{ padding: "0", marginBottom: "8px" }}
                    >
                      <span className="locIcon">
                        {" "}
                        <FaMapPin />{" "}
                      </span>

                      <input
                        type="text"
                        // onBlur={()=> setCityFocus(true)}
                        placeholder="Enter City"
                        onChange={handelCityChange}
                        value={userCity}
                      />

                      {/* <AiFillCaretDown /> */}
                      {/**CITY LIST ARRAY BELOW */}
                    </div>

                    <div
                      className={userCity ? "cityList" : "displayNone"}
                      id="cityList"
                    >
                      {userCity !== "" &&
                      citiesFromArray &&
                      citiesFromArray.cities
                        ? citiesFromArray.cities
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
                                      onClick={() => setInputcity(values)}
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
                              className="cityItem"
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
                    {frenchise ? (
                      <div>
                        <textarea
                          required
                          placeholder="Type your message here*"
                          value={userMessage}
                          onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
                      </div>
                    ) : null}
                    {frenchise ? null : (
                      <div className="opt_Div">
                        <input
                          type="checkbox"
                          onChange={() => handleCheckChange()}
                          defaultChecked
                          style={{
                            width: "22px",
                            height: "22px",
                            marginBottom: "0",
                          }}
                        />
                        <span className="watsap">
                          <RiWhatsappFill
                            style={{ fontSize: "2.5rem", color: "#2bcc57" }}
                          />
                        </span>
                        <span className="textt">
                          Opt-in for WhatsApp updates{" "}
                        </span>
                      </div>
                    )}

                    {success ? (
                      <span className="success">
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
              )
            ) : (
              <ImagingLpForm push={false} upload={true} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const mapStateToProps = (state) => ({
  userProfile: state?.Profile?.profileDate,
});

const mapDispatchToProps = (dispatch) => {
  return {
    getProfileDetails: (token) => {
      dispatch(PatientActions.getProfileDetails(token));
    },
  };
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(React.memo(ContactUsNew));
