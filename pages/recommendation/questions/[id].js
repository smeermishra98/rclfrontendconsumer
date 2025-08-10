import React, { useEffect, useState, useRef } from "react";
import styles from "./questions.module.css";
import { useSelector, useDispatch } from "react-redux";
import { useDeviceType } from "../../../customHooks";
import Header from "../../../components/HeaderV5/Header";
import Footer from "../../../components/FooterV5/Footer";
import { useRouter } from "next/router";
import { getIndividualMember } from "../../../src/slice/userSlice";
import MobileTitleBarV2 from "../../../components/MobileTitleBarV2";
import Loader from "../../../components/Loader/Loader";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import AlertSnackBar from "../../../components/CartV2/AlertSnackbar/AlertSnackbar";
import { CircularProgress } from "@mui/material";

let questionResponses = [];

const Questions = ({ memberId }) => {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const router = useRouter();
  const clientIdRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [Quesdata, setQuesdata] = useState([]);
  const [packResponse, setPackResponse] = useState("");
  const [resultantArr, setResultantArr] = useState(
    new Array(Quesdata?.length)?.fill([])
  );
  const [error, setError] = useState("");
  const [postDataLoading, setPostDataLoading] = useState(false);

  const { individualMember, individualMemberLoading } = useSelector(
    (state) => state.user
  );
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const userProfile = useSelector((state) => state?.loginPageSlice?.useProfile);

  const token = userDetails?.user?.token;

  useEffect(() => {
    token && fetchQuestionsAndResponses();

    // getting individual member details

    if (token) {
      const data = {
        token: token,
        memberId,
      };
      dispatch(getIndividualMember(data));
    }

    //--------------Listenening event for Gtag track--------------------
    document.addEventListener("visibilitychange", visibilityChangeHandler);

    // Getting Gtag Client Id
    gtag(
      "get",
      'G-2EPCJ70498"',
      "client_id",
      (clientd) => (clientIdRef.current = clientd)
    );

    return () => {
      document.removeEventListener("visibilitychange", visibilityChangeHandler);
    };
  }, [token]);

  // handling clear all answers
  const clearAllHandler = () => {
    setResultantArr(new Array(Quesdata?.length)?.fill([]));
  };

  // handling submit btn for qustions and ansures
  const handleSubmit = async (e) => {
    sendTrackingData();
    setPostDataLoading(true);

    //handle GA events for suggest package btn in package selector
    window.gtag("event", "pkg_suggest_click", {
      page_title: "Package Selector",
    });

    e.preventDefault();

    for (let i = 0; i < resultantArr?.length; i++) {
      const element = resultantArr[i];

      if (element?.length === 0) {
        setError("Please answer all questions");
        setPostDataLoading(false);
        return;
      }
    }

    axios
      .post(
        `${PrefixApi}health-risk/package-selector/`,
        {
          choices_id: resultantArr?.flat(),
          member_id: memberId,
        },
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      )
      .then((res) => {
        setPackResponse(res?.data);

        //--------------response id for recommended and alternated packages-------------
        const resKey = res?.data?.key;

        router.push(
          `/recommendation/suggest-package/${memberId}?key=${resKey}`
        );
        setPostDataLoading(false);
      })
      .catch((err) => {
        if (err?.response?.status === 400) {
          setError(err?.response?.data?.detail);
          setResultantArr(new Array(Quesdata?.length)?.fill([]));
        }
        setPostDataLoading(false);
      })
      .finally(() => {
        setPostDataLoading(false);
      });
  };

  const fetchQuestionsAndResponses = () => {
    setLoading(true);

    const questions = axios.get(
      `${PrefixApi}health-risk/package-selector-questions/`
    );

    const responses = axios.get(
      `${PrefixApi}blog/selector-answer/?member_id=${memberId}`,
      {
        headers: {
          Authorization: `Token ${token}`,
        },
      }
    );

    Promise.all([questions, responses]).then((values) => {
      let selectedChoices = values[1]?.data?.selected_choices?.map(Number);
      let questions = values[0]?.data;

      let finalArr = [];

      for (let i = 0; i < questions.length; i++) {
        const element = questions[i];

        let arr = [];
        for (let j = 0; j < element?.choices_details.length; j++) {
          const el = element?.choices_details[j];

          if (selectedChoices?.includes(el?.id)) {
            arr.push(el?.id);
          }
        }
        finalArr.push(arr);
      }

      setResultantArr(finalArr);
      setQuesdata(questions);
    });
  };

  const sendTrackingData = () => {
    if (questionResponses?.length) {
      // console.log('visibility change');
      // gtag('config', 'G-2EPCJ70498', { 'transport_type': 'beacon' })
      const measurement_id = "G-2EPCJ70498";
      const api_secret = "lGWTjKFsSVidlpSC0sAMAQ";
      const client_id = clientIdRef.current;
      const user_id = userProfile?.profile?.uuid;

      // fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${measurement_id}&api_secret=${api_secret}`, {
      //   method: "POST",
      //   body: JSON.stringify({
      //     client_id: client_id,
      //     user_id: user_id,
      //     events: [{
      //       name: 'package_selector_responses',
      //       params: {
      //         memberId: memberId,
      //         gender: individualMember?.customer_gender ?? "Male",
      //         responses: JSON.stringify(questionResponses)
      //       },
      //     }]
      //   }),
      //   keepalive: true,
      // });

      navigator.sendBeacon(
        `https://www.google-analytics.com/mp/collect?measurement_id=${measurement_id}&api_secret=${api_secret}`,
        JSON.stringify({
          client_id: client_id,
          user_id: user_id,
          events: [
            {
              name: "package_selector_responses",
              params: {
                memberId: memberId,
                gender: individualMember?.customer_gender ?? "Male",
                responses: JSON.stringify(questionResponses),
              },
            },
          ],
        })
      );

      questionResponses = [];
    }
  };

  const visibilityChangeHandler = () => {
    if (document?.visibilityState === "hidden") sendTrackingData();
  };

  const updateResultantArr = (i, data) => {
    let res = [...resultantArr];
    res[i] = data;
    setResultantArr(res);
  };

  const ClearAllBtn = () => {
    return (
      <div className={styles.clearAll} onClick={clearAllHandler}>clear all</div>
    )
  }

  return (
    <>
      {deviceType !== "mobile" ? <Header /> : null}

      <section className="main-container">
        <MobileTitleBarV2
          title={"Package Selector"}
          // sappbtn={"Clear all"}
          // sappBtnHandeler={sappBtnHandeler}
          additionalButton={ClearAllBtn}
        />

        {individualMemberLoading ? (
          <div className={styles.loader}>
            <Loader />
          </div>
        ) : (
          <>
            <div className={styles.user__details}>
              <span>
                {individualMember?.first_name} {individualMember?.last_name} |{" "}
                {individualMember?.customer_age} |{" "}
                {individualMember?.customer_gender}
              </span>
              <p className={styles.para}>
                Take a quick quiz to know the best package for you
              </p>
            </div>
            {/* questions answers form */}
            <form
              className={styles.container_for_questions}
              onSubmit={handleSubmit}
            >
              {Quesdata.length &&
                Quesdata.map((question, i) => {
                  return (
                    <MonoQuestion
                      Quesdata={Quesdata}
                      question={question}
                      i={i}
                      resultantArr={resultantArr[i]}
                      setResultantArr={(data) => updateResultantArr(i, data)}
                    />
                  );
                })}
              <div className={styles.btnCentricDiv}>
                <button
                  className={styles.get_started_btn}
                  type="submit"
                  disabled={postDataLoading}
                >
                  {postDataLoading ? (
                    <CircularProgress
                      style={{ cursor: "pointer", color: "#fff" }}
                      thickness={7}
                      size="22px"
                    />
                  ) : (
                    "Suggest a Package"
                  )}
                </button>
              </div>
            </form>
            <AlertSnackBar
              message={error}
              setMessage={setError}
              autoHideTime={3000}
            />
          </>
        )}
      </section>
      {deviceType !== "mobile" ? <Footer /> : null}
    </>
  );
};

