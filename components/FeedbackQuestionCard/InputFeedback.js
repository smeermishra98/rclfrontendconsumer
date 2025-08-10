import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitFeedbackPut } from '../../src/slice/customerFeedbacksSlice';
import styles from "./FeedbackQuestionCard.module.css";
import { useRouter } from "next/router";

const InputFeedback = ({ questionId, userId, handleClose, openThankYouModal, reason }) => {
  const dispatch = useDispatch()
  const router = useRouter();
  const booking=router.query.booking_id?.replaceAll("/","");
  const [textValue, setTextValue] = useState("")

  const { feedbackSubmit, loading } = useSelector((state) => state.customerFeedbacksSlice)

  async function postAnswer() {
    let data = {
      bodyContent: {
        "question": questionId,
        "answer": textValue,
        "user_id": userId,
        "answer_choice": false,
        "booking_id": booking,
      },
      "id": feedbackSubmit?.id
    }
    dispatch(submitFeedbackPut(data))
    handleClose()
    openThankYouModal()
  }

  return (
    <div className={styles.mainContainer}>
      <div className={styles.head}>
        <p>{reason}</p>
      </div>
      <div className={styles.text_field}>
        <textarea name="" id="" placeholder='Your text here..(max 200 words)' maxLength={200} value={textValue} onChange={(e) => setTextValue(e.target.value)} required >  </textarea>
      </div>

      <button className={styles.subBtn} onClick={postAnswer}>Submit</button>
    </div>
  )
}

export default InputFeedback;
