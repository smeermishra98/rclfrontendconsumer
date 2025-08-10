import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import styles from "./FooterLp.module.css"
import { getFormattedNumber,verifyUserNumber,verifyUserNumberOnBlur } from "../Lpcomponent/FormValidationFunction";
import { useDeviceType } from "../../customHooks";
import { Hash256 } from "../../common/utils";
function FooterLpNew({ cmsdata }) {
  const deviceType = useDeviceType();
  const [successBtn, setSuccessBtn] = useState(false);
  const [UserName, setUsername] = useState("");
  const [userNumber, setNumber] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneEror] = useState("");
  const [disable, setDisable] = useState(true);
  const [open, setOpen] = useState(false);
  const location = useRouter();

  const handleClose = () => setOpen(false);
  
  useEffect(() => {
    if (UserName == "" || userNumber == "") {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [UserName, userNumber]);

  const getquery = () => {
    if (location.asPath.includes("cms-lp/pharmacy-vital-screening-package")) {
      return (location.query.partner_code);
    }
  };

  const handelSubmit = async (e,id) => {
    e.preventDefault();
    // const checkVal = validatePhoneNumber();
    const lp_url = `${process.env.BASE_URL}${location?.asPath}`;
    const [path, query_param] = lp_url.split("?");
    let url2 = "";
    if (query_param) {
      url2 = path + "/" + id + "?" + query_param;
    } else {
      url2 = path + "/" + id;
    }
    if (verifyUserNumberOnBlur(userNumber, setPhoneEror, "withoutPrefix")) {
      const data = {
        body: {
          name: UserName,
          phone_no: userNumber,
          source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
          partner_code: getquery(),
          url: url2,
        },
      };

      setNumber("");
      setUsername("");
      setSuccessBtn(true);
      setTimeout(() => {
        setSuccessBtn(false);
      }, 3000);
      setPhoneEror("");

      axios.post(
        `${process.env.GENERATE_LEAD}generate-lead-by-user/`,
        data.body
      );
      setOpen(true);
      window.dataLayer = window.dataLayer || [];

      await Hash256(userNumber).then((hash) =>
        window.dataLayer.push({ event: "ei_form_submit", ph256: `${hash}` })
      );
      localStorage.setItem("userfooter",JSON.stringify(userfooter))
      window.Moengage?.track_event("generate_lead", {
        version: "v5",
        name: UserName,
        phone_no: userNumber,
        source: cmsdata?.lead_source ? cmsdata?.lead_source : (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        url: url2,
      });
    }
  };

  let userfooter ={
    phone: userNumber,
    name: UserName,
  }
  let userInfo = {}

  useEffect(()=>{
    try{
      const userInfoData = localStorage.getItem("userfooter")
        if (userInfoData) {
          userInfo = JSON.parse(userInfoData);
          setNumber(userInfo.phone);
          setUsername(userInfo.name);
        }
    }catch (error){
      userInfo = {};
    }
  }, []);
  
  const handelUserName = (e) => {
    setUsername(e.target.value);
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("invalid user name");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };


  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(userNumber, setPhoneEror, "withoutPrefix");
  };

  const handelPhoneChange = (e) => {
    const newNumber = e.target.value.replaceAll("-", "");
    if (newNumber.length <= 10) {
      verifyUserNumber(newNumber, setNumber, setPhoneEror, "withoutPrefix");
    } else {
      e.target.value = getFormattedNumber(userNumber);
    }
  };

  
  return (
    <div className={styles.Lpfooter}>
      <div className={styles.Lpfooter__container}>
      <div className={styles.lpfooter__content}>
        <form onSubmit={(e) => handelSubmit(e, "bottom/version5")} id="LpBottomForm">
          <div className={styles.nameInput}>
            Name
            <input
              id="VxBzDP84kM"
              type="text"
              required
              onChange={handelUserName}
              placeholder="Enter Name"
              value={UserName}
            />
          </div>
          
          <div className={styles.phoneInput}>
            Phone Number
            <input
              id="ndJhe8htjD"
              type="text"
              onChange={handelPhoneChange}
              onBlur={handlePhoneValidationOnBlur}
              placeholder="Enter Phone Number"
              value={userNumber}
              required
            />
          </div>
          

          {successBtn ? (
            <div className={styles.submitButton__lpfooter}>
              <button disabled="disabled" className="btnSuccess" type="submit">
                Success
              </button>
            </div>
          ) : (
            <div className={styles.submitButton__lpfooter}>
              <button
                id="Lpbottom"
                disabled={nameError || disable ? styles.disabled : null}
                className={nameError || disable ? styles.disabled : null}
                type="submit"
              >
                Book Now
              </button>
            </div>
          )}
        </form>
        
      </div>
      <div className={styles.error_container}>
      <span className={styles.FormError}>{nameError}</span>
      <span className={styles.phoneError}>{phoneError}</span>
      <span>{""}</span>
      </div>
      </div> 
    </div>
  );
}

export default FooterLpNew;
