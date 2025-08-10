import React, { useEffect, useState } from 'react';
import styles from "./FeedbackQuestionCard.module.css";
import { HiOutlineThumbUp, HiOutlineThumbDown } from "react-icons/hi";
import Modal from '@mui/material/Modal';
import InputFeedback from './InputFeedback';
import Box from '@mui/material/Box';
import { useDispatch, useSelector } from 'react-redux';
import { getQuestion, submitFeedback } from '../../src/slice/customerFeedbacksSlice';
import CircularProgress from '@mui/material/CircularProgress';
import { useRouter } from "next/router";

const index = ({ questionId, userId }) => {
  const router = useRouter();
  const dispatch = useDispatch()
  const booking=router.query.booking_id?.replaceAll("/","");
  const [open, setOpen] = useState(false);
  const [thankYouModal, setThankYourModal] = useState(false);

  const openThankYouModal = () => setThankYourModal(true)


  const { questionInfo, loading } = useSelector((state) => state.customerFeedbacksSlice)

  const handleOpen = () => {
    setOpen(true)
    const data = {
      "question": questionId,
      "answer": "User press no button",
      "user_id": userId,
      "answer_choice": false,
      "booking_id": booking
    }
    dispatch(submitFeedback(data))
  };

  const handleClose = () => {
    setOpen(false)
  };

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 330,
    // minHeight: "20rem",
    // minWidth: "20rem",
    // maxWidth: "100rem",
    // textAlign: "center",
    borderRadius: "5px",
    boxShadow: "3px 3px 10px #00000014"
  };

  const submityes = () => {
    const data = {
      "question": questionId,
      "answer": "this is right choices",
      "user_id": userId,
      "answer_choice": true,
      "booking_id": booking
    }
    dispatch(submitFeedback(data))
    setThankYourModal(true)
  }

  useEffect(() => {
    const data = {
      questionId,
      userId,
      booking,
    }
    dispatch(getQuestion(data))
  }, [])

  return (
    <div>
      <div className={styles.mainDiv}>
        {
          loading ? <CircularProgress /> : <>
            <span>Share Your Experience</span>
            <p>{questionInfo?.question}</p>
            <div className={styles.ansBtns}>
              <button onClick={submityes} > <HiOutlineThumbUp /> Yes </button>
              <button onClick={handleOpen}> <HiOutlineThumbDown /> No </button>
            </div>
          </>
        }
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <InputFeedback questionId={questionId} userId={userId} handleClose={handleClose} openThankYouModal={openThankYouModal} reason={questionInfo.question_reason} />
        </Box>
      </Modal>

      <Modal open={thankYouModal}
        onClose={() => setThankYourModal(true)}
      >

        <Box sx={modalStyle} >
          <div className={styles.responseModal}>
            <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d182b41a-f1ed-413e-a9f8-bfc0a39479b9.svg" alt="thank your" />
            <h2>We’ve got your response!</h2>
          </div>
        </Box>
      </Modal>

    </div>
  )
}

export default index;
