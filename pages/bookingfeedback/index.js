import { React, useEffect, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import { useRouter } from "next/router";
import { MdArrowForwardIos, MdOutlineArrowBackIosNew } from "react-icons/md";
import styles from "./bookingfeedback.module.css";
import axios from "axios";
import { PrefixApiBeta } from "../../src/slice/PrefixApi";

const Feedback = () => {
  const router = useRouter();
  const mobile = router?.query?.mobile || router?.query?.ml;
  const booking = router?.query?.booking_id;
  const type = router?.query?.type;
  const uuid = router?.query?.uuid;
  const [qNum, setQnum] = useState(1);
  const [selectedRating, setSelectedRating] = useState("");
  const [selectedRatingsArray, setSelectedRatingsArray] = useState([]);
  const [bookingfeedback, setBookingfeedback] = useState([]);
  const [error, setError] = useState("");
  const [disable, setDisable] = useState(true);
  const [TextArea, setTextArea] = useState("");
  const feedbackQuestions = bookingfeedback?.questions ?? [];
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [validEmail, setValidEmail] = useState(true);
  const [validPhoneNumber, setValidPhoneNumber] = useState(false);
  const [invalidPhoneNumberColor, setInvalidPhoneNumberColor] = useState(false);
  const [invalidEmailColor, setInvalidEmailColor] = useState(false);

  const handleTextAreaChange = (e) => {
    setTextArea(e.target.value);
  };

  const phoneNumberChangeHandler = (e, newNumber) => {
    if (e && e.target.style.borderColor === "rgb(229, 24, 78)")
      e.target.style.borderColor = "#f6f6f6";
    setInvalidPhoneNumberColor(false);
    setPhoneNumber(newNumber);   
  };

  const emailChangeHandler = (e, newEmail) => {
    if (e && e.target.style.borderColor === "rgb(229, 24, 78)")
      e.target.style.borderColor = "#f6f6f6";
    setInvalidEmailColor(false);
    setEmail(newEmail);
  };

  const scrollEventListener=(e) =>{
    const phoneEvent = document.getElementById('add-member-phone-input');
    if (phoneEvent) {
        phoneEvent.addEventListener('wheel', function(e) {
            e.preventDefault();
        });
    }
  };

  const saveFeedback = (questionId, rating, TextArea) => {
    let callApi= false;
    let finalAnswer="";
    if(rating){
      finalAnswer = rating?.toString();
      callApi=true;
    }else if(TextArea && feedbackQuestions[qNum - 1]?.answer_type==="MULTILINE_TEXT"){
      finalAnswer = TextArea?.toString();
      callApi=true;
    }else if(validPhoneNumber && feedbackQuestions[qNum - 1]?.answer_type==="CONTACT_DETAILS"){
      finalAnswer = JSON.stringify({phone:phoneNumber,email:email});
      callApi=true;
    }

    if (callApi ) {
      const body = {
        mobile_number: mobile,
        booking_id: booking,
        question: questionId,
        answer: finalAnswer,
      };
      const data = {
        body: body,
      };
      // dispatch(submitbookingFeedback(data));
      axios.post(`${PrefixApiBeta}booking/answer/update`, data.body);

      if (qNum === feedbackQuestions.length) {
        router.push("/feedback1");
      }
    }
  };

  const fetchQuestions = async (type, booking, mobile) => {
    if (type) {
      const response = await fetch(
        `${PrefixApiBeta}booking/questions?question_type=${type}&booking_id=${booking}&mobile=${mobile}&uuid=${uuid}&details=true`
      );
      const data = await response.json();
      if (data?.message) {
        // Error
        setError(data?.message);
        alert(data?.message);
      } else {
        setBookingfeedback(data);
      }
    }
  };

  useEffect(() => {
    fetchQuestions(type, booking, mobile);
    // dispatch(getQuestionsfedback({type,booking,mobile}));
  }, [type, booking, mobile]);

  const handleRatingClick = (rating) => {
    setSelectedRating(rating);
    if (qNum > selectedRatingsArray.length) {
      setSelectedRatingsArray([...selectedRatingsArray, rating]);
    } else {
      setSelectedRatingsArray([
        ...selectedRatingsArray.slice(0, qNum - 1),
        rating,
        ...selectedRatingsArray.slice(qNum),
      ]);
    }
      handleNxt(rating);

  };

  useEffect(() => {
    if (selectedRating) {
      setDisable(false);
    } else if (TextArea && feedbackQuestions[qNum - 1]?.answer_type==="MULTILINE_TEXT") {
      setDisable(false);
    } else if (phoneNumber!=="" && validPhoneNumber && validEmail) {
      setDisable(false);
    } else {
      setDisable(true);
    }
  }, [selectedRating, TextArea,phoneNumber,validPhoneNumber,validEmail,qNum]);

  const handleNxt = (rating) => {
    const questionId =
      Array.isArray(feedbackQuestions) && feedbackQuestions[qNum - 1]?.id;
    saveFeedback(questionId, rating, TextArea);

    const feedbackQues = {
      bookingId: booking,
      ratings:
        selectedRatingsArray.length >= qNum
          ? [...selectedRatingsArray]
          : selectedRating
          ? [...selectedRatingsArray]
          : [...selectedRatingsArray, ""],
    };
    localStorage.setItem("feedbackQues", JSON.stringify(feedbackQues));

    switch (qNum < feedbackQuestions.length) {
      case true:
        setQnum((prevState) => prevState + 1);
        break;
      case false:
        setQnum(qNum);
      default:
        break;
    }
    if (selectedRatingsArray.length > qNum) {
      setSelectedRating(selectedRatingsArray[qNum]);
    } else {
      setSelectedRating("");
    }
  };

  const handleBack = () => {
    setQnum(qNum - 1);
    setSelectedRating(selectedRatingsArray[qNum - 2]);
    if(!validPhoneNumber){
      setPhoneNumber("");
      setInvalidPhoneNumberColor(false);
    }
    if(!validEmail){
      setEmail("");
      setInvalidEmailColor(false);
    }
  };

  const ratingArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const ratingBtnsBgColor = [
    "#ea484d",
    "#ec654e",
    "#ef874c",
    "#f3a74c",
    "#f8c43d",
    "#e1c63b",
    "#c1cc36",
    "#9fcd35",
    "#7fcd31",
    "#5aaf2b"
  ];

  if (!feedbackQuestions || !feedbackQuestions.length) {
    return (
      <CircularProgress
        style={{
          marginTop: "50vh",
          marginLeft: "50vw",
          transform: "translate(50%,50%)",
        }}
      />
    );
  }


  return (
    <div className={`{feedbackMain} ${styles.container}`}>
      <span className={styles.instructionsHeading}>
        {router?.query?.type === "cc_booking_english"
          ? `Namastey ${bookingfeedback?.customer_name}, Please share your experience regarding your Booking ${bookingfeedback?.booking_id} with us.`
          : `नमस्कार ${bookingfeedback?.customer_name}, अपनी बुकिंग ${bookingfeedback?.booking_id} का अनुभव हमारे साथ साझा करे |`}
      </span>
      <span className={styles.countNum}>
        {qNum}/{feedbackQuestions?.length ?? 0}
      </span>

      <>
        <div className={styles.Recommended4444}>
          {Array.isArray(feedbackQuestions) &&
            feedbackQuestions?.length > 0 && (
              <div className={styles.RecommendForFeedback}>
                <p className={`${feedbackQuestions[qNum - 1]?.answer_type === "CONTACT_DETAILS" ? styles.contactTitle : styles.HeadingFeed}`} >
                  {feedbackQuestions[qNum - 1]?.question}
                </p>
                {feedbackQuestions[qNum - 1]?.answer_type === "RATING" ? (
                  <>
                    <div className={styles.RecommenorFeedbackButton}>
                      {ratingArray.map((rating, index) => {
                        return (
                          <button
                            key={rating}
                            onClick={() => handleRatingClick(rating)}
                            className={`${styles.btn} btn${rating}`}
                            style={{
                              backgroundColor: ratingBtnsBgColor[index], // Setting background color
                              border: selectedRating === rating ? "2px solid black" : "none",
                            }}
                          >
                            {rating}
                          </button>
                        );
                      })}
                    </div>
                    <hr />
                  </>
                ) : (
                  feedbackQuestions[qNum - 1]?.answer_type === "CONTACT_DETAILS" ? (
                    <form style={{ paddingTop: "10px" }}>
                      <div className={styles.fieldCont}>
                        <p>
                          Phone Number*{" "}
                        </p>
                        <input
                          id="add-member-phone-input"
                          type="number"
                          placeholder="Phone Number"
                          className={`${styles.field} ${!validPhoneNumber && invalidPhoneNumberColor ? styles.redBorder : null}`}
                          value={phoneNumber}
                          onChange={(e) => { phoneNumberChangeHandler(e, e.target.value), scrollEventListener(e) }}
                          onInput={(e) => {
                            if (e.target.value.trim().match(/^(\+91|91|0)?[6-9][0-9]{9}$/)) {
                              setValidPhoneNumber(true);
                            } else {
                              setValidPhoneNumber(false);
                            }
                          }}
                          onBlur={(e) => {
                            if (e.target.value.trim().match(/^(\+91|91|0)?[6-9][0-9]{9}$/) || e.target.value === "") {
                              setInvalidPhoneNumberColor(false);
                            } else {
                              setInvalidPhoneNumberColor(true);
                            }
                          }}
                        />
                        {invalidPhoneNumberColor ? <p style={{ color: "#d12929" }}>Enter a Valid Phone Number</p> : null}
                      </div>
                      <div className={styles.fieldCont}>
                        <p>Email id</p>
                        <input
                          id="add-member-email-input"
                          type="text"
                          placeholder="Add your Email (Optional)"
                          className={`${styles.field} ${!validEmail && invalidEmailColor ? styles.redBorder : null}`}
                          value={email}
                          onChange={(e) => emailChangeHandler(e, e.target.value)}
                          onInput={(e) => {
                            if (e.target.value.trim().match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/) || e.target.value === "") {
                              setValidEmail(true);
                            } else {
                              setValidEmail(false);
                            }
                          }}
                          onBlur={(e) => {
                            if (e.target.value.trim().match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/) || e.target.value === "") {
                              setInvalidEmailColor(false);
                            } else {
                              setInvalidEmailColor(true);
                            }
                          }}
                        />
                        {invalidEmailColor ? <p style={{ color: "#d12929" }}>Enter a Valid Email</p> : null}
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className={styles.bookingfeedback_container}>
                        <div className={styles.textareaContainer}>
                          <textarea
                            value={TextArea}
                            className={styles.experience}
                            placeholder="Write Your Experience Here.."
                            onChange={handleTextAreaChange}
                          ></textarea>
                        </div>
                      </div>
                    </>
                  )
                )}
                <div className={styles.DivForParaInFeedback}>
                  {
                    <p>
                      {Array.isArray(feedbackQuestions) &&
                        feedbackQuestions?.length > 0 &&
                        feedbackQuestions[qNum - 1]?.min_text}
                    </p>
                  }
                  {
                    <p>
                      {Array.isArray(feedbackQuestions) &&
                        feedbackQuestions?.length > 0 &&
                        feedbackQuestions?.[qNum - 1]?.nuetral_text}
                    </p>
                  }
                  {
                    <p>
                      {Array.isArray(feedbackQuestions) &&
                        feedbackQuestions?.length > 0 &&
                        feedbackQuestions[qNum - 1]?.max_text}
                    </p>
                  }
                </div>
              </div>
            )}

        </div>
        <div className={styles.ButtonBack}>
          <button
            type="button"
            onClick={handleBack}
            className={styles.btn1a}
            style={
              qNum == 1
                ? { display: "none" }
                : { cursor: "pointer", display: "block" }
            }
          >
            <MdOutlineArrowBackIosNew />
            BACK
          </button>
          {feedbackQuestions?.length > qNum ? (
            <>
              <button
                onClick={()=>{handleNxt(selectedRating)}}
                type="button"
                disabled={disable}
                className={disable ? styles.disabled_btn : styles.btn2b}
              >
                NEXT
                <MdArrowForwardIos />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={()=>{handleNxt(selectedRating)}}
                type="button"
                disabled={disable}
                className={disable ? styles.disabled_feed : styles.feedBtny}
              >
                SUBMIT&nbsp;FEEDBACK
              </button>
            </>
          )}
        </div>
      </>
    </div>
  );
};

export default Feedback;