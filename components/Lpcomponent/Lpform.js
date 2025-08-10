import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdEmail } from "react-icons/md";
import { FaMapPin, FaUserCircle } from "react-icons/fa";
import { RiWhatsappFill } from "react-icons/ri";
import { ImCross } from "react-icons/im";
import { AiOutlineCloseCircle } from "react-icons/ai"
import "react-responsive-modal/styles.css";
import { BsPaperclip } from "react-icons/bs";
import { useAddLeadMutation, useAddLeadLabMutation } from "../../src/services/getCityApi"
import * as styles from "./Lpform.module.css";
import { Modal, Paper } from "@mui/material";


//IMPORTING ACTIONS FOR REEDUX API CALL
// import { getCall, getCity, uploadLp } from "../../state/actionCreators";

// import "./Lp.css";
import { useRouter } from "next/router";
import {
  verifyUserName,
  verifyUserNumber,
  verifyUserNumberOnBlur,
  verifyUserEmailOnBlur,
  checkSubmitEnable,
  getFormattedNumber,
} from "./FormValidationFunction";
import { useDeviceType } from "../../customHooks";

const LpForm = ({
  position,
  CityList,
  packPrice,
  butname,
  title,
  sub_title,
  formId,
  focusInput,
  // buttonId,
  LpTop,
  isLp,
  isImagine,
  isMobile,
  upload,
  lpNumber,
  emailType,
  ref,
  emailTitle,
  location,
}) => {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();

  const router = useRouter();
  const fileRef = useRef(null);
  const [popUpTimeout, setPopUpTimeout] =useState(60000);
  const [userName, setUserName] = useState("");
  const [nameError, setNameError] = useState("");

  const [userNumber, setUserNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const [userEmail, setUserEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [fileSelected, setFileSelected] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");

  const [testName, setTestName] = useState("");
  const [testError, setTestError] = useState("");

  const [userCity, setUserCity] = useState("");
  const [typedCityName, setTypedCityName] = useState("");
  const [displayCityList, setDisplayCityList] = useState(false);
  const [cityError, setCityError] = useState("");

  const [optIn, setOptIn] = useState(true);

  const [submitEnable, setSubmitEnable] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);

  const callDetails = useSelector((state) => state.getCallReducer);
  const success = callDetails?.success ?? false;

  const uploadResp = useSelector((state) => state.uploadLpReducer);
  const uploadSuccess = uploadResp?.success ?? false;
  const [disable, setDisable] = useState(true);
  const navCity = useSelector((state) => state.navCityListReducer);
  const citiesFromArray = navCity?.navCities?.cities ?? [];
  const [addLead] = useAddLeadMutation()

  const [addLeadLab] = useAddLeadLabMutation()
  // const inputEl = useRef();
  // useEffect(() => {

  //   if (window.screenY == 0) {
  //     inputEl.current.focus();
  //   }
  // }, []);

  const getNumber = () => {
    if (isImagine) {
      return "898 898 0101";
    } else if (isLp && lpNumber) {
      return lpNumber;
    } else {
      return "898 898 8585";
    }
  };
  const number = getNumber();

  const getLeadSource = () => {
   
    
    if (router.pathname.includes("/lp-taboola/")) {
       return "taboola_lp";
    }
    else if (router.pathname.includes("/lp/fb/")) {
      return "facebook_lp"
    }
    else if(router.pathname.includes("/lp/sms/")){
      return "sms_lp"
    } 
    else if (router.pathname.includes("/google/radiology-services") || router.pathname.includes("/lp/Imaging/vl/radiology-services")) {
      return "imaging_lp"
    }
      
    else if (router.pathname.includes("/lp/") || router.pathname.includes("/lp8/") || router.pathname.includes("/lp/affiliate/sms/") || router.pathname.includes("/lp-display/")) {
      return "google_lp"
    }
      else {
      return deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web";
    }
  };
  
  const leadSource = getLeadSource();


  const isLp1 = router.pathname.includes("/lp1/") ? true : false;

  // var url = `https://redcliffelabs.com${router?.asPath}/top`;
  var url = ''
  if (typeof window !== 'undefined') {
    url = `https://redcliffelabs.com/${window.location.pathname}/top${
      window.location.search ? window.location.search : ''
    }`
  }


  //var url = `https://redcliffelabs.com${router.pathname}/${position}`;

  useEffect(() => {
    if (success === true || uploadSuccess === true) {
      setOpenSuccessModal(true);
      // setTimeout(() => {
      //   setOpenSuccessModal(false);
      // }, 5000);
    }
  }, [success, uploadSuccess, dispatch]);


  const submitEnableDisable = () => {

    const basicVerify = checkSubmitEnable(
      userName,
      userNumber,
      userCity,
      "withoutPrefix",
      nameError,
      phoneError
    );

    // IF EMAIL IS REQUIRED
    let emailVerify = true; //Note True By Default
    if (emailType && !(userEmail !== "" && emailError === ""))
      emailVerify = false;

    // IF TESTNAME OR PRESCRIPTION IS REQUIRED
    let uploadVerify = true; //Note True By Default
    if (upload) {
      if (
        !(
          (testName !== "" && testError === "" && fileSelected === null) ||
          (testName === "" && fileSelected !== null && fileError === "")
        )
      ) {
        uploadVerify = false;
      }
    }

    // IF ALL CHECKS ARE TRUE
    if (basicVerify && emailVerify) {
      !submitEnable && setSubmitEnable(true);
    } else {
      submitEnable && setSubmitEnable(false);
    }
  };

  //HANDEL USERNAME FUNCTON BELOW THIS COMMENT
  const handelUserName = (e) => {
    const newUserName = e.target.value;
    verifyUserName(newUserName, setUserName, setNameError);
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 1
  const handelPhoneChange = (e) => {

    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(
        newNumber,
        setUserNumber,
        setPhoneError,
        "withoutPrefix"
      );
    } else {
      e.target.value = getFormattedNumber(userNumber);
    }
  };

  //VALIDATE USERNUMBER ON BLUR
  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userNumber, setPhoneError, "withoutPrefix");
  };

  const handelUserEmail = (e) => {
    setUserEmail(e.target.value);
    setEmailError("");
  };

  const handleEmailValidationOnBlur = () => {
    verifyUserEmailOnBlur(userEmail, setEmailError);
  };

  const getCityList = () => {
    if (citiesFromArray.length === 0) {
      //   dispatch(getCity());
    }
  };

  const handelTypedCityChange = (e) => {
    setUserCity(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setCityError("");
    if (!e.target.value.match(characterRegex)) {
      setCityError("invalid city name");
    }
    if (e.target.value == "") {
      setCityError("");
    }
    !displayCityList && setDisplayCityList(true);
  };

  const handleCitySelect = (value) => {
    setUserCity(value);
    setTypedCityName(value);
    setDisplayCityList(false);
  };

  // TEST NAME CHANGE
  const handleTestNameChange = (e) => {
    const regex = /^[ ]+/;
    const regex2 = /\s{2,}/;
    let newTestName = e.target.value;
    setTestName(newTestName);
    if (
      !(newTestName.match(regex) === null && newTestName.match(regex2) === null)
    ) {
      setTestError("Enter Valid Test Name");
    } else {
      testError && setTestError("");
    }
  };

  // FILE SELECTION AND VALIDATION
  const handelFileChange = (e) => {

    let newFile = e.target?.files[0] ?? null;
    if (newFile) {
      let newFileName = newFile.name;
      if (newFileName.length > 21) {
        newFileName =
          newFileName.substring(0, 8) + "....." + newFileName.slice(-8);
      }
      let newFileSize = newFile.size;
      if (newFileSize > 5000000) {
        setFileError("File size should be less than 5 MB");
        // const filePath = e.target.value;
      } else {
        setFileError("");
      }
      setFileSelected(newFile);
      setFileName(newFileName);
      setTestName("");
      setTestError("");
    }
  };

  // const handelFileChange = (e) => {

  //   let newFile = e.target?.files[0] ?? null;

  //   if (newFile) {
  //     let newFileSize = newFile.size;
  //     if (newFileSize < 5000000) {
  //       let newFileName = newFile.name;
  //       if (newFileName.length > 25) {
  //         newFileName =
  //           newFileName.substring(0, 14) + "..." + newFileName.slice(-8);
  //       }
  //       setFileSelected(newFile);
  //       setFileName(newFileName);
  //       setFileError("");
  //     } else {
  //       setFileSelected(null);
  //       setFileName("");
  //       setFileError("File size should be less then 5 MB");
  //     }
  //     setTestName("");
  //     setTestError("");
  //   }
  // };

  const handleFileClear = () => {

    setFileSelected(null);
    setFileName("");
    setFileError("");
    setTestName(""); // Redundant
    fileRef.current.value = ""; //Imp ,else you cannot select same file consecutively (i.e select A-> Remove A-> Select A)
  };

  const handelSubmit = async (e) => {
    e.preventDefault();

    if (upload) {
      let formData = new FormData();
      formData.append("name", userName);
      formData.append("mobile", userNumber);
      // formData.append("source", "google_lp");
      formData.append("address", userCity);
      formData.append("city", userCity);
      formData.append("source", leadSource);
      formData.append("url", url);
      if (fileSelected) {
        formData.append("image", fileSelected);
      } else {
        formData.append("testname", testName);
      }
      await addLead(formData);
      setOpenSuccessModal(true)
    } else {
      const body = {
        optin: optIn,
        name: userName,
        phone_no: userNumber,
        source: leadSource,
        email: userEmail,
        city: userCity,
        url,
      };

      await addLeadLab(body);
      setOpenSuccessModal(true)
    }

    setUserNumber("");
    setUserName("");
    setUserCity("");
    setTypedCityName("");
    setUserEmail("");
    setFileName("");
    setFileSelected(null);
    setTestName("");
  };

  const onCloseSuccessModal = () => {
    setOpenSuccessModal(false);
  };

  useEffect(() => {
    setUserNumber("");
    setUserName("");
    setUserCity("");

    setPhoneError("")
    setNameError("");
    setFileError("");


  }, [router?.asPath])

  useEffect(() => {
    if (
      phoneError != "" ||
      nameError != "" ||
      userName == "" ||
      userNumber == "" ||
      userCity == "" || 
      cityError != "" ||
      testError != ""
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [phoneError, nameError, userName, userNumber, userCity, cityError, testError]);

  // SUCCESS MODAL
  const SuccessModal = ({ number }) => {
    return (
      <div
        className="SuccessMsg_upload  w_90"

      >
        <h2>
          We have received your information. We shall call you in few minutes to
          confirm the details. For any queries please call us at &nbsp;
          <a href={`tel:+91-${number}`} style={{ color: "blue" }}>
            {number}
          </a>{" "}
          - Team Redcliffe Labs
        </h2>
      </div>
    );
  };

  // const genFormId = () => {
  //   if (isMobile && formId) {
  //     return `Mobile${formId}`;
  //   } else if (!isMobile && formId) {
  //     return formId;
  //   } else if (!isMobile && !formId) {
  //     return "normalForm";
  //   }
  // };

  submitEnableDisable();

  // upload = true;     // For Testing
  // emailType = true;  // For Testing
  return (
    <form onSubmit={handelSubmit} id="LpForm" onMouseEnter={getCityList} className="mainLp" >
      <div className="form__div" onClick={()=>setPopUpTimeout("600000")}>
        {/* <h4>Book Test</h4> */}

        {emailType && emailTitle !== "" ? null : isLp && title == "" ? null : ( // <h4 className="staticHeader">{emailTitle}</h4> null
          <h4>{title ? title : "Book Your Test" }</h4>
        )}

        <p style={{fontSize:'1.7rem', padding:'0px 0px', color:'#666'}}>{sub_title ? sub_title : ""}</p>

        {isLp && packPrice >= 399 ? (
          <div className="freeHome">
            {" "}
            <span style={{ fontWeight: "400" }}>With</span> FREE HOME SAMPLE
            COLLECTION
          </div>
        ) : null}

        {upload && !isImagine ? (
          <p style={{ fontSize: "1.7rem" }}>
            Select from our range of 3600+ tests
          </p>
        ) : null}
        {isImagine ? (
          <p style={{ fontSize: "1.7rem" }}>
            with the largest radiology network in India
          </p>
        ) : null}

        {/* USER NAME */}
        <div>
          <div className="form__input">
            <span className="userIcon" style={{ height: "auto" }}>
              <FaUserCircle />
            </span>
            <div className="inputDiv">
              <input
              id="zywWhS7eKC"
                type="text"
                placeholder="Enter Name"
                style={{ border: "none" }}
                // onClick={() => focusInput && focusInput(false)}
                // onBlur={() => focusInput && focusInput(true)}
                onChange={(e) => handelUserName(e)}
                value={userName}
              // autoFocus
              // ref={inputEl}
              />
            </div>
          </div>
          <span className="FormError">{nameError}</span>
        </div>

        {/* USER NUMBER */}
        <div>
          <div className="form__input">
            <span className={styles.numIcon}>+91</span>
            <div className={styles.inputDiv}>
              <input
              id="zn19vtwW13"
                type="text"
                placeholder="Enter Phone Number"
                // onClick={() => focusInput && focusInput(false)}
                onBlur={handlePhoneValidationOnBlur}
                // required
                style={{ border: "none" }}
                onChange={(e) => handelPhoneChange(e)}
                value={userNumber !== "" ? getFormattedNumber(userNumber) : ""}
              />
            </div>
          </div>
          <span className={styles.FormError}>{phoneError}</span>
        </div>

        {/* USER EMAIL */}
        {emailType ? (
          <div>
            <div className={styles.form__input}>
              <span className={styles.userIcon}>
                <MdEmail />
              </span>
              <div className={styles.inputDiv}>
                <input
                id="rlQpeXV2Ci"
                  type="text"
                  // required
                  placeholder="Enter Email Id"
                  // onClick={() => focusInput && focusInput(false)}
                  onChange={(e) => handelUserEmail(e)}
                  onBlur={handleEmailValidationOnBlur}
                  value={userEmail}
                />
              </div>
            </div>
            <span className={styles.FormError}> {emailError}</span>
          </div>
        ) : null}

        {/* USER CITY */}
        <div className={styles.citySelect} style={{ marginBottom: "2rem" }}>
          <span className={styles.locIcon}>
            {" "}
            <FaMapPin />{" "}
          </span>

          <input
          id="PKydt5tXuh"
            type="text"
            // onBlur={()=> setCityFocus(true)}
            placeholder="Enter City"
            onChange={(e) => handelTypedCityChange(e)}
            style={{ border: "none" }}
            value={userCity}
          />
                <span className={styles.cityError}>{cityError}</span>
          {/* <AiFillCaretDown /> */}
          {/**CITY LIST ARRAY BELOW */}
           {displayCityList && userCity !== "" && (
            <div className={styles.cityList} id="cityList">
              {CityList?.cities?.filter((name) =>
                name.toLowerCase().includes(userCity.toLowerCase())
              )
                .map((values, index) => {
                  if (index < 2) {
                    return (
                      <>
                        <div
                          onClick={() => handleCitySelect(values)}
                          key={index}
                          className={
                            displayCityList
                              ? styles.cityLIstLP
                              : styles.displayNone
                          }
                        >
                          <span>{values}</span>
                        </div>
                      </>
                    );
                  }
                })}
            </div>
          )} 
          
        </div>


        {/* UPLOAD PRESCRIPTION */}
        {upload ? (
          <div>
            <div className={styles.form__input}>
              <div
                className={styles.inputDiv}
                style={{ padding: "0px 1rem 0 2rem" }}
              >
                <input
                  type="text"
                  value={fileSelected ? fileName : testName}
                  onChange={(e) => handleTestNameChange(e)}
                  placeholder="Mention test or upload.."
                  disabled={fileSelected !== null ? true : false}
                  style={{ width: "100%" }}
                  className={fileSelected ? styles.selectedFile : ""}
                />
              </div>

              {fileSelected && (
                <div className={styles.crossIcon} onClick={handleFileClear}>
                  <ImCross style={{ fontSize: "1.5rem" }} />
                </div>
              )}

              <div style={{ height: "100%", backgroundColor: "#31ccb0" }}>
                <label
                  htmlFor="upload"
                  // style={{ fontSize: "1.9rem", color: "gray" }}
                  className={styles.userIcon}
                  style={{
                    height: "100%",
                  }}
                >
                  {/* <span className={styles.userIcon} style={{ height: "auto" }}> */}
                  <BsPaperclip color="#fff" />
                  {/* </span> */}
                </label>
                <input
                  type="file"
                  ref={fileRef}
                  id="upload"
                  style={{ border: "none" }}
                  className={styles.visuallyHidden}
                  // placeholder={previewName}
                  onChange={handelFileChange}
                  accept=".png, .jpg, .jpeg, .pdf"
                />
              </div>
            </div>

            <span className={styles.FormError}>
              {" "}
              {fileSelected
                ? fileError
                  ? fileError
                  : ""
                : testError
                  ? testError
                  : ""}
            </span>
          </div>
        ) : null}

        {/* WHATSAPP OPTIN DIV (SHOWN ONLY WHEN UPLOAD IS FALSE) */}
        {!upload ? (
          <div className={styles.LP_opt_Div}  >
            <input
              type="checkbox"
              onChange={() => setOptIn(!optIn)}
              // defaultChecked={true}
              checked={optIn}
              style={{ width: "22px", height: "22px" }}
            />
            <span className={styles.watsap}>
              <RiWhatsappFill className={styles.wtsapIcon} />
            </span>
            <span className={styles.textt}>Opt-in for WhatsApp updates </span>
          </div>
        ) : null}

        {/* SUBMIT BUTTON */}
        <button
          // id={buttonId}
          id="LpTop"
          type="submit"
          disabled={disable ? "disabled" : ""}
          className={disable ? `${styles.disabled} ${styles.submitImagine} font_bold` : ` font_bold `}
        >
          {butname ? butname : "SUBMIT"}
        </button>
      </div>

      {/* SUCCESS MODAL (SHOWN AFTER SUCCESSFUL FORM SUBMISSION) */}
      <Modal
        open={openSuccessModal}
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        closeAfterTransition
        className={{
          modal: styles.customModal,
        }}
        center={true}
        onClose={onCloseSuccessModal}
      >
        <Paper className="successModel paper d_flex flex_colmn d_AIC d_JCC mx_auto">
          <div
          style={{margin:"0rem 5rem 2rem 100%", width:"40px", border:"none"}}
          className="closeIcon my-1 d_flex d_AIC d_JFE border "
            onClick={onCloseSuccessModal}><AiOutlineCloseCircle /></div>
          <SuccessModal

            number={number != "" ? number : " 898 898 8585"} />
            
        </Paper>


      </Modal>
    </form>
  );
};


export default LpForm;
