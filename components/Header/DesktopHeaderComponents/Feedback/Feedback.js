import React from "react";
import { useState, useEffect } from "react";
import { FaRegTimesCircle } from "react-icons/fa"
import { useAddFeedbackMutation } from "../../../../src/services/addFeedback";

const AddFeedback = () => {
  const { isLoading } = useAddFeedbackMutation();
  const [show, setShow] = useState(false);
  const [successdiv, setSuccssDiv] = useState(false);
  const [feedbackPhoneError, setFeedbackPhoneError] = useState("");
  const [feebackError, setFeedbackError] = useState("");
  const [feedbackPhone, setFeedbackPhone] = useState("");
  const [disable, setDisable] = useState(false);

  const [feedbackMsg, setFeedback] = useState("");

  const [addFeedback, { isLoading: isUpdating, isSuccess, reset }] = useAddFeedbackMutation();
   

  var isFeedBackNumber = null;

  useEffect(() => {
    if (feedbackPhone == "" || feedbackMsg == "" || feebackError !== "" || feedbackPhoneError !== "") {
      setDisable(true)
    } else {
      setDisable(false)
    }
  }, [feedbackPhone, feedbackMsg, feebackError, feedbackPhoneError])


  const handelClose = () => {
    setShow(!show);
    setSuccssDiv(false)
  };

  const handelPhone = (e) => {
    setFeedbackPhone(e.target.value);
    setFeedbackPhoneError("");
  };


  const handelFeedback = (e) => {
    setFeedback(e.target.value)
    // const characterRegex = /^([A-Za-z0-9]+[ ]?)+$/;
    // setFeedbackError("");
    // if (!e.target.value.match(characterRegex)) {
    //   setFeedbackError("Invalid feedback");
    // }
    // if (e.target.value == "") {
    //   setFeedbackError("");
    // }
  }

  const validateContantInfo = (val) => {
    let phoneno = /^\d{10}$/;
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (val.match(phoneno) && parseInt(val[0]) >= 6) {
      isFeedBackNumber = true;
      return true;
    } else if (regex.test(val)) {
      isFeedBackNumber = false;
      return true;
    } else {
      if (isNaN(val)) {
        setFeedbackPhoneError("Enter valid details");
      } else {
        setFeedbackPhoneError("Enter valid details");
      }
      return false;
    }
  };


  const sendFeedback = (e) => {
    e.preventDefault();
    if (validateContantInfo(feedbackPhone)) {
      var body = {};
      if (isFeedBackNumber) {
        body = {
          content: feedbackMsg,
          mobile: feedbackPhone,
        };
      } else {
        body = {
          content: feedbackMsg,
          email: feedbackPhone,
        };
      }

      addFeedback(body);
      setSuccssDiv(true)
      setFeedback("");
      setFeedbackPhone("");
      setFeedbackPhoneError("");
    }
  };

  return (
    <div
      className={
        show
          ? "feedback feedbackNew  onScreen onScreenNew"
          : "feedback feedbackNew  offScreen"
      }
    >
      <div className="feedbackContent">
        <div className="feedbackForm feedbackFormNew">
          <form onSubmit={sendFeedback}>
            {isSuccess && successdiv ? (
              <div className="feedbackSent">
                <p>Your feedback has been successfully sent</p>
                <button
                  className="submit_primary submit_light  "
                  onClick={handelClose}
                >
                  Close
                </button>
              </div>
            ) : null}
            <p>
              Tell us about your query or how we can make our services better
            </p>
            <input
              className="feedBackPhone"
              required
              value={feedbackPhone}
              placeholder="Enter Phone Number/Email ID"
              type="text"
              onChange={handelPhone}
            />
            {feedbackPhoneError != "" ? (
              <span className="feedbackPhoneError">{feedbackPhoneError}</span>
            ) : null}
            <textarea
              placeholder="Write something"
              value={feedbackMsg}
              required
              onChange={handelFeedback}
            />
            <span className="error">{feebackError}</span>
            <div className="feedbackButton  ">
              <button
                disabled={
                  disable
                    ? "disabled"
                    : ""

                }
                className={disable ? "disable submit_primary hoverGreen" : "submit_primary hoverGreen"}

              >Submit</button>
              <span
                style={{ cursor: "pointer" }}
                className="submit_primary submit_light  "
                onClick={() => {
                  setShow(!show);
                  setFeedback("");
                  setFeedbackPhone("");
                  setFeedbackPhoneError("");
                }}
              >
                Cancel
              </span>
            </div>
          </form>
        </div>
        <span className="pinkFeedbackNew" onClick={handelClose}>
          Feedback&nbsp;
          {show ? <FaRegTimesCircle onClick={handelClose} /> : null}
        </span>
      </div>

    </div>
  )
}

export default AddFeedback;