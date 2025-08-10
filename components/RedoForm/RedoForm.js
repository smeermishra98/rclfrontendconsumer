import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { useSelector, useDispatch, connect } from "react-redux";
// import { useLocation } from "react-router-dom";
import styles from "./redoForm.module.css";
import { postRedoFormData } from "../../src/slice/RedoSlice";

function RedoForm(props) {
  const { setOpenSuccessModal, setOpen } = props;
  let breifcase =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/58c0b72f-b0f1-4188-9eaa-1673def08055.svg";

  let ageIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/548f41c9-e761-42d8-ba94-3a2b78995426.svg";

  //   const location = useLocation();
  const dispatch = useDispatch();
  const [userNumber, setUserNumber] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userCity, setUserCity] = useState("");
  const [userAge, setUserAge] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [userEmailError, setUserEmailError] = useState("");
  const [userCityError, setUserCityError] = useState("");
  const [displayCityList, setDisplay] = useState(true);
  const [loginForm, setLoginForm] = useState(true);
  const [success, setSucess] = useState(false);
  const [cityFocus, setCityFocus] = useState("");
  let citiesObj = useSelector((state) => state.city);
  let cities = citiesObj?.navCities;

  //HANDEL USERNAME FUNCTON BELOW THIS COMMENT
  const handelUserName = (e) => {
    setUserName(e.target.value);
    setNameError("");
    let characterRegex = /^[A-Za-z ]+$/;
    if (e.target.value == "") {
      setNameError("");
    } else if (!e.target.value.match(characterRegex)) {
      setNameError("Enter a valid number");
    } else {
      setNameError("");
    }
  };

  const handelPhoneNumber = (e) => {
    setUserNumber(e.target.value);
    setPhoneError("");

    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setPhoneError("");
    } else if (!e.target.value.match(phoneno) || parseInt(userNumber[0]) < 6) {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  //HANDEL EMAIL FUNCTION BELOW THIS COMMENT 1
  const handleEmail = (e) => {
    setUserEmail(e.target.value);
    validateEmail(e);
  };

  // Email Validation
  const validateEmail = (e) => {
    const regex = /^(?=[A-Z0-9@.%+-]{6,254}$)[A-Z0-9.%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
    if (e.target.value === "") {
      setUserEmailError("");
    } else if (e.target.value.match(regex) === null) {
      setUserEmailError("Enter a Valid Email");
    } else {
      setUserEmailError("");
    }
  };

  //HANDEL AGE FUNCTION BELOW THIS COMMENT 1
  const handleAge = (e) => {
    setUserAge(e.target.value);
    if (e.target.value === "") {
      setAgeError("");
    } else if (e.target.value < 5 || e.target.value > 110) {
      setAgeError("Enter a valid age");
    } else {
      setAgeError("");
    }
  };

  // handel submit
  const handelSubmit = (e) => {
    e.preventDefault();

    const body = {
      name: userName,
      phone_number: userNumber,
      city: userCity,
      email: userEmail,
      age: userAge,
    };


    const checkVal = validatePhoneNumber();

    if (checkVal) {
      const body = {
        name: userName,
        phone_number: userNumber,
        city: userCity,
        email: userEmail,
        age: userAge,
        package: props?.packId,
      };


      setUserNumber("");
      setUserName("");
      setUserEmail("");
      setUserCity("");
      setUserAge("");
      // setSucess(true);
      // setTimeout(() => {
      //   setSucess(false);
      // }, 2000);
      setOpen(false);
      setOpenSuccessModal(true);
    //   props.postRedoFormData(body);
      dispatch(
        postRedoFormData(body)
      );
    }
  };

  //handel city change
  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    setDisplay(true);
    let characterRegex = /^[A-Za-z ]+$/;
    if (e.target.value == "") {
      setUserCityError("");
    } else if (!e.target.value.match(characterRegex)) {
      setUserCityError("Enter a valid city");
    } else {
      setUserCityError("");
    }
  };

  //set input city
  const setInputcity = (val) => {
    setUserCity(val);
    setDisplay(false);
  };

  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (!userNumber.match(phoneno) || parseInt(userNumber[0]) < 6) {
      setPhoneError("Enter a valid number");
      return false;
    } else {
      return true;
    }
  };

  useEffect((props) => {
    const userFromLocal = JSON.parse(localStorage.getItem("user"));
    var token = userFromLocal?.token;
    if (token) {
      props?.getProfileDetails(token);
    }
  }, []);

  useEffect(() => {
    if (props?.userProfile?.username && props?.userProfile?.fullname) {
      setUserNumber(props?.userProfile?.phonenumber);
      setUserName(props?.userProfile?.fullname);
      setUserEmail(props?.userProfile?.email);
      setUserAge(props?.userProfile?.age);
    }
  }, [props?.userProfile]);

  return (
    <div className={styles.redoForm}>
      <form
        className={
          loginForm ? `${styles.modal_form} ${styles.login_form}` : styles.hide
        }
        onSubmit={handelSubmit}
      >
        <div className={`${styles.form__div} ${styles.redoForm__div}`}>
          <h2 className={`${styles.redoForm_heading} ${styles.ForMargin}`}>
            BUY NOW
          </h2>
          <p className={`${styles.redoForm_para1} ${styles.ForMargin}`}>
            Fill Details To Book Your Device
          </p>
          <div>
            <span className={styles.inputLabel}>Name</span>
            <div
              className={`${styles.form__input} ${styles.redoForm__input} ${styles.ForMargin}`}
            >
              <span className={`${styles.userIcon} ${styles.display_none}`}>
                <FaUserCircle />
              </span>
              <div className={styles.inputDiv}>
                <input
                  required
                  type="text"
                  placeholder="Enter Name"
                  onChange={handelUserName}
                  value={userName}
                  className={styles.inputDiv_name}
                />
              </div>
            </div>
            <span className={styles.FormError}>{nameError}</span>
          </div>

          {/* Email Field */}

          <div>
            <span className={styles.inputLabel}>Email Id</span>
            <div
              className={`${styles.form__input} ${styles.redoForm__input} ${styles.ForMargin}`}
            >
              <span className={`${styles.userIcon} ${styles.display_none}`}>
                <img src={breifcase} alt="breifcase" />
              </span>
              <div className={styles.inputDiv}>
                <input
                  required
                  type="email"
                  placeholder="Enter Email"
                  onChange={handleEmail}
                  value={userEmail}
                />
              </div>
            </div>
            <span className={styles.FormError}>{userEmailError}</span>
          </div>

          <div>
            <span className={styles.inputLabel}>Phone Number</span>
            <div
              className={`${styles.form__input} ${styles.numBox} ${styles.redoForm__input} ${styles.ForMargin}`}
            >
              <span className={`${styles.numIcon} ${styles.display_none}`}>
                +91
              </span>
              <div className={styles.inputDiv}>
                <input
                  type="number"
                  placeholder="Enter Phone Number"
                  required
                  onChange={handelPhoneNumber}
                  value={userNumber}
                />
              </div>
            </div>
            <span className={styles.FormError}>{phoneError}</span>
          </div>

          {/* </div>   */}

          <div className={styles.redoForminput_div}>
            <span className={styles.inputLabel}>City</span>
            <div
              className={`${styles.cityContainer} ${styles.redoForm__inputWidth}`}
            >
              <div
                className={`${styles.citySelect} ${styles.citySelect1} ${styles.ForMargin} ${styles.redoForm__input}`}
                style={{ padding: "0", marginBottom: "0px" }}
              >
                <span className={`${styles.locIcon} ${styles.display_none}`}>
                  {" "}
                  <MdLocationOn />{" "}
                </span>

                <input
                  type="text"
                  onBlur={() => setCityFocus(true)}
                  placeholder="City"
                  onChange={handelCityChange}
                  value={userCity}
                  required
                />
              </div>
              <span className={styles.FormError}>{userCityError}</span>
              {userCity !== "" ? (
                <div
                  className={
                    userCity && userCity !== ""
                      ? styles.newcityList
                      : styles.displayNone
                  }
                  id="cityList"
                >
                  {userCity !== "" && !userCityError && cities.cities
                    ? cities.cities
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
              ) : null}
            </div>

            {/* Age Field */}
            <span className={styles.inputLabel}>Age</span>
            <div
              className={`${styles.form__input} ${styles.redoForm__input} ${styles.redoForm__inputWidth} ${styles.redoForm__inputAge} ${styles.ForMargin}`}
            >
              <span className={`${styles.userIcon} ${styles.display_none}`}>
                <img src={ageIcon} alt="Age" />
              </span>
              <div className={`${styles.inputDiv} ${styles.age_input}`}>
                <input
                  type="number"
                  placeholder="Age"
                  onChange={handleAge}
                  value={userAge}
                  required
                />
              </div>
              <span className={`${styles.FormError} ${styles.ErrorPosition}`}>
                {ageError}
              </span>
            </div>
          </div>

          {success ? (
            <span className={styles.success}>
              Your form has been submitted successfully!
            </span>
          ) : null}
          <button
            type="submit"
            disabled={
              nameError ||
              userEmailError ||
              phoneError ||
              userCityError ||
              ageError
                ? "disabled"
                : ""
            }
            className={
              nameError ||
              userEmailError ||
              phoneError ||
              userCityError ||
              ageError
                ? styles.disabled
                : ""
            }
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
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(React.memo(RedoForm));
