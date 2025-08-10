import React, { useEffect } from "react";
import styles from "../../pages/styles/more-than-four-options.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { useState } from "react";

import { useSelector, useDispatch } from "react-redux";

import { answered, resetAnswer } from "../../src/slice/questionnaireSlice";

const MoreThanTen = (props) => {
  const dispatch = useDispatch();
  const physicalDetailsResponse = useSelector(
    (state) => state.physicalDetails.data
  );

 

  const MultipleAnswers = props.MultipleAnswers;

  const Data = props.Data;

  const [setColor1, setsetColor1] = useState("#fff");
  const [setColor2, setsetColor2] = useState("#fff");
  const [setColor3, setsetColor3] = useState("#fff");
  const [setColor4, setsetColor4] = useState("#fff");
  const [setColor5, setsetColor5] = useState("#fff");
  const [setColor6, setsetColor6] = useState("#fff");
  const [setColor7, setsetColor7] = useState("#fff");
  const [setColor8, setsetColor8] = useState("#fff");
  const [setColor9, setsetColor9] = useState("#fff");
  const [setColor10, setsetColor10] = useState("#fff");


  useEffect(() => {
    dispatch(resetAnswer());
    setsetColor1("#fff");
    setsetColor2("#fff");
    setsetColor3("#fff");
    setsetColor4("#fff");
    setsetColor5("#fff");
    setsetColor6("#fff");
    setsetColor7("#fff");
    setsetColor8("#fff");
    setsetColor9("#fff");
    setsetColor10("#fff");
  }, [props.qNumber]);

  const checkedOptions = MultipleAnswers[props.qNumber];
  let answer = [];
  let ansed = false;
  for (let i = 0; i < checkedOptions.length; i++) {
    const option = checkedOptions[i];
    if (option !== "NA") {
      if (option === "option1" && setColor1 === "#fff") {
        setsetColor1("#0E3F6C");
      } else if (option === "option2" && setColor2 === "#fff") {
        setsetColor2("#0E3F6C");
      } else if (option === "option3" && setColor3 === "#fff") {
        setsetColor3("#0E3F6C");
      } else if (option === "option4" && setColor4 === "#fff") {
        setsetColor4("#0E3F6C");
      } else if (option === "option5" && setColor5 === "#fff") {
        setsetColor5("#0E3F6C");
      } else if (option === "option6" && setColor6 === "#fff") {
        setsetColor6("#0E3F6C");
      } else if (option === "option7" && setColor7 === "#fff") {
        setsetColor7("#0E3F6C");
      } else if (option === "option8" && setColor8 === "#fff") {
        setsetColor8("#0E3F6C");
      } else if (option === "option9" && setColor9 === "#fff") {
        setsetColor9("#0E3F6C");
      } else if (option === "option10" && setColor10 === "#fff") {
        setsetColor10("#0E3F6C");
      }
    }
  }
  for (let i = 0; i < checkedOptions.length; i++) {
    if (checkedOptions[i] !== "NA") {
      ansed = true;
      dispatch(answered());
      answer.push(props.choices[i].id);
    }
  }
  if (ansed === false) {
    dispatch(resetAnswer());
  }

  const ans = {
    question: props.questionNumber,
    answers: answer,
    assessment: physicalDetailsResponse.id,
  };
  Data[props.qNumber] = ans;

  function changeBackground(option) {
    console.log(props?.choices[0]?.unselect_rest,"klkl")
    
    if (option === `${props.questionNumber}option1`) {
      if (setColor1 === "#fff") {
        setsetColor1("#0E3F6C");
        MultipleAnswers[props.qNumber][0] = "option1";
      } else {
        MultipleAnswers[props.qNumber][0] = "NA";
        setsetColor1("#fff");
      }
    } else if (option === `${props.questionNumber}option2`) {
      if (setColor2 === "#fff") {
        setsetColor2("#0E3F6C");
        MultipleAnswers[props.qNumber][1] = "option2";
      } else {
        setsetColor2("#fff");
        MultipleAnswers[props.qNumber][1] = "NA";
      }
    } else if (option === `${props.questionNumber}option3`) {
      if (setColor3 === "#fff") {
        setsetColor3("#0E3F6C");
        MultipleAnswers[props.qNumber][2] = "option3";
      } else {
        setsetColor3("#fff");
        MultipleAnswers[props.qNumber][2] = "NA";
      }
    } else if (option === `${props.questionNumber}option4`) {
      if (setColor4 === "#fff") {
        setsetColor4("#0E3F6C");
        MultipleAnswers[props.qNumber][3] = "option4";
      } else {
        setsetColor4("#fff");
        MultipleAnswers[props.qNumber][3] = "NA";
      }
    } else if (option === `${props.questionNumber}option5`) {
      if (setColor5 === "#fff") {
        setsetColor5("#0E3F6C");
        MultipleAnswers[props.qNumber][4] = "option5";
      } else {
        setsetColor5("#fff");
        MultipleAnswers[props.qNumber][4] = "NA";
      }
    } else if (option === `${props.questionNumber}option6`) {
      if (setColor6 === "#fff") {
        setsetColor6("#0E3F6C");
        MultipleAnswers[props.qNumber][5] = "option6";
      } else {
        setsetColor6("#fff");
        MultipleAnswers[props.qNumber][5] = "NA";
      }
    } else if (option === `${props.questionNumber}option7`) {
      if (setColor7 === "#fff") {
        setsetColor7("#0E3F6C");
        MultipleAnswers[props.qNumber][6] = "option7";
      } else {
        setsetColor7("#fff");
        MultipleAnswers[props.qNumber][6] = "NA";
      }
    } else if (option === `${props.questionNumber}option8`) {
      if (setColor8 === "#fff") {
        setsetColor8("#0E3F6C");
        MultipleAnswers[props.qNumber][7] = "option8";
      } else {
        setsetColor8("#fff");
        MultipleAnswers[props.qNumber][7] = "NA";
      }
    } else if (option === `${props.questionNumber}option9`) {
      if (setColor9 === "#fff") {
        setsetColor9("#0E3F6C");
        MultipleAnswers[props.qNumber][8] = "option9";
      } else {
        setsetColor9("#fff");
        MultipleAnswers[props.qNumber][8] = "NA";
      }
    } else if (option === `${props.questionNumber}option10`) {
      if (setColor10 === "#fff") {
        setsetColor10("#0E3F6C");
        MultipleAnswers[props.qNumber][9] = "option10";
      } else {
        setsetColor10("#fff");
        MultipleAnswers[props.qNumber][9] = "NA";
      }
    }
  }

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
          {props.choices.length > 0 && (
            <label
              style={{
                background: setColor1 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor1 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option1`}
            >
              {props.choices[0].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option1`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option1`,)
                }
                checked={checkedOptions[0] === "option1"}
              />
            </label>
          )}
        </div>
        <div
          className={`col-6 d-flex justify-content-start  ${styles.radioInputDiv}`}
        >
          {props.choices.length > 1 && (
            <label
              style={{
                background: setColor2 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor2 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option2`}
            >
              {props.choices[1].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option2`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option2`)
                }
                checked={checkedOptions[1] === "option2"}
              />
            </label>
          )}
        </div>
      </div>

      <div className={`row justify-content-center ${styles.options}`}>
        <div
          className={`col-6 d-flex justify-content-end ${styles.radioInputDiv}`}
        >
          {props.choices.length > 2 && (
            <label
              style={{
                background: setColor3 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor3 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option3`}
            >
              {props.choices[2].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option3`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option3`)
                }
                checked={checkedOptions[2] === "option3"}
              />
            </label>
          )}
        </div>

        <div
          className={`col-6 d-flex justify-content-start ${styles.radioInputDiv}`}
        >
          {props.choices.length > 3 && (
            <label
              style={{
                background: setColor4 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor4 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option4`}
            >
              {props.choices[3].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option4`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option4`)
                }
                checked={checkedOptions[3] === "option4"}
              />
            </label>
          )}
        </div>
      </div>
      <div className={`row justify-content-center ${styles.options}`}>
        <div
          className={`col-6 d-flex justify-content-end ${styles.radioInputDiv}`}
        >
          {props.choices.length > 4 && (
            <label
              style={{
                background: setColor5 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor5 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option5`}
            >
              {props.choices[4].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option5`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option5`)
                }
                checked={checkedOptions[4] === "option5"}
              />
            </label>
          )}
        </div>

        <div
          className={`col-6 d-flex justify-content-start ${styles.radioInputDiv}`}
        >
          {props.choices.length > 5 && (
            <label
              style={{
                background: setColor6 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor6 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option6`}
            >
              {props.choices[5].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option6`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option6`)
                }
                checked={checkedOptions[5] === "option6"}
              />
            </label>
          )}
        </div>
      </div>

      <div className={`row justify-content-center ${styles.options}`}>
        <div
          className={`col-6 d-flex justify-content-end ${styles.radioInputDiv}`}
        >
          {props.choices.length > 6 && (
            <label
              style={{
                background: setColor7 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor7 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option7`}
            >
              {props.choices[6].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option7`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option7`)
                }
                checked={checkedOptions[6] === "option7"}
              />
            </label>
          )}
        </div>

        <div
          className={`col-6 d-flex justify-content-start ${styles.radioInputDiv}`}
        >
          {props.choices.length > 7 && (
            <label
              style={{
                background: setColor8 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor8 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option8`}
            >
              {props.choices[7].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option8`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option8`)
                }
                checked={checkedOptions[7] === "option8"}
              />
            </label>
          )}
        </div>
      </div>

      <div className={`row justify-content-center ${styles.options}`}>
        <div
          className={`col-6 d-flex justify-content-end ${styles.radioInputDiv}`}
        >
          {props.choices.length > 8 && (
            <label
              style={{
                background: setColor9 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor9 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn  ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option9`}
            >
              {props.choices[8].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option9`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option9`)
                }
                checked={checkedOptions[8] === "option9"}
              />
            </label>
          )}
        </div>

        <div
          className={`col-6 d-flex justify-content-start ${styles.radioInputDiv}`}
        >
          {props.choices.length > 9 && (
            <label
              style={{
                background: setColor10 === "#fff" ? "#fff" : "#0E3F6C",
                color: setColor10 === "#0E3F6C" ? "#fff" : "#000",
              }}
              className={`btn ${styles.optionLabel}`}
              htmlFor={`${props.questionNumber}option10`}
            >
              {props.choices[9].choice}
              <input
                type={String(props.questionType)}
                className={styles.optionInput + " " + styles.radio}
                name={String(props.optionName)}
                id={`${props.questionNumber}option10`}
                autoComplete="off"
                onClick={() =>
                  changeBackground(`${props.questionNumber}option10`)
                }
                checked={checkedOptions[9] === "option10"}
              />
            </label>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoreThanTen;
