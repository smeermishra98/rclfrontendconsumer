import React, { useState, useEffect } from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import Image from "next/legacy/image";
// import ScrolltoTop from "../Scrolltotop/ScrolltoTop";
import { useAddLeadLabMutation } from "../../src/services/getCityApi";
import { scrollToTop as Scroll} from "shared/utils" ;
import Popup from "../PopupNotification2/Popup";
import Modal from "react-responsive-modal";
import { useDeviceType } from "../../customHooks";

let popUpTimeoutId = "";

const FooterLp = ({ showFixedFooter, footerTel, time, hide ,free1}) => {

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    popUpTimeoutId && clearTimeout(popUpTimeoutId);
    popUpTimeoutId = setTimeout(() => {
      onOpenModal();
    }, time);
  }, [time]);

  return (
    <>
      <div className="footerLp">
        <div className=" footerContainer">
          <div className=" footerFirstRow">
            <div className=" logoIMg">
              <Image
                src={"/assets/img/footer_logo.png"}
                alt="Logo"
                // className={styles.Footer__logo}
                width={135}
                height={50}
                defer
              />
            </div>
            <div className=" footerDesc">
              <p>
                Redcliffe Labs is an accredited advanced diagnostic laboratory
                that aims at providing top-notch consistent and accurate
                laboratory services with modern technology and equipment all
                inclusive of logistics management.
              </p>
            </div>
          </div>
          <div className=" footerSecondRow">
            <div className=" footerLogo">
              <span>Contact Us</span>
              <a href="mailto:care@redcliffelabs.com">
                <div className="emailLogo">
                  <span>
                    <FiMail />
                  </span>
                  care@redcliffelabs.com
                </div>
              </a>
              <a href={`tel:+91${footerTel ? footerTel : "898 898 8585"}`}>
                <div className=" phoneLogo">
                  <span>
                    <FiPhone />
                  </span>
                  {footerTel ? footerTel : "898 898 8585"}
                </div>
              </a>
            </div>
          </div>
          <div className=" borderDiv"></div>
          <div className=" footerThirdRow">
            <div className=" footerMsg">
              <p>
                Redcliffe Labs <br /> © 2022. All rights reserved.
              </p>
              <p>
                Disclaimer: As per &quot;Pre-Natal Diagnostic Techniques
                (Regulation and prevention of Misuse) Act, 1994&quot;, our labs
                strictly does not determine the sex of the fetus.
              </p>
            </div>
          </div>
        </div>
        {/* <ScrolltoTop /> */}
      </div>
      {showFixedFooter ? <Fixedfooter footerTel={footerTel} /> : null}

      {hide && (
        <Modal
          classNames={{
            overlay: "customOverlay",
            modal: "notificationPopup_modal",
            root: "notificationPopup_modal_root",
          }}
          open={open}
          onClose={onCloseModal}
          center
        >
          <Popup number={footerTel} free={free1}/>
        </Modal>
      )}
    </>
  );
};
export const Fixedfooter = ({ footerTel }) => {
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
  const [addLeadLab] = useAddLeadLabMutation();
  const handelSubmit = (e) => {
    e.preventDefault();
    const checkVal = validatePhoneNumber();
    // window.location.hash = 'thankyou'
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
      setOpen(true);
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
    let newNumber = e.target.value;
    if (newNumber.length <= 10 || parseInt(newNumber[0]) < 6) {
      const regex = /^[0-9]{0,10}$/;
      if (newNumber.match(regex)) {
        setNumber(newNumber);
        setPhoneEror("");
      } else {
        setPhoneEror("Enter a Valid Number");
        setNumber("");
      }
    }
  };

  //HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 2
  const validatePhoneNumber = () => {
    let phoneno = /^\d{10}$/;
    if (!userNumber.match(phoneno) || parseInt(userNumber[0]) < 6) {
      setPhoneEror("Enter a valid number*");
      setNumber("");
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
              <button disabled="disabled" className="btnSuccess" type="submit">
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
      <div className="mobileFooterDiv">
        <button>
          <a href={`tel:+91${footerTel}`}> Consult Now </a>
        </button>

        <button id="MobFotterButton" onClick={Scroll}>
          Book Now
        </button>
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
FooterLp.defaultProps = {
  time: 60000,
};
export default FooterLp;
