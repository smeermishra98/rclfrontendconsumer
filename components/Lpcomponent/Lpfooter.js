import React, { useState, useEffect } from "react";
// import { StaticImage } from "gatsby-plugin-image";
import { FiMail, FiPhone } from "react-icons/fi";
// import logo from "../../../assets/images/redcliffe-logo.webp"
import Image from "next/legacy/image";
import { useAddLeadLabMutation } from "../../src/services/getCityApi";
import ScrolltoTop from "../Scrolltotop/ScrolltoTop";
import Modal from "react-responsive-modal";
import Popup from "../PopupNotification2/Popup";
import { useDeviceType } from "../../customHooks";
//import { useAddLeadLabMutation } from "../../src/services/getCityApi"

// let time = 60000
let popUpTimeoutId="";
const Footer = ({ footerTel, showFixedFooter ,time}) => {
  const onOpenModal = () => setOpen(true)
  const onCloseModal = () => setOpen(false)
  const [open, setOpen] = useState(false)
  // useEffect(() => {
  //   setTimeout(() => {
  //     onOpenModal();
  //   }, time)
  // }, [])

  useEffect(() => {
    popUpTimeoutId && clearTimeout(popUpTimeoutId);
    popUpTimeoutId=setTimeout(() => {
      onOpenModal();
    }, time)
  }, [time])

  return (
    <>
      <div className="footerLp">
        <div className="footerContainer">
          <div className="footerFirstRow">
            <div className="logoIMg">
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6666d24d-f9ef-44e3-8aa7-5230252a55c7.webp"
                alt="RCL Image"
                width={200}
                height={70}
                // loading="lazy"
                className="logoIMgImg  lazyImg"
              />
            </div>
            <div className="footerDesc">
              <p>
                Redcliffe Labs is an accredited advanced diagnostic laboratory
                that aims at providing top-notch consistent and accurate
                laboratory services with modern technology and equipment all
                inclusive of logistics management.
              </p>
            </div>
          </div>
          <div className="footerSecondRow">
            <div className="footerLogo">
              <span>Contact Us</span>
              <a href="mailto:care@redcliffelabs.com">
                <div
                  style={{ cursor: "pointer" }}
                  className="emailLogo"
                >
                  <span >
                    <FiMail />
                  </span>
                  care@redcliffelabs.com
                </div>
              </a>
              <a href={`tel:+91${footerTel}`}>
                <div className="phoneLogo">
                  <span>
                    <FiPhone />
                  </span>
                  {footerTel}
                </div>
              </a>
            </div>
          </div>
          <div className="borderDiv"></div>
          <div className={""}>
            <div className="footerMsg">
              <p>
                Redcliffe Labs <br /> © 2022. All rights reserved.
              </p>
              <p>
                Disclaimer: As per &quot; Pre-Natal Diagnostic Techniques
                (Regulation and prevention of Misuse) Act, 1994 &quot;, our labs
                strictly does not determine the sex of the fetus.
              </p>
            </div>
          </div>
        </div>
      </div>
      <ScrolltoTop />
      {showFixedFooter ? <Fixedfooter /> : null}
      <Modal
        classNames={{
          overlay: 'customOverlay',
          modal: 'notificationPopup_modal',
          root: 'notificationPopup_modal_root',
        }}
        open={open}
        onClose={onCloseModal}
        center
      >
        <Popup number={footerTel} />
      </Modal>
    </>

  );
};

{
  /***FIXED FOOTER */
}
export const Fixedfooter = () => {
  const deviceType = useDeviceType();
  const [successBtn, setSuccessBtn] = useState(false);
  const [UserName, setUsername] = useState("");
  const [userNumber, setNumber] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [nameError, setNameEror] = useState("");
  const [phoneError, setPhoneEror] = useState("");
  const [disable, setDisable] = useState(true);
  const [open, setOpen] = useState(false);

  const handleClose = () => setOpen(false);

  useEffect(() => {
    if (UserName == "" || userNumber == "") {
      setDisable(true);
    } else {
      setDisable(false);
    }
  }, [UserName, userNumber]);
  const [addLeadLab] = useAddLeadLabMutation()
  const handelSubmit = (e) => {
    e.preventDefault();
    const checkVal = validatePhoneNumber();
    // window.location.hash = "thankyou";
    if (checkVal) {
      const body = {
        name: UserName,
        phone_no: userNumber,
        source: (deviceType === "mobile" ? "Ecommerce-mWeb" : "Ecommerce-Web"),
        city: "",
        url: `https://redcliffelabs.com${location.pathname}/bottom${location.search}`,
      };

      setNumber("");
      setUsername("");
      setSuccessBtn(true);
      setTimeout(() => {
        setSuccessBtn(false);
      }, 3000);
      setPhoneEror("");

      addLeadLab(body);
      setOpen(true)
    }
  };

  const handelUserName = (e) => {
    setUsername(e.target.value);
    const characterRegex = /^(([A-Za-z])+[ ]?)+$/;
    setNameEror("");
    if (!e.target.value.match(characterRegex)) {
      setNameEror("invalid user name");
      setUsername("");
    }
    if (e.target.value == "") {
      setNameEror("");
    }
  };



  const handelPhoneChange = (e) => {

    setNumber(e.target.value);
    setPhoneEror("");
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 2
  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (!userNumber.match(phoneno) || parseInt(userNumber[0]) < 6) {
      setPhoneEror("Enter a valid number*");
      setNumber("")
      return false;
    } else {
      return true;
    }
  };

  return (
    <div className="Lpfooter">
      <div className="lpfooter__content">
        <form onSubmit={handelSubmit} id="LpBottomForm">
          <div className="nameInput ">
            Name
            <input
              id="VxBzDP84kM"
              type="text"
              required
              onChange={handelUserName}
              className={nameError ? "FormError" : ""}
              placeholder={nameError ? nameError : "Enter Name"}
              value={UserName}

            />
          </div>
          <div className="phoneInput">
            Phone Number
            <input
              id="ndJhe8htjD"
              type="text"
              onChange={handelPhoneChange}
              className={phoneError ? "FormError" : ""}
              placeholder={phoneError ? phoneError : "Enter Phone Number"}
              value={userNumber}

              required
            />
          </div>

          {successBtn ? (
            <div className="submitButton__lpfooter">
              <button
                disabled="disabled"
                className="btnSuccess"
                type="submit"
              >
                Success
              </button>
            </div>
          ) : (
            <div className="submitButton__lpfooter">
              <button
                id="Lpbottom"
                disabled={nameError || disable ? "disabled" : null}
                className={nameError || disable ? "disabled" : null}
                type="submit"
              >
                Book Now
              </button>
            </div>
          )}
        </form>
      </div>
      {/* <button
        id="MobFotterButton"
        // onClick={scrollTop}
      >
        Book Now
      </button> */}
      {/* <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
      >
        <Paper className="modelCenter">
          <FaRegTimesCircle  className="font_3ren mx-1 my-1" onClick={handleClose}/>
          <SuccessModel
            number="898 898 8585"
           
          />
        </Paper>

      </Modal> */}
    </div>
  );
};
Footer.defaultProps={
  time:60000,
}

export default Footer;
