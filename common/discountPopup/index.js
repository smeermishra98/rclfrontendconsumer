import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { generateLead } from "../../src/slice/HomePageSlice";
import styles from "./modal.module.css";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { ImCross } from "react-icons/im";
import { useDeviceType } from "../../customHooks";
import { styled } from "@mui/material/styles";
import Checkbox from "@mui/material/Checkbox";
import Link from "next/link";


const BpIcon = styled("span")(({ theme }) => ({
  borderRadius: 3,
  width: 12,
  height: 12,

  boxShadow:
    theme.palette.mode === "dark"
      ? "0 0 0 1px rgb(16 22 26 / 40%)"
      : "inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)",
  backgroundColor: theme.palette.mode === "dark" ? "#394b59" : "#f5f8fa",
  "input:hover ~ &": {
    backgroundColor: theme.palette.mode === "dark" ? "#30404d" : "#ebf1f5",
  },
  "input:disabled ~ &": {
    boxShadow: "none",
    background:
      theme.palette.mode === "dark"
        ? "rgba(57,75,89,.5)"
        : "rgba(206,217,224,.5)",
  },
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: "#A2A2A2",
  "&:before": {
    display: "block",
    width: 12,
    height: 12,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
      " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
      "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
    content: '""',
  },
  "input:hover ~ &": {
    backgroundColor: "#A2A2A2",
  },
});

const CallBackModal = ({
  imaging,
  behavior,
  showPopup,
  setShowPopup,
  hasCapturedLead,
  setHasCapturedLead,
}) => {
  const dispatch = useDispatch();
  const deviceType = useDeviceType();
  const [number, setNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [msgTrue, setMsgTrue] = useState("");
  const [requestedBtn, setRequestedBtn] = useState(false);
  const [sanitized, setSanitizedNumber] = useState("");

  const closeModal = () => {
    localStorage.setItem("lastCaptureTime", new Date().getTime().toString());
    setShowPopup(false);
  };

  

  const generateLeadForm = (e) => {
    e.preventDefault();
    let phone = "";

    if (
      sanitized.startsWith("+91") ||
      sanitized.startsWith("0") ||
      sanitized.startsWith("00") ||
      sanitized.startsWith("91")
    ) {
      phone = sanitized.substring(sanitized.length - 10);
    } else {
      phone = sanitized;
    }

    const data = {
      body: {
        phone_no: phone || number,
        source: imaging ? "Imaging" : "web_popup",
        url: window.location.href,
        behavior: behavior,
      },
    };

    dispatch(generateLead(data));
    localStorage.setItem("lastCaptureTime", new Date().getTime().toString());
    setHasCapturedLead(true);

    setShowPopup(false);
    setNumber("");

    if (number) {
      setMsgTrue("Your request has been submitted successfully");
    } else {
      setMsgTrue("");
    }
  };

  const mobileNumberSanitizer = (e) => {
    let val = e.target.value;
    if (/\s/g.test(val)) {
      val = val.replace(/[\s.]+/g, "");
    }
    let numberVerificationMessage =
      /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/;
    if (val.match(numberVerificationMessage)) {
      return val;
    }

    return "";
  };

  const handelPhoneNumber = (e) => {
    const sanitizedNumber = mobileNumberSanitizer(e);
    setSanitizedNumber(sanitizedNumber);
    setNumber(e.target.value);
    setPhoneError("");
    if (sanitizedNumber !== "") {
      setPhoneError("");
    } else if (sanitizedNumber === "" && e.target.value !== "") {
      setPhoneError("Enter a valid number");
    } else {
      setPhoneError("");
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: deviceType === "desktop" ? 400 : 300,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: deviceType === "desktop" ? 3 : 2,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    borderRadius: "16px",
  };

  return (
    <Modal
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      open={showPopup}
      onClose={() => closeModal()}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <div className={styles.drowerDiv}>
          <div className={styles.crossIcon} onClick={() => closeModal()}>
            <ImCross color="#9A9A9A" />
          </div>
          <form
            onSubmit={(e) => generateLeadForm(e)}
            className={styles.formContainer}
          >
            <h3>Exclusive discounts await!</h3>
            <p>Enter your mobile number to unlock best prices and offers</p>

            <div className={styles.inputContainer}>
              <span>+91</span>
              <input
                placeholder="Enter phone number"
                required
                type="text"
                value={number}
                onChange={handelPhoneNumber}
              />
            </div>
            {phoneError && (
              <span className={styles.formError}>{phoneError}</span>
            )}

            <div className={styles.checkBoxContainer}>
              {/* <input type="checkbox" /> */}

              <Checkbox
                sx={{
                  "&:hover": { bgcolor: "transparent" },
                }}
                checked={true}
                disableRipple
                color="default"
                checkedIcon={<BpCheckedIcon />}
                icon={<BpIcon />}
                inputProps={{ "aria-label": "Checkbox demo" }}
                style={{ padding: 0 }}
              />
              <p>
                By continuing, you agree to our{" "}
                <Link href={"/terms-of-use"}>TnC</Link> and{" "}
                <Link href={"/privacy-policy"}>Privacy Policies</Link>
              </p>
            </div>

            <button
              type="submit"
              disabled={phoneError ? true : false}
              style={{ opacity: phoneError ? 0.6 : 1 }}
            >
              Submit
            </button>
            <br />
            <div className={styles.successMsgDiv}>
              <span style={{ color: "green", fontSize: "1.5rem" }}>
                {msgTrue}
                {requestedBtn}
              </span>
            </div>
          </form>
        </div>
      </Box>
    </Modal>
  );
};

CallBackModal.defaultProps = {
  imaging: false,
  imagingCity: "",
};

export default CallBackModal;