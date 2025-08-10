import React, { useEffect, useState } from "react";
import Image from "next/legacy/image";
import { useDispatch, useSelector } from "react-redux";
import { updateAssesment } from "../../src/slice/healthAssesmentSlice";
import {
  getQuestionsList,
  addQuestionaree,
  editQuestionnare,
  userHealthReport,
  resetData,
} from "../../src/slice/questionnaireSlice";
import Greatwork from "./Greatwork";
import CircularProgress from "@mui/material/CircularProgress";
import { useRouter } from "next/router";
import styles from "./form.module.css";
import { AiFillStar } from "react-icons/ai";
let MODAL_SHOWN_QUESTION_MULTIPLE = 4;

function Form({ windowWidth, BackForm, assMentId }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const listOfQuestion = useSelector((store) => store.questionnaire);
  const { loading, questionsList, data } = listOfQuestion;
  useEffect(() => {
    if (!questionsList?.results) {
      const userDetails = localStorage.getItem("user");
      const Token = userDetails && JSON.parse(userDetails).token;
      dispatch(getQuestionsList(Token));

    }
  }, []);

  //getting score for 4 question
  const userScore = useSelector((store) => store.questionnaire);
  const { healthReport, loading: score4loading } = userScore;


  const route = () => {
    const userDetails = localStorage.getItem("user");
    const Token = userDetails && JSON.parse(userDetails).token;
    const member = JSON.parse(localStorage.getItem("selectedMember"));

    dispatch(resetData());

    const apiBody = {
      completed: true,
    };
    const body = {
      Token,
      apiBody,
    };
    if (assMentId) {
      apiBody.AssessmentId = assMentId;


      dispatch(updateAssesment(body));
    }

    setTimeout(() => {
      router.push(`/questions-home/scoreboard/?member_id=${member.id}`);
    }, 2000);
  };

  //IMAGES for radio and checkbox
  const checkboxInActive =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/78e3787a-39af-4c9e-bef0-553c014e8bb4.png";
  const checkBoxActive =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/639aaa5e-db58-400d-bc68-62df49dee9d5.png";

  const RadioActive =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a21c75da-d763-4577-ba65-90701d0ba292.png";
  const RadioInactive =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9c52571a-fceb-4b4b-9883-9741eb0d0870.png";
  ///images for RADIO AND CHECKBOX

  const [apiResponseState, setResponseState] = useState([]);
  const assisment = useSelector((store) => store.physicalDetails);

  const {
    data: { id },
  } = assisment;

  const getFourthAnswer = () => {
    const userDetails = localStorage.getItem("user");
    const Token = userDetails && JSON.parse(userDetails).token;
    if (id && id !== "") {
      const data = { assessmentID: id, Token: Token };
      dispatch(userHealthReport(data));
    }
  };

  const [disable, setDisable] = useState(true);

  const handelForm = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (!loading) {
      if (apiResponseState?.length > 0 && apiResponseState?.[currentQuestion]) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    }
  }, [loading]);



  useEffect(() => {
    if (Object.keys(data).length > 0) {
      const {
        answers,
        assessment,
        id,
        question,
        questions_details: { choice_type },
        answers_details,
      } = data;
      const obj = {
        answers,
        assessment,
        id,
        question,
        choice_type,
        removeId: answers_details?.[0]?.choice == "None" && [
          answers_details?.[0]?.id,
        ],
        // removeId:answers_details[0].?
        answers_details,
      };
      // const res = [...apiResponseState, answers, assessment, id]

      if (apiResponseState?.length > 0) {
        const array = apiResponseState.filter((val) => {
          return val.id !== id && val.question !== question;
        });
        const sorted = [...array, obj].sort((a, b) => {
          return a.question - b.question;
        });
        setResponseState(sorted);
      } else {
        setResponseState([...apiResponseState, obj]);
      }
    }
  }, [data]);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [QuestionType, setQuestionType] = useState([]);
  const [selectedOption, setSelectedOption] = useState({});
  const [countNext, setcountNext] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [nextModalShownAfterQues, setNextModalShownAfterQues] = useState(4);

  let applaud =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/d1e260aa-393a-45b9-8c7b-16c2b720e903.png";
  let aim =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1c021cf7-d668-418e-a0f7-19e8559e1aeb.png";
  let duo =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f6b5f74d-c2af-48f8-8e7b-e46596b57fdd.png";
  const [ModelInfo, setModelInfo] = useState({});

  useEffect(() => {
    if (
      questionsList &&
      questionsList?.results &&
      questionsList?.results.length > 0
    ) {
      setQuestionType(questionsList?.results);
    }
  }, [questionsList]);

  const score = data?.partial_score;
  useEffect(() => {
    if (currentQuestion == 4) {
      if (score4loading) {
        setModelInfo({ loading: true });
      } else {
        if (score >= 24) {
          setModelInfo({
            title: "Bravo, you’re on the right track!",
            type: "process",
            para_1:
              "A healthy mind is in a healthy body and you do take care of your health which is AWESOME!",
            para_2:
              "Answer a few more questions for us so that we can give you a health assessment.",
            img: duo,
            loading: false,
          });
        } else {
          setModelInfo({
            title: "There’s always room for improvement!",
            process: 1,
            para_1:
              "You can create great health and well-being by making a few changes in your lifestyle.",
            para_2:
              "Answer the remaining questions for us so that we can give you a health assessment.",
            img: duo,
            loading: false,
          });
        }
      }
    }
    if (currentQuestion + 1 == 8) {
      setModelInfo({
        title: "You’re nearly there!",
        process: 2,
        para_1:
          "Bring it home by answering just 4 more questions for us so we can tailor the scorecard as per your answers.",
        para_2: null,
        img: aim,
      });
    }
    if (currentQuestion + 1 == 12) {
      setModelInfo({
        title: "Congratulations, You did it!",
        process: 3,
        para_1: "Get your scorecard and take charge of your health.",
        para_2: null,
        img: applaud,
      });
    }
  }, [currentQuestion, score4loading]);

  const [click, setClick] = useState(false);
  const addToActive = (items, type, choiceType) => {
    {
      type ? setClick(true) : setClick(false);
    }
    {

    }
    let array = [];
    if (type == "single") {
      const userDetails = localStorage.getItem("user");
      const Token = userDetails && JSON.parse(userDetails).token;

      if (
        apiResponseState?.length > 0 &&
        apiResponseState[currentQuestion]?.id
      ) {
        setSelectedOption({
          count: currentQuestion + 1,
          question: items?.question,
          array: [items?.id],
          answer: items?.id,
          id:
            apiResponseState?.length > 0 &&
            apiResponseState[currentQuestion]?.id,
        });

      } else {

        const apiBody = {
          question: items?.question,
          answers: [items?.id],
          assessment: id,
        };

        const data = {
          Token,
          apiBody,
        };
        dispatch(addQuestionaree(data));
        setCurrentQuestion(currentQuestion + 1);

        if (currentQuestion + 1 === nextModalShownAfterQues) {
          setShowModal(true);
          setNextModalShownAfterQues(
            nextModalShownAfterQues + MODAL_SHOWN_QUESTION_MULTIPLE
          );
        } else {
          setShowModal(false);
        }
      }
    } else {
      setDisable(false);
      let array = [];
      setSelectedOption({
        ...selectedOption,
        count: currentQuestion + 1,
        question: items?.question,
        multipleArray: [items?.id],
        answer: items?.id,
        id:
          apiResponseState?.length > 0 && apiResponseState[currentQuestion]?.id,
      });

      if (items?.choice == "None") {
        setSelectedOption({
          ...selectedOption,
          count: currentQuestion + 1,
          question: items?.question,
          multipleArray: [items?.id],
          removeId: [items?.id],
          id:
            apiResponseState?.length > 0 &&
            apiResponseState[currentQuestion]?.id,
        });
      } else {
        if (selectedOption?.multipleArray?.length > 0) {
          if (selectedOption?.multipleArray?.includes(items?.id)) {

            setSelectedOption({
              ...selectedOption,
              count: currentQuestion + 1,
              id:
                apiResponseState?.length > 0 &&
                apiResponseState[currentQuestion]?.id,
              question: items?.question,
              multipleArray: selectedOption?.multipleArray.filter(
                (value) => value !== items?.id
              ),
            });
          } else {


            setSelectedOption({
              ...selectedOption,
              count: currentQuestion + 1,
              id:
                apiResponseState?.length > 0 &&
                apiResponseState[currentQuestion]?.id,
              question: items?.question,
              multipleArray: [
                ...selectedOption?.multipleArray.filter(
                  (value) => value !== selectedOption?.removeId?.[0]
                ),
                items?.id,
              ],
            });
          }
        } else {
          setSelectedOption({
            ...selectedOption,
            count: currentQuestion + 1,
            id:
              apiResponseState?.length > 0 &&
              apiResponseState[currentQuestion]?.id,
            question: items?.question,
            multipleArray: [items?.id],
          });
        }
      }
    }
  };


  //handel next back button
  const handelButton = (length, type, mainType, Qnumber) => {
    setcountNext(currentQuestion + 1);

    if (type == "next") {
      const userDetails = localStorage.getItem("user");
      const Token = userDetails && JSON.parse(userDetails).token;

      if (
        apiResponseState.length > 0 &&
        apiResponseState?.[currentQuestion + 1]
      ) {
        currentQuestion + 1 === length
          ? null
          : setCurrentQuestion(currentQuestion + 1);

        const {
          answers,
          assessment,
          id,
          question,
          choice_type,
          answers_details,
          removeId,
        } = apiResponseState?.[currentQuestion + 1];

        if (choice_type == "single") {
          setSelectedOption({
            question,
            array: answers,
            assessment,
            id,
            answers_details,
            removeId,
            count: countNext,
          });
        } else {
          setSelectedOption({
            question,
            multipleArray: answers,
            assessment,
            id,
            answers_details,
            removeId,
            count: countNext,
          });
        }
      }
      const apiBody = {
        question: selectedOption?.question,
        answers:
          mainType == "single"
            ? selectedOption?.array
            : selectedOption?.multipleArray,
        assessment: id,
      };

      const data = {
        Token,
        apiBody,
      };

      if (selectedOption?.id && selectedOption?.id !== "") {
        if (
          selectedOption?.question == Qnumber &&
          data?.apiBody.answers.length > 0
        ) {

          data.updateId = selectedOption?.id;
          dispatch(editQuestionnare(data));
          currentQuestion + 1 === length
            ? null
            : setCurrentQuestion(currentQuestion + 1);
        } else {
          alert("please select option");
        }
      } else {
        if (Object.keys(selectedOption).length > 0) {
          if (
            selectedOption?.count == currentQuestion + 1 &&
            data?.apiBody.answers.length > 0
          ) {
            dispatch(addQuestionaree(data));

            if (data?.apiBody.question == 17) {
              getFourthAnswer();
            }

            currentQuestion + 1 === length
              ? null
              : setCurrentQuestion(currentQuestion + 1);

            if (currentQuestion + 1 === nextModalShownAfterQues) {
              setShowModal(true);
              setNextModalShownAfterQues(
                nextModalShownAfterQues + MODAL_SHOWN_QUESTION_MULTIPLE
              );
            } else {
              setShowModal(false);
            }
            if (currentQuestion + 1 === length) {
              localStorage.setItem("assessmentID", JSON.stringify(id));
            }
          } else {
            alert("please select option");
          }
        } else {
          alert("please select option");
        }
      }
    } else {
      // currentQuestion >= 1 ? setCurrentQuestion(currentQuestion - 1): ()=>{BackForm({}) }
      setDisable(false);
      if (currentQuestion >= 1) {
        setCurrentQuestion(currentQuestion - 1);
      } else {
        BackForm();
        return;
      }
      if (
        apiResponseState.length > 0 &&
        apiResponseState?.[currentQuestion - 1]
      ) {
        const {
          answers,
          assessment,
          id,
          question,
          choice_type,
          answers_details,
          removeId,
        } = apiResponseState?.[currentQuestion - 1];

        if (choice_type == "single") {
          setSelectedOption({
            question,
            array: answers,
            assessment,
            id,
            answers_details,
            removeId,
            count: currentQuestion,
          });
        } else {
          setSelectedOption({
            question,
            multipleArray: answers,
            assessment,
            id,
            answers_details,
            removeId,
            count: currentQuestion,
          });
        }
        setShowModal(false);
      }
    }
  };



  return (
    <div
      className={
        windowWidth > 780
          ? `${styles.mainContainer} p-2 font_bold   w_47 mx_auto`
          : ` ${styles.mainContainer}  p-2 font_bold   h_100vh`
      }
    >
      {loading ? (
        <div className="loaderParent">
          <CircularProgress />
        </div>
      ) : showModal ? (
        <Greatwork
          setShowModal={setShowModal}
          nextModalShownAfterQues={nextModalShownAfterQues}
          ModelInfo={ModelInfo}
          redirect={route}
          questionNum={currentQuestion + 1}
        />
      ) : (
        <div className="activeClass ">
          {/* <p className='normal_text '> Question {currentQuestion + 1} of {questionsList?.results?.length}</p> */}

          <div className="activeClass my-2" style={{ margin: "2rem 0" }}>
            <div
              className={`${styles.starDiv} star_pairs w_33 d_flex d_AIC d_JSB normal_text`}
            >
              <AiFillStar />
              <AiFillStar />
            </div>

            <progress
              className={`${styles.progress} normal_text w-100`}
              value={currentQuestion + 1}
              max={questionsList?.results?.length}
            >
              32%
            </progress>
          </div>

          <form
            onSubmit={handelForm}
            className={`${styles.form} bg_white   my-1 normal_text p-2 `}
          >
            <p className="text_dark font_2ren " style={{ margin: "2rem 0" }}>
              {QuestionType?.length > 0 &&
                QuestionType?.[currentQuestion]?.question}
            </p>

            {QuestionType?.[currentQuestion]?.choices_details.map(
              (items, idx) => {
                return (
                  <div
                    className={
                      selectedOption?.array?.includes(items?.id) ||
                      selectedOption?.multipleArray?.includes(items?.id)
                        ? `${styles.marginBox} activeQuestion d_flex border p-1 d_AIC d_JSB cur_pointer`
                        : `${styles.marginBox} d_flex border p-1 d_AIC d_JSB cur_pointer`
                    }
                    key={items?.id}
                    onClick={() => {
                      addToActive(
                        items,
                        QuestionType?.[currentQuestion]?.choice_type
                      );
                    }}
                  >
                    <p
                      className="font_2ren"
                      style={{ margin: 0, padding: ".5rem" }}
                    >
                      {" "}
                      {items?.choice}{" "}
                    </p>
                    <div
                      style={{
                        margin: "0 1rem",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {selectedOption?.array?.includes(items?.id) ||
                      selectedOption?.multipleArray?.includes(items?.id) ? (
                        <Image
                          src={
                            QuestionType?.[currentQuestion]?.choice_type ==
                            "single"
                              ? RadioActive
                              : checkBoxActive
                          }
                          width={20}
                          height={20}
                        />
                      ) : (
                        <Image
                          src={
                            QuestionType?.[currentQuestion]?.choice_type ==
                            "single"
                              ? RadioInactive
                              : checkboxInActive
                          }
                          width={20}
                          height={20}
                        />
                      )}
                    </div>
                  </div>
                );
              }
            )}
          </form>

          <div className="buttons my-2 d_flex d_JSB">
            <button
              onClick={() =>
                handelButton(
                  questionsList?.results.length,
                  "back",
                  QuestionType?.[currentQuestion]?.choice_type,
                  QuestionType?.[currentQuestion]?.choices_details?.[
                    currentQuestion
                  ]?.id
                )
              }
              // className={`btn border  normal_text text_primary w_33 border-red text_pink`}
              className={`${styles.primaryButton} cur_pointer`}
              type="button"
            >
              Back
            </button>
            <button
              onClick={() =>
                handelButton(
                  questionsList?.results.length,
                  "next",
                  QuestionType?.[currentQuestion]?.choice_type,
                  QuestionType?.[currentQuestion]?.id
                )
              }
              className={
                disable
                  ? `${styles.nextButton} ${styles.disable} cur_pointer`
                  : `${styles.nextButton} cur_pointer`
              }
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Form;
