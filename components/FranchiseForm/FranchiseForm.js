import React, { useState,useEffect } from "react";
import { FaUserCircle, FaMapPin } from "react-icons/fa";
import { useSelector, useDispatch,connect } from "react-redux";
// import { getCall, postFrenchiseInfo } from "../../../Redux/Actions";
// import { useLocation } from "react-router-dom";
// import PatientActions from  "../../../components/Cart/PatientDetailsAction"
import  "../../components/Franchise/Franchiseformmodule.css";

function FranchiseForm(props) {
  const location = useLocation();
  const dispatch = useDispatch();
  const [userNumber, setUserNumber] = useState("");
  const [userMessage, setMessage] = useState("");
  const [userName, setUserName] = useState("");
  const [userCity, setUserCity] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneEror] = useState("");
  const [displayCityList, setDisplay] = useState(true);
  const [loginForm, setLoginForm] = useState(true);
  const [success, setSucess] = useState(false);
  const [checkboxState, setCheckboxState] = useState(true);

  var url = `https://redcliffelabs.com${location.pathname}`;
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

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 1
  const handelPhoneChange = (e) => {
    setUserNumber(e.target.value);
    setPhoneEror("");
  };

  //handel submit
  const handelSubmit = (e) => {
    e.preventDefault();
    const checkVal = validatePhoneNumber();

    if (checkVal) {
      const body = {
        name: userName,
        mobile: userNumber,
        city_name: userCity,
        message: userMessage,
        url:"https://redcliffelabs.com/franchising-opportunities"
      };

      setUserNumber("");
      setUserName("");
      setMessage("");
      setUserCity("");
      setSucess(true);
      setTimeout(() => {
        setSucess(false);
      }, 2000);
      dispatch(postFrenchiseInfo(body));
    }
  };

  //handel city change
  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    setDisplay(true);
  };

  //GETTING DATA FROM STORE (CITIES NAME) STARTS HERE
  const navCity = useSelector((state) => state.navCityList);
  const { navCities } = navCity;
  const citiesFromArray = navCities;

  //set input city
  const setInputcity = (val) => {
    setUserCity(val);
    setDisplay(false);
  };

  //handelchange
  const handleCheckChange = (e) => {
    setCheckboxState(!checkboxState);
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


  useEffect(() => {
    const userFromLocal = JSON.parse(localStorage.getItem("user"));
    var token = userFromLocal?.token;
    if (token) {
      props?.getProfileDetails(token)
    }
  }, []);


  useEffect(() => {
    if (props?.userProfile?.username && props?.userProfile?.fullname) {
        setUserNumber(props?.userProfile?.phonenumber);
        setUserName(props?.userProfile?.fullname);
    }
  }, [props?.userProfile]);
  
  
  return (
    <div className="franchiseForm">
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
            style={{ padding: "0", marginBottom: "0px" }}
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
          {userCity !== "" ? (
            <div
              className=""
              id="cityList"
              // style={{ border: "1px solid gainsboro" }}
            >
              {userCity !== "" && citiesFromArray && citiesFromArray.cities
                ? citiesFromArray.cities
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
                                displayCityList ? "cityLIstLP" : "displayNone"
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
          ) : null}

          <div>
            <textarea
              placeholder="Type your message here*"
              value={userMessage}
              required
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>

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
export default connect(mapStateToProps, mapDispatchToProps)(React.memo(FranchiseForm))
