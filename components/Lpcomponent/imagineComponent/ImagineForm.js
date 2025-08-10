import React, { useState, useEffect } from "react";
import styles from "./ImagineForm.module.css";
import { FaUserCircle } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { BsPaperclip } from "react-icons/bs";
import { useAddLeadMutation } from "../../../src/services/getCityApi"
import { useRouter } from "next/router"
import {AiOutlineCloseCircle} from "react-icons/ai"
 
import { Modal } from "@mui/material";
import Paper from '@mui/material/Paper'
import { useDeviceType } from "../../../customHooks";

function ImagineForm({ id, location, isImagine, CityList }) {

 
  const router = useRouter();
  const deviceType = useDeviceType();
  
  const [disable, setDisable] = useState(true);
  const [url, setUrl] = useState("")
  useEffect(() => {
    setUrl(`https://redcliffelabs.com${router?.asPath}`)
  }, [router?.asPath])

  // const dispatch = useDispatch();
  const [openSuccModel, setSucc] = useState(false);
  const openSucess = () => setSucc(true);
  const closeSuccess = () => setSucc(false);
  

  // const navCity = useSelector((state) => state.navCityListReducer);
  // const citiesFromArray = navCity?.navCities?.cities ?? [];


  const [addLead] = useAddLeadMutation()





  const [userName, setUserName] = useState("");
  const [number, setNumber] = useState("");
  const [userNumber, setUserNumber] = useState("");
  const [userCity, setUserCity] = useState("");
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneEror] = useState("");
  const [displayCityList, setDisplay] = useState(true);
  const [cityError, setCityError] = useState("");

  const [previewError, setFileError] = useState("");

  const [fileSelected, setFileSelected] = useState();
  const [previewName, setPreview] = useState("");
  const [filename, setFilename] = useState("");

  const getLeadSource = () => {
    if (router.pathname.includes("gl/lp/imaging/")) {
      return "imaging_web";
    }
    
    else {
      return deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web";
    }
  }
  const leadSource = getLeadSource();

  //HANDEL USERNAME FUNCTON BELOW THIS COMMENT
  const handelUserName = (e) => {
    setUserName(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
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
  
  const handelPhoneNumber = (e) => {
    if (e.target.value.length <= 10) {
setUserNumber(e.target.value);
    let phoneno = /^\d{10}$/;
    if (e.target.value == "") {
      setPhoneEror("");
    } else if (!e.target.value.match(phoneno) || parseInt(userNumber[0]) < 6) {
      setPhoneEror("Enter a valid number");
    } else {
      setPhoneEror("");
    }}
    else {
      e.target.value=userNumber;
    }
    
    
  };

  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    setDisplay(true);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setCityError("");
    if (!e.target.value.match(characterRegex)) {
      setCityError("invalid city name");
    }
    if (e.target.value == "") {
      setCityError("");
    }
  };

  const handleCitySelect = (value) => {
    setUserCity(value);
    setUserCity(value);
    setDisplay(false);
  };

  
  useEffect(()=>{
    setUserNumber("");
    setUserName("");
    setUserCity("");
    setPreview("");
    setPhoneEror("")
    setNameEror("");
    setFileError("");
    
    
  },[router?.asPath])

  useEffect(() => {
    if (
      phoneError != "" ||
      nameError != "" ||
      userName == "" ||
      userNumber == "" ||
      userCity == "" || cityError != ""
    ) {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [phoneError, nameError, userName, userNumber, userCity, cityError]);

  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  //handel file
  const handelfile = (e) => {
    setFileSelected(e.target?.files[0]);

    var myTruncatedString =
      e.target?.files[0]?.name?.substring(0, 10) + e.target?.files[0]?.type;

    setPreview(myTruncatedString);

    const filePath = e.target.value;
    var allowedExtensions = /(\.png|\.pdf|\.jpg|\.jpeg)$/i;

    if (e.target?.files[0]?.size > 5000000) {
      setFileError("File size should be less then 5 MB");
      setDisable(true);
    } else if (allowedExtensions.exec(filePath)) {
      setPreview(e.target.files[0].name);
      setDisable(false);
      var myTruncatedString =
        e.target?.files[0]?.name.substring(0, 10) +
        "." +
        e.target?.files[0]?.type;

      setPreview(myTruncatedString);

      setFileError("");
      var file = e.target?.files[0];
      getBase64(file).then((data) => {
        setFilename(data);

      });
    } else {
      setFilename("");
      setFileError("invalid file type");
    }
    e.target.value = "";
  };
  const handelFileError = (e) => {
    setPreview(e.target.value);
    setFileError("");
    setFileSelected(false);
  };

  //handelSubmit
  const handelSubmit = async (e) => {
    e.preventDefault();
    const checkVal = validatePhoneNumber();

    if (checkVal) {
      let formData = new FormData();
      formData.append("name", userName);
      formData.append("mobile", userNumber);
      formData.append("source", leadSource);
      formData.append("address", userCity);
      formData.append("city", userCity);
      formData.append("url", url);

      if (fileSelected) {
        formData.append("image", fileSelected);
      } else {
        formData.append("testname", previewName);
      }

      // window.location.hash = "thankyou";

      setUserNumber("");
      setUserName("");
      setUserCity("");
      setPreview("");

      openSucess(true);

      await addLead(formData);
      setFileSelected("")
    }
  };

 
  const SuccessModel = ({ number }) => {
    return (
      <div
        className="SuccessMsg_upload w_80"

      >
        <h2>
          We have received your information. We shall call you in few minutes to
          confirm the details. For any queries please call us at &nbsp;
          <a href={`tel:+91-${isImagine ? "898 898 0101" : number}`} style={{ color: "blue" }}>
            {isImagine ? "898 898 0101" : number}
          </a>{" "}
          - Team Redcliffe Labs
        </h2>
      </div>
    );
  };

  return (
    <div className={styles.newform}>
      <form className={styles.imagineFormTag} onSubmit={handelSubmit}>
        <div className={styles.formimagineDiv}>
          <div className={styles.inputDiv_imagine}>
            <FaUserCircle />
            <input
              onChange={handelUserName}
              value={userName}
              type="text"
              className="normal_text"
              placeholder="Enter Name"
            />
          </div>
          <small className={`${styles.error} normal_text`}>{nameError}</small>
        </div>
        <div className={styles.formimagineDiv}>
          <div className={styles.inputDiv_imagine}>
            <span className={styles.numericFont}>+91</span>
            <input
              type="text"
              className="normal_text"
              onChange={handelPhoneNumber}
              value={userNumber}
              placeholder="Enter Phone Number"
            />
          </div>
          <small className={`${styles.error} normal_text`}>{phoneError}</small>
        </div>
        <div className={styles.formimagineDiv}>
          <div className={styles.inputDiv_imagine} >
            <MdLocationOn />
            <input
              type="text"
              onChange={handelCityChange}
              value={userCity}
              placeholder="Enter City"
              className="normal_text"
            />
          </div>

          {userCity !== "" && displayCityList ? (
            <div className={styles.cityList} id="cityList">
              {CityList?.cities.filter((name) =>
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
                            displayCityList ? styles.cityLIstLP : styles.displayNone
                          }
                        >
                          <span>{values}</span>
                        </div>
                      </>
                    );
                  }
                })}
            </div>
          ) : null}

          <small className={`${styles.error} normal_text`}>{cityError}</small>
        </div>
        <div className={styles.formimagineDiv}>
          <div className={`${styles.inputDiv_imagine2} ${styles.rowRev}`}>
            <label className={styles.clipInputIcon}>
              <BsPaperclip />
              <input
                type="file"
                hidden

                id={id}
                style={{ border: "none" }}
                placeholder="Mention test or  upload.."
                onChange={handelfile}
              />
            </label>
            <div className={styles.upload_imgInput} id="34">
              <input
                type="text"
                value={previewName}
                onChange={handelFileError}
                className="normal_text"
                placeholder="Mention test or upload.."
              />
            </div>
          </div>
          <span className={`${styles.error} normal_text`}>
            {previewError == "" ? null : previewError}
          </span>
        </div>

        <button
          type="Submit"
          disabled={disable ? "disabled" : ""}
          className={disable ? `${styles.disabled} ${styles.submitImagine} font_bold` : `${styles.submitImagine} font_bold `}
        >
          Submit
        </button>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={openSuccModel} onClose={closeSuccess} center>
          <Paper className="w_80 my-4 d_flex d_AIC d_JCC mx_auto flex_colmn">
          <div 
          style={{marginLeft:"100%",marginRight:"5rem", width:"40px", cursor:"pointer" }}
          className="closeIcon d_flex d_JFE d_AIC "
          onClick={closeSuccess} ><AiOutlineCloseCircle /></div>
            <SuccessModel

              number={number != "" ? number : " 898 898 8585"} />
          </Paper>

        </Modal>
      </form>
    </div>
  );
}

export default ImagineForm;
