import styles from "../styles/Home.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import SingleTypeFourOption from "../../components/Questions/single-type-four-option";

import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import MoreThanFour from "../../components/Questions/more-than-four-options";

import { Answers, MultipleAnswers, Data } from "../api/answers";
import {
  // questionnaire,
  getQuestionsList,
  resetAnswer,
} from "../../src/slice/questionnaireSlice";
import Image from "next/legacy/image";

import loader from "../../assets/healthAssesment/loader100.gif";

const Question = () => {
  const final_answer = [];

  const isAnswered = useSelector((state) => state.questionnaire.isAnswered);

  const dispatch = useDispatch();
  const [qNumber, setqNumber] = useState(0);

  function nextQuestion() {
    dispatch(resetAnswer());
    if (qNumber < questions.length) setqNumber(qNumber + 1);
  }
  function prevQuestion() {
    if (qNumber > 0) setqNumber(qNumber - 1);
  }
  const router = useRouter();

  const questionnaireResponse = useSelector(
    (state) => state.questionnaire.data
  );

  function submitAns() {
    //Converting in a list
    const userDetails = localStorage.getItem("user");
    const Token = userDetails && JSON.parse(userDetails).token;
    const List = { questionnaire: Data, Token: Token };

    // dispatch(questionnaire(List));

    if (questionnaireResponse !== null)
      router.push("/questions-home/scoreboard");
  }

  const questionsList = useSelector(
    (state) => state.questionnaire.questionsList.results
  );

  useEffect(() => {
    if (!questionsList) {
      const userDetails = localStorage.getItem("user");
      const Token = userDetails && JSON.parse(userDetails).token;
      dispatch(getQuestionsList(Token));
    }
  }, []);

  if (questionsList === undefined) {
    return (
      <div className={`${styles.loader}`}>
        <Image src={loader} alt="loading..." height={100} width={100} />
        <p className={styles.loaderp}>Loading...</p>
      </div>
    );
  }

  let questions = [];
  for (
    let question_number = 1;
    question_number <= questionsList.length;
    question_number++
  ) {
    const choices = []; //Fill the choice array with only ID and choice
    for (
      let choice_number = 0;
      choice_number < questionsList[question_number - 1].choices_details.length;
      choice_number++
    ) {
      let object = {
        id: questionsList[question_number - 1].choices_details[choice_number]
          .id,
        choice:
          questionsList[question_number - 1].choices_details[choice_number]
            .choice,
        unselect_rest:
          questionsList[question_number - 1].choices_details[choice_number]
            .unselect_rest,
      };
      choices.push(object);
    }

    let object = {
      questionNumber: questionsList[question_number - 1].id,
      questionDiscription: questionsList[question_number - 1].question,
      questionType:
        questionsList[question_number - 1].choice_type === "single"
          ? "radio"
          : "checkbox",
      choices: choices,
      choiceName: `question${question_number}`,
    };
    questions.push(object);
  }

  if (questions.length === 0) {
    return <div>Loading1...</div>;
  }

  return (
    <div>
      <div className={`container ${styles.container}`}>
        <div className={`row ${styles.containerRow}`}>
          <div className="col-lg-2"></div>
          <div className="col-12 col-lg-8 align-middle">
            <div className="container-fluid p-0 ">
              <div
                className={
                  (questions[qNumber].choices.length <= 4 && styles.mainbox) ||
                  (questions[qNumber].choices.length > 4 && styles.maxboxbig)
                }
              >
                {questions[qNumber].choices.length <= 4 ? (
                  <SingleTypeFourOption
                    questionNumber={questions[qNumber].questionNumber}
                    questionDiscription={questions[qNumber].questionDiscription}
                    questionType={questions[qNumber].questionType}
                    choiceName={questions[qNumber].choiceName}
                    qNumber={qNumber}
                    choices={questions[qNumber].choices}
                    Answers={Answers}
                    MultipleAnswers={MultipleAnswers}
                    Data={Data}
                    final_answer={final_answer}
                  />
                ) : (
                  <MoreThanFour
                    questionNumber={questions[qNumber].questionNumber}
                    questionDiscription={questions[qNumber].questionDiscription}
                    questionType={questions[qNumber].questionType}
                    choiceName={questions[qNumber].choiceName}
                    choices={questions[qNumber].choices}
                    qNumber={qNumber}
                    MultipleAnswers={MultipleAnswers}
                    Data={Data}
                    final_answer={final_answer}
                  />
                )}
                <div className={`row justify-content-center `}>
                  <div
                    className={`row justify-content-center ${styles.backNextButtonRow}`}
                  >
                    <div className={`col-4 d-flex justify-content-start `}>
                      <button
                        type="button"
                        className={
                          (qNumber !== 0 && styles.backbtn) ||
                          (qNumber === 0 && styles.disbackbtn) ||
                          (qNumber === questions.length - 1 &&
                            styles.lastbackbtn)
                        }
                        disabled={qNumber === 0}
                        onClick={() => prevQuestion()}
                        style={{ cursor: "pointer" }}
                      >
                        Prev
                      </button>
                    </div>
                    <div className={`col-4 d-flex justify-content-center`}>
                      <nav aria-label={`Page navigation example`}>
                        <ul className={`pagination ${styles.paginationul}`}>
                          <li className="page-item m-1">{qNumber + 1}</li>
                          <li className="page-item m-1">of</li>
                          <li className="page-item m-1">{questions.length}</li>
                        </ul>
                      </nav>
                    </div>
                    <div className={`col-4 d-flex justify-content-end `}>
                      {qNumber !== questions.length - 1 && (
                        <button
                          type="button"
                          className={
                            !isAnswered ? styles.disnextbtn : styles.nextbtn
                          }
                          onClick={() => nextQuestion()}
                          disabled={!isAnswered}
                          style={{ cursor: "pointer" }}
                        >
                          Next
                        </button>
                      )}
                      {qNumber === questions.length - 1 && (
                        <button
                          type="button"
                          className={
                            !isAnswered ? styles.disnextbtn : styles.nextbtn
                          }
                          onClick={() => submitAns()}
                          disabled={!isAnswered}
                          style={{ cursor: "pointer" }}
                        >
                          Submit
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-2"></div>
        </div>
      </div>
    </div>
  );
};

export default Question;