function MonoQuestion({
  Quesdata,
  question,
  i,
  resultantArr,
  setResultantArr,
}) {
  const [noneValue, setNoneValue] = useState("");

  useEffect(() => {
    for (let i = 0; i < question?.choices_details.length; i++) {
      const element = question?.choices_details[i];

      if (element?.choice === "None") {
        setNoneValue(element?.id);
      }
    }
  }, []);

  const trackingDataToSend = (choice) => {
    let tmpQuestionResponses = null;
    let found = false;
    for (let index = 0; index < questionResponses.length; index++) {
      let ques = questionResponses[index] ?? {};
      if (ques?.quesId === question?.id) {
        found = true;
        let responses = ques?.responses ?? [];
        if (question?.choice_type === "single") {
          ques.responses = [choice?.id];
        } else {
          let choiceIdx = responses?.findIndex(
            (choiceId) => choiceId === choice?.id
          );
          if (choiceIdx !== -1) {
            if (responses?.length === 1)
              tmpQuestionResponses = questionResponses.filter(
                (quesRes) => quesRes?.quesId !== ques?.quesId
              );
            else responses?.splice(choiceIdx, 1);
          } else {
            if (choice?.unselect_rest) {
              ques.responses = [choice?.id];
              ques.is_none_selected = true;
            } else {
              if (ques?.is_none_selected) {
                ques.responses = [choice?.id];
                ques.is_none_selected = false;
              } else {
                responses?.push(choice?.id);
              }
            }
          }
          break;
        }
      }
    }

    if (tmpQuestionResponses) {
      questionResponses = [...tmpQuestionResponses];
    }

    if (!found) {
      questionResponses.push({
        quesId: question?.id,
        responses: [choice?.id],
        is_none_selected: choice?.unselect_rest,
      });
    }
  };

  const selectMe = (choice) => {
    trackingDataToSend(choice);

    if (question?.choice_type === "single") {
      setResultantArr([choice?.id]);
    }

    if (question?.choice_type === "multiple") {
      if (resultantArr?.includes(noneValue) && choice?.choice !== "None") {
        let res = [
          ...resultantArr?.filter((i) => i.id === noneValue),
          choice?.id,
        ];

        setResultantArr(res);

        return;
      }

      if (resultantArr?.includes(choice?.id)) {
        let arr = [...resultantArr?.filter((r) => r !== choice?.id)];
        setResultantArr(arr);
      } else {
        let arr = [];
        if (choice?.choice === "None") {
          arr = [choice?.id];
        } else {
          arr = [...resultantArr, choice?.id];
        }
        setResultantArr([...arr]);
      }
    }
  };

  return (
    <div
      className={styles.q_ans_div}
      style={{
        borderBottom: i === Quesdata?.length - 1 ? "none" : "1px solid #d9d9d9",
      }}
    >
      <div className={styles.q}>
        {i + 1}. {question?.question}
        {question?.choice_type === "multiple" ? (
          <p className={styles.helper__text}>{question?.helperText}</p>
        ) : null}
      </div>
      <div name="radio-buttons-group" className={styles.main__ans__btns}>
        {question?.choices_details.map((choice) => {
          return (
            <>
              {question?.choice_type === "single" ? (
                <label
                  name={"ques" + question?.id}
                  className={`${styles.ans__btns} ${
                    resultantArr?.includes(choice?.id) ? styles.selected : ""
                  }`}
                  onClick={(e) => selectMe(choice)}
                >
                  <input
                    value={choice?.choice}
                    id={choice?.id}
                    type="radio"
                    name={"ques" + question?.id}
                    checked={resultantArr?.includes(choice?.id)}
                  />
                  {choice?.choice}
                </label>
              ) : (
                <label
                  for={"ques" + question?.id}
                  className={`${styles.ans__btns} ${
                    resultantArr?.includes(choice?.id) ? styles.selected : ""
                  }`}
                  onClick={(e) => selectMe(choice)}
                >
                  <input
                    value={choice?.choice}
                    type="checkbox"
                    name={"ques" + question?.id}
                    id={choice?.id}
                    checked={resultantArr?.includes(choice?.id)}
                    className={`checkbox_${question?.id}`}
                  />
                  {choice?.choice}
                </label>
              )}
            </>
          );
        })}
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const memberId = context?.params?.id;

  return {
    props: {
      memberId,
    },
  };
}

export default Questions;
