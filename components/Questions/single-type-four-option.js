import React, { useEffect } from "react";
import styles from "../../pages/styles/single-type-four-option.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { answered, resetAnswer } from "../../src/slice/questionnaireSlice";
const QuestionMainBox = (props) => {
  const dispatch = useDispatch();

  const MultipleAnswers = props.MultipleAnswers;
  const checkedOptions = MultipleAnswers[props.qNumber];
  const Data = props.Data;

  const [setColor1, setsetColor1] = useState("#fff");
  const [setColor2, setsetColor2] = useState("#fff");
  const [setColor3, setsetColor3] = useState("#fff");
  const [setColor4, setsetColor4] = useState("#fff");

  useEffect(() => {
    dispatch(resetAnswer());
    setsetColor1("#fff");
    setsetColor2("#fff");
    setsetColor3("#fff");
    setsetColor4("#fff");
  }, [props.qNumber]);

  // restore previous checked answer For Single answers
  const option = props.Answers[props.qNumber];
  if (option !== "NA") {
    if (option === "option1" && setColor1 === "#fff") {
      setsetColor1("#0E3F6C");
      dispatch(answered());
    } else if (option === "option2" && setColor2 === "#fff") {
      dispatch(answered());
      setsetColor2("#0E3F6C");
    } else if (option === "option3" && setColor3 === "#fff") {
      dispatch(answered());
      setsetColor3("#0E3F6C");
    } else if (option === "option4" && setColor4 === "#fff") {
      dispatch(answered());
      setsetColor4("#0E3F6C");
    }
  }

  // restore previous checked answer For Multiple answers
  for (let i = 0; i < checkedOptions.length; i++) {
    const option = checkedOptions[i];
    if (option !== "NA") {
      if (option === "option1" && setColor1 === "#fff") {
        dispatch(answered());
        setsetColor1("#0E3F6C");
      } else if (option === "option2" && setColor2 === "#fff") {
        dispatch(answered());
        setsetColor2("#0E3F6C");
      } else if (option === "option3" && setColor3 === "#fff") {
        dispatch(answered());
        setsetColor3("#0E3F6C");
      } else if (option === "option4" && setColor4 === "#fff") {
        dispatch(answered());
        setsetColor4("#0E3F6C");
      }
    }
  }

  //  Store answers
  const physicalDetailsResponse = useSelector(
    (state) => state.physicalDetails.data
  );

  function changeBackground(option) {
    // Store answer for multiple type questions

    if (props.questionType === "checkbox") {
     
      let answer = [];
      if (option === `${props.questionNumber}option1`) {
        if (setColor1 === "#fff") {
          setsetColor1("#0E3F6C");
          checkedOptions[0] = "option1";
        } else {
          setsetColor1("#fff");
          checkedOptions[0] = "NA";
        }
      } else if (option === `${props.questionNumber}option2`) {
        if (setColor2 === "#fff") {
          setsetColor2("#0E3F6C");
          checkedOptions[1] = "option2";
        } else {
          setsetColor2("#fff");
          checkedOptions[1] = "NA";
        }
      } else if (option === `${props.questionNumber}option3`) {
        if (setColor3 === "#fff") {
          setsetColor3("#0E3F6C");
          checkedOptions[2] = "option3";
        } else {
          setsetColor3("#fff");
          checkedOptions[2] = "NA";
        }
      } else if (option === `${props.questionNumber}option4`) {
        if (setColor4 === "#fff") {
          setsetColor4("#0E3F6C");
          checkedOptions[3] = "option4";
        } else {
          setsetColor4("#fff");
          checkedOptions[3] = "NA";
        }
      }
      for (let i = 0; i < checkedOptions.length; i++) {
        if (checkedOptions[i] !== "NA") {
          dispatch(answered());
          answer.push(props.choices[i].id);
        }
      }
      if (
        checkedOptions[0] === "NA" &&
        checkedOptions[1] === "NA" &&
        checkedOptions[2] === "NA" &&
        checkedOptions[3] === "NA"
      ) {
        dispatch(resetAnswer());
      }
      let ans = {
        question: props.questionNumber,
        answers: answer,
        assessment: physicalDetailsResponse.id,
      };

      Data[props.qNumber] = ans;
    } else {
      // Store answers for single type answer questions
      let answer = [0];
      if (option === `${props.questionNumber}option1`) {
        answer[0] = props.choices[0].id;
        dispatch(answered());
        props.Answers[props.qNumber] = "option1";
        setsetColor1("#0E3F6C");
        setsetColor2("#fff");
        setsetColor3("#fff");
        setsetColor4("#fff");
      } else if (option === `${props.questionNumber}option2`) {
        dispatch(answered());
        answer[0] = props.choices[1].id;
        props.Answers[props.qNumber] = "option2";
        setsetColor1("#fff");
        setsetColor2("#0E3F6C");
        setsetColor3("#fff");
        setsetColor4("#fff");
      } else if (option === `${props.questionNumber}option3`) {
        dispatch(answered());
        answer[0] = props.choices[2].id;
        props.Answers[props.qNumber] = "option3";
        setsetColor1("#fff");
        setsetColor2("#fff");
        setsetColor3("#0E3F6C");
        setsetColor4("#fff");
      } else {
        dispatch(answered());
        props.Answers[props.qNumber] = "option4";
        answer[0] = props.choices[3].id;
        setsetColor1("#fff");
        setsetColor2("#fff");
        setsetColor3("#fff");
        setsetColor4("#0E3F6C");
      }

      let ans = {
        question: props.questionNumber,
        answers: answer,
        assessment: physicalDetailsResponse.id,
      };

      Data[props.qNumber] = ans;
    }
  }

  const isAnswered = useSelector((state) => state.questionnaire.isAnswered);



  return (
    <div>
      <div className={`row justify-content-center ${styles.questionNumberBox}`}>
        <p className={styles.title}>Question {props.qNumber + 1}</p>
      </div>

      <div className={`row d-flex justify-content-center`}>
        <div
          className={`d-flex justify-content-center align-items-center ${styles.questionBox}`}
        >
          <p className={`text-center  ${styles.question}`}>
            {props.questionDiscription}
          </p>
        </div>
      </div>

      <div className={`row justify-content-center  ${styles.options}`}>
        <div
          className={`col-6 d-flex justify-content-end  ${styles.radioInputDiv}`}
        >
          {props.choices.length >= 1 && (
            <label
              style={{
                background: setColor1 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor1 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option1`}
            >
              {props.choices[0].choice}
              <div>
                <input
                  type={String(props.questionType)}
                  className={
                    String(props.questionType) === "checkbox"
                      ? styles.optionInputcheckbox
                      : styles.optionInput + " " + styles.radio
                  }
                  name={String(props.optionName)}
                  id={`${props.questionNumber}option1`}
                  autoComplete="off"
                  onClick={() =>
                    changeBackground(`${props.questionNumber}option1`)
                  }
                  checked={
                    props.questionType === "checkbox"
                      ? checkedOptions[0] === "option1"
                      : option === "option1"
                  }
                />
              </div>
            </label>
          )}
        </div>
        <div
          className={`col-6 d-flex justify-content-start  ${styles.radioInputDiv}`}
        >
          {props.choices.length >= 2 && (
            <label
              style={{
                background: setColor2 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor2 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option2`}
            >
              {props.choices[1].choice}
              <div>
                <input
                  type={String(props.questionType)}
                  className={
                    String(props.questionType) === "checkbox"
                      ? styles.optionInputcheckbox
                      : styles.optionInput + " " + styles.radio
                  }
                  name={String(props.optionName)}
                  id={`${props.questionNumber}option2`}
                  autoComplete="off"
                  onClick={() =>
                    changeBackground(`${props.questionNumber}option2`)
                  }
                  checked={
                    props.questionType === "checkbox"
                      ? checkedOptions[1] === "option2"
                      : option === "option2"
                  }
                />
              </div>
            </label>
          )}
        </div>
      </div>

      <div className={`row justify-content-center ${styles.options}`}>
        <div
          className={`col-6 d-flex justify-content-end ${styles.radioInputDiv}`}
        >
          {props.choices.length >= 3 && (
            <label
              style={{
                background: setColor3 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor3 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option3`}
            >
              {props.choices[2].choice}
              <div>
                <input
                  type={String(props.questionType)}
                  className={
                    String(props.questionType) === "checkbox"
                      ? styles.optionInputcheckbox
                      : styles.optionInput + " " + styles.radio
                  }
                  name={String(props.optionName)}
                  id={`${props.questionNumber}option3`}
                  autoComplete="off"
                  onClick={() =>
                    changeBackground(`${props.questionNumber}option3`)
                  }
                  checked={
                    props.questionType === "checkbox"
                      ? checkedOptions[2] === "option3"
                      : option === "option3"
                  }
                />
              </div>
            </label>
          )}
        </div>

        <div
          className={`col-6 d-flex justify-content-start ${styles.radioInputDiv}`}
        >
          {props.choices.length >= 4 && (
            <label
              style={{
                background: setColor4 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor4 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option4`}
            >
              {props.choices[3].choice}
              <div>
                <input
                  type={String(props.questionType)}
                  className={
                    String(props.questionType) === "checkbox"
                      ? styles.optionInputcheckbox
                      : styles.optionInput + " " + styles.radio
                  }
                  name={String(props.optionName)}
                  id={`${props.questionNumber}option4`}
                  autoComplete="off"
                  onClick={() =>
                    changeBackground(`${props.questionNumber}option4`)
                  }
                  checked={
                    props.questionType === "checkbox"
                      ? checkedOptions[3] === "option4"
                      : option === "option4"
                  }
                />
              </div>
            </label>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionMainBox;
