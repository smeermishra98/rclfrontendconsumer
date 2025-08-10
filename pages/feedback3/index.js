import { useRouter } from "next/router";
import React, { useState } from "react";
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { useDispatch } from "react-redux";
import { submitFeedback } from "../../src/slice/BookingSlice";
import * as styles from "./feedback3.module.css";
// import { Link } from "react-router-dom";

const Feedback1 = ({ qNum, setQnum, setSelectedRating, selectedRatingsArray }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [TextArea, setTextArea] = useState();

  const handleTextAreaChange = (e) => {
    setTextArea(e.target.value);
  };

  const handleBack = () => {
    setQnum(qNum - 1);
    setSelectedRating(selectedRatingsArray[qNum - 2]);
  };

  const onSubmit = () => {
    const emailQuestionId = router?.query?.question;
    const emailQuestionRating = router?.query?.grade;

    const body = {
      name: router?.query?.name,
      email: router?.query?.email,
      booking: router?.query?.bookingid,
      description: `${TextArea ?? ""}`,
      feedback_ans: [{ feedback_questions: emailQuestionId, grade: emailQuestionRating }],
    };
    const data = {
      body: body,
    };
    dispatch(submitFeedback(data));

    let feedbackQues = JSON.parse(localStorage.getItem("feedbackQues"));
    feedbackQues.ratings.push(0);
    localStorage.setItem("feedbackQues", JSON.stringify(feedbackQues));
    
    router.push("/feedback1");
  };

  return (
    <div className={`{feedbackMain1} ${styles.container}`}>
      {/* <div className="feedbackMain1 container"> */}
      <div className={styles.feedbackContainer}>
        <div className={styles.feedBoxContainer}>
          <div className={styles.RecommendForFeedback2}>
            <div className={styles.Heading}>
              <p>Tell Us More</p>
            </div>

            <div className={styles.textareaContainer}>
              <textarea
                value={TextArea}
                className={styles.experience}
                placeholder="Write Your Experience Here.."
                onChange={handleTextAreaChange}
              ></textarea>
            </div>
          </div>
          <div className={styles.buttonContainer}>
            <button
              onClick={handleBack}
              type="button"
              className={styles.feedBtnx}
            >
              <MdOutlineArrowBackIosNew />
              BACK
            </button>
            {/* <Link to={`/feedback2`}> */}
            <button
              onClick={onSubmit}
              type="button"
              className={styles.feedBtny}
            >
              SUBMIT&nbsp;FEEDBACK
            </button>
            {/* </Link> */}
          </div>
        </div>
      </div>
    </div>
    // <div className="feedbackMain1">
    //   <h2>
    //     Your Feedback Help Us Get Better
    //   </h2>
    //   <h2>
    //     1/5
    //   </h2>
    //   <div className="RecommendForFeedback2">
    //     <h2> Tell Us More</h2>
    //     <div>
    //     <textarea className="RecommendForFeedback1" placeholder="Write Your Experience Here.."></textarea>
    //     </div>
    //   </div>
    //   <div className="buttonContainer">
    //   <Link to={`/feedbackd`}>
    //     <button type="button" className="feedBtnx">
    //       <MdOutlineArrowBackIosNew />
    //       Back
    //     </button>
    //     </Link>
    //     <Link to={`/feedback2`}>
    //     <button type="button" className="feedBtny">
    //       Submit
    //       &nbsp;
    //       Feedback
    //       {/* <MdArrowForwardIos /> */}
    //     </button>
    //     </Link>

    //   </div>
    // </div>
  );
};
export default Feedback1;
