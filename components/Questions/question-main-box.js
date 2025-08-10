import "bootstrap/dist/css/bootstrap.min.css";
import { useRouter } from "next/router";
import React from "react";
import { useDispatch } from "react-redux";
import styles from "../../pages/styles/QuestionBox.module.css";
// import { usePostdetailsMutation } from "../src/services/healthAssesmentApi";
import { useEffect, useState } from "react";

import { physicalDetails } from "../../src/slice/healthAssesmentSlice";
const QuestionMainBox = () => {
  const dispatch = useDispatch();
  const [disable, setDisable] = useState(true);
  const [userName, setUserName] = useState("");
  const [nameError, setNameError] = useState("");
  const [userHeight, setUserHeight] = useState("");
  const [heightError, setheightError] = useState("");
  const [userAge, setUserAge] = useState("");
  const [ageError, setAgeError] = useState("");
  const [gender, setGender] = useState("");
  const [userWeight, setUserWeight] = useState("");
  const [weightError, setweightError] = useState("");
  // const [user, setUser] = useState({
  //   name: "",
  //   age: "",
  //   gender: "",
  //   height: "",
  //   weight: "",
  //   nerror: ''
  // });
  const [height_in, setHeight_in] = useState("cm");
  const [weight_in, setweight_in] = useState("kg");

  // Handle User Name Function
  const handelUserName = (e) => {
    setUserName(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameError("");
    if (!e.target.value.match(characterRegex)) {  
      setNameError("invalid user name");
    }
    if (e.target.value == "") {
      setNameError("");
    }
  };

  // Handle Age Validation
  const handelAge = (e) => {
    //   if (e.target.value.length <= 3) {
    // setUserAge(e.target.value);
    //   if (e.target.value == "") {
    //     setAgeError("");
    //   } else if (!e.target.value.match(age)  || (e.target.value == 0))  {
    //     setAgeError("Enter a valid Age");
    //   } else {
    //     setAgeError("");
    //   }}
    //   else {
    //     e.target.value=userAge;
    //   }
    setUserAge(e.target.value);
    if (e.target.value == "") {
      setAgeError("");
    } else if (e.target.value < 1 || e.target.value > 110) {
      setAgeError("Enter a valid age");
    } else {
      setAgeError("");
    }
  };

  // Handle Height Validation

  const handelHeight = (e) => {
      if (e.target.value.length <= 4) {
      setUserHeight(e.target.value);
      let heights = /^[0-9]*\.?[0-9]*$/;
      if (e.target.value == "") {
        setheightError("");
      } else if (!e.target.value.match(heights) || e.target.value == 0) {
        setheightError("Enter valid value");
      } else {
        setheightError("");
      }
    } else {
      e.target.value = userHeight;
    }
  };

  const handelWeight = (e) => {
    if (e.target.value.length <= 5) {
      setUserWeight(e.target.value);
      let weight = /^[0-9]*\.?[0-9]*$/;
      if (e.target.value == "") {
        setheightError("");
      } else if (!e.target.value.match(weight) || e.target.value == 0) {
        setweightError("Enter valid value");
      } else {
        setweightError("");
      }
    } else {
      e.target.value = userWeight;
    }
  };

  useEffect(() => {
    if (
      nameError ||
      ageError ||
      heightError ||
      weightError ||
      userName == "" ||
      userAge == "" ||
      userHeight == "" ||
      userWeight == ""
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [
    userName,
    nameError,
    userAge,
    ageError,
    userHeight,
    heightError,
    userWeight,
    weightError,
  ]);

  // Store user Inputs
  let name, value, error;
  // function handleInputs(e) {
  //   const characterRegex = /^([A-Za-z]+[ ]?)+$/;
  //   if (!e.target.value.match(characterRegex)) {
  //     alert("invalid user name");
  //   }
  //   name = e.target.name;
  //   value = e.target.value;

  //   setUser({ ...user, [name]: value });
  // }

  const router = useRouter();

  function heightInFt() {
    setUserHeight((0.0328084*userHeight)?.toFixed(2))
  }

  function heightIn() { 
    setUserHeight((userHeight/0.0328084)?.toFixed(2))
  }

  function weightInLbs() {
    setUserWeight((2.20462262185*userWeight)?.toFixed(2));
  }

  function weightInkg() {
    setUserWeight((userWeight/2.20462262185)?.toFixed(2));
  }
  function submitData(e) {
    e.preventDefault();

    const userDetails = localStorage.getItem("user");


    const Token = userDetails && JSON.parse(userDetails).token;


    if (!Token) {
      alert("Please Log In");
      router.push("/");
    } else {
      const userdata = {
        name: userName,
        age: userAge,
        gender: gender,
        hight: userHeight,
        hight_in: height_in,
        weight: userWeight,
        weight_in: weight_in,
      };
      const data = { userData: userdata, Token: Token };
      dispatch(physicalDetails(data));

      router.push("/questions-home/questions");
    }
  }
  return (
    <div>
      <div className="container">
        <div className={` ${styles.mainbox}`}>
          <div className={`row ${styles.titleBox}`}>
            <p className={styles.title}> Health Risk Assessment</p>
          </div>
          <div className={`row ${styles.getstarted}`}>
            <p className={styles.title}>Enter Your details</p>
          </div>

          <form onSubmit={submitData}>
            {/* Name */}
            <div className={`row justify-content-center ${styles.nameInput}`}>
              <input
                className={`form-control shadow-none ${styles.nameInputBox}`}
                type="text"
                name="name"
                placeholder="Name"
                required
                onChange={handelUserName}
                value={userName}
                // value={user.name}
                // onChange={handleInputs}
              />
              <small className={`${styles.error} normal_text`}>
                {nameError}
              </small>
            </div>
            {/* Age and gender */}
            <div className={`row justify-content-center  ${styles.nameInput}`}>
              <div
                className={`col-6  d-flex justify-content-end  ${styles.inputcoldiv}`}
              >
                <input
                  className={`form-control shadow-none ${styles.ageInputBox}`}
                  type="Number"
                  name="age"
                  placeholder="Age"
                  aria-label="default input example"
                  required
                  onChange={handelAge}
                  value={userAge}
                  // value={user.age}
                  // onChange={handleInputs}
                />
              </div>

              <div
                className={`col-6  d-flex justify-content-start  ${styles.inputcoldiv}`}
              >
                <select
                  className={`form-select shadow-none ${styles.select}`}
                  aria-label="Default select example "
                  required
                  // value={user.gender}
                  // onChange={handleInputs}
                  name="gender"
                >
                  <option value="">Gender</option>

                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <small className={`${styles.error} normal_text`}>
                {ageError}
              </small>
            </div>
            <div className={`row  justify-content-center ${styles.nameInput}`}>
              <div
                className={`col-12 d-flex justify-content-center ${styles.inputcoldiv}`}
              >
                <div className={`input-group ${styles.inputGroup}`}>
                  <div>
                    <input
                      type="number"
                      className={`form-control shadow-none ${styles.heightInput}`}
                      placeholder="Height"
                      aria-label="Recipient's username with two button addons"
                      required
                      name="height"
                      onChange={handelHeight}
                      value={userHeight}
                    />
                  </div>

                  <div className={styles.cmft}>
                    <div className={styles.button}>
                      <input
                        type="radio"
                        id="hcm"
                        name="height_in"
                        className={styles.inputBox}
                        // value={user.height_in}
                        // onChange={handleInputs}
                        onClick={() => heightIn()}
                        defaultChecked
                      />
                      <label
                        className={`btn btn-default ${styles.label}`}
                        htmlFor="hcm"
                      >
                        cm
                      </label>
                    </div>
                    <div className={styles.button}>
                      <input
                        type="radio"
                        id="hft"
                        name="height_in"
                        className={styles.inputBox}
                        onClick={() => heightInFt()}
                      />
                      <label
                        className={`btn btn-default shadow-none ${styles.label}`}
                        htmlFor="hcf"
                      >
                        ft
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <small className={`${styles.error} normal_text`}>
                {heightError}
              </small>
            </div>

            <div
              className={`row d-flex justify-content-center  ${styles.nameInput}`}
            >
              <div
                className={`col-12 d-flex justify-content-center ${styles.inputcoldiv}`}
              >
                <div className={`input-group ${styles.inputGroup}`}>
                  <div>
                    <input
                      type="number"
                      className={`form-control shadow-none ${styles.heightInput}`}
                      placeholder="Weight"
                      aria-label="Recipient's username with two button addons"
                      required
                      name="weight"
                      onChange={handelWeight}
                      value={userWeight}
                      // value={user.weight}
                      // onChange={handleInputs}
                    />
                  </div>

                  <div className={styles.cmft}>
                    <div className={styles.button}>
                      <input
                        type="radio"
                        id="kg"
                        name="weight_in"
                        className={styles.inputBox}
                        onClick={() => weightInkg()}
                        defaultChecked
                      />
                      <label
                        className={`btn btn-default ${styles.label}`}
                        htmlFor="kg"
                      >
                        kg
                      </label>
                    </div>
                    <div className={styles.button}>
                      <input
                        type="radio"
                        id="lbs"
                        name="weight_in"
                        className={styles.inputBox}
                        onClick={() => weightInLbs()}
                      />
                      <label
                        className={`btn btn-default shadow-none ${styles.label}`}
                        htmlFor="lbs"
                      >
                        lbs
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <small className={`${styles.error} normal_text`}>
                {weightError}
              </small>
            </div>
            <div
              className={`row d-flex justify-content-center  ${styles.nameInput}`}
            >
              <div
                className={`col-12 d-flex justify-content-center ${styles.inputcoldiv}`}
              >
                <div className={`d-grid gap-2 ${styles.submitbtndiv}`}>
                  <button  type="submit"
                   disabled={disable ? "disabled" : ""}
                   className={disable ? `${styles.disabled} ${styles.submithrassesment} font_bold` : `${styles.submithrassesment} `}>
                    <a style={{ textDecoration: "none", color: "#fff" }}>
                      Submit
                    </a>
                  </button>
                  {/* <button type="Submit"
          disabled={disable ? "disabled" : ""}
          className={disable ? `${styles.disabled} ${styles.submithrassesment} font_bold` : `${styles.submithrassesment} font_bold `}
        >SUBMIT </button> */}
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuestionMainBox;
