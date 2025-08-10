import { React, useEffect, useState } from "react";
// import "./Feedback.css";
import CircularProgress from "@mui/material/CircularProgress";
import { useRouter } from "next/router";
import { MdArrowForwardIos, MdOutlineArrowBackIosNew } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { getQuestions, submitFeedback } from "../../src/slice/BookingSlice";
import Feedback1 from "../feedback3";
import * as styles from "./feedback2.module.css";
// import { Link } from "react-router-dom";
const Feedback = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [qNum, setQnum] = useState(1);
  const [selectedRating, setSelectedRating] = useState("");
  const [selectedRatingsArray, setSelectedRatingsArray] = useState([]);
  const [questionAnswers, setQuestionAnswers] = useState([]);

  const questions = useSelector((state) => state.BookingSlice.questions);


  const name = router?.query?.name,
    email = router?.query?.email,
    booking = router?.query?.bookingid;

  useEffect(() => {
    const feedbackQues = JSON.parse(localStorage.getItem("feedbackQues"));
    if (feedbackQues) {
      setSelectedRatingsArray([...feedbackQues.ratings])
      setQnum(feedbackQues.ratings.length + 1);
    }
  }, [])

  const saveFeedback = (questionId, rating) => {
    if (rating) {
      const body = {
        name: name,
        email: email,
        booking: booking,
        feedback_ans: [{ feedback_questions: questionId, grade: rating }],
      };

      const data = {
        body: body,
      };

      dispatch(submitFeedback(data));
    }
  };

  useEffect(() => {
    const emailQuestionId = router?.query?.question;
    const emailQuestionRating = parseInt(router?.query?.grade);
    emailQuestionId && emailQuestionRating && saveFeedback(emailQuestionId, emailQuestionRating);

    !questions?.results && dispatch(getQuestions());
  }, [dispatch, router]);

  const handleRatingClick = (rating) => {
    setSelectedRating(rating);
    if (qNum > selectedRatingsArray.length) {
      setSelectedRatingsArray([...selectedRatingsArray, rating]);
    } else {
      setSelectedRatingsArray([...selectedRatingsArray.slice(0, qNum - 1), rating, ...selectedRatingsArray.slice(qNum)]);
    }
  }

  const handleNxt = () => {


    const questionId =
      Array.isArray(questions?.results) && questions?.results[qNum - 1].id;
    saveFeedback(questionId, selectedRating);

    const selectedQuestion = questions?.results?.filter(question => question.id === questionId);

    window.Moengage?.track_event("nps_feedback", {
version: "v5",
      question_id: selectedQuestion[0].id,
      name: selectedQuestion[0].name,
      answer: selectedRating,
      booking_id: booking
    });

    const feedbackQues = {
      bookingId: booking,
      ratings: selectedRatingsArray.length >= qNum
        ? [...selectedRatingsArray]
        : selectedRating
          ? [...selectedRatingsArray]
          : [...selectedRatingsArray, ""]
    }
    localStorage.setItem("feedbackQues", JSON.stringify(feedbackQues));

    setQnum(qNum + 1);
    if (selectedRatingsArray.length > qNum) {
      setSelectedRating(selectedRatingsArray[qNum]);
    } else {
      setSelectedRating("");
    }
  };

  const handleBack = () => {
    setQnum(qNum - 1);
    setSelectedRating(selectedRatingsArray[qNum - 2]);
  };

  // const setQval = (val) => {
  //   let tmp = responses;
  //   if (responses.length == qNum - 1) {
  //     tmp.push(val);
  //     setResponses(tmp);
  //   } else if (responses.length == qNum) {
  //     tmp.pop();
  //     tmp.push(val);
  //     setResponses(tmp);
  //   }

  // };

  {
    /* <div className={`${styles.text_content} ${styles.TandC}`}></div> */
  }

  const ratingArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  if (!questions?.results) {
    return < CircularProgress style={{ marginTop: "50vh", marginLeft: "50vw", transform: "translate(50%,50%)" }} />
  }

  return (
    <div className={`{feedbackMain} ${styles.container}`}>
      <span className={styles.countNum}>{qNum}/{(questions?.results?.length ?? 0) + 1}</span>
      {Array.isArray(questions?.results) && (qNum > questions?.results?.length) ? (
        <Feedback1

          setQnum={setQnum}
          qNum={qNum}
          setSelectedRating = {setSelectedRating}
          selectedRatingsArray = {selectedRatingsArray}
        // responses={responses}
        />
      ) : (
        <>
          <div className={styles.Recommended4444}>
            <div className={styles.RecommendForFeedback}>
              <p className={styles.HeadingFeed}>
                {Array.isArray(questions?.results) && questions?.results?.length > 0 &&
                  questions?.results[qNum - 1]?.name}
              </p>
              <div className={styles.RecommenorFeedbackButton}>
                {/* <div className={`${styles.text_content} ${styles.TandC}`}></div> */}
                {ratingArray.map((rating) => {
                  return (
                    <button
                      key={rating}
                      onClick={() => handleRatingClick(rating)}
                      className={`${styles.btn} btn${rating}`}
                      style={
                        selectedRating === rating
                          ? { border: "2px solid black" }
                          : {}
                      }
                    >
                      {rating}
                    </button>
                  );
                })}
              </div>
              <hr />
              <div className={styles.DivForParaInFeedback}>
                <p>Least Likely</p>
                <p>May be</p>
                <p>Most Likely</p>
              </div>
            </div>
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
            {/* <Link to={`/feedback1`}> */}
            <button
              onClick={handleNxt}
              type="button"
              className={styles.btn2b}
            >
              NEXT
              <MdArrowForwardIos />
            </button>
            {/* </Link> */}
          </div>
        </>
      )}
    </div>
  );
};

export default Feedback;
