import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import moment from "moment";
import Typewriter from "../Typewriter";
import chat from "./chat.module.css";
import Image from "next/image";
import useLogin from "../../shared/utils/useLogin";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";

// for modal
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { useDeviceType } from "../../customHooks";
import EmptyScreen from "../CartV5/EmptyScreen/EmptyScreen";

const Chat = () => {
  const data = useSelector((state) => state.loginPageSlice);
  const [inputValue, setInputValue] = useState("");
  const [answer, setAnswer] = useState("");
  const [response, setResponse] = useState([]);
  const [responseTotal, setResponseTotal] = useState([]);
  // const [userDetails, setUserDetails] = useState();
  const [UHID, setUHID] = useState();
  const [intent, setIntent] = useState("");
  const [intentOfResponse, setIntentOfResponse] = useState("custom_query");
  const [loading, setLoading] = useState(false);
  const [userText, setUserText] = useState(false);
  const [showTypeAMessage, setShowTypeAMessage] = useState(true);
  const [focus, setFocus] = useState(false);
  const API_KEY = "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";

  const [open, setOpen] = useState(false);
  const [submitConfimModal, setSubmitConfimModal] = useState(false);
  const [checked, setChecked] = useState(false);
  const [questionId, setQuestionId] = useState(null);
  const [disableInput, setDisableInput] = useState(false);

  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const showLogin = useLogin();

  const handleClose = () => setOpen(false);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleAnswerChange = (event) => {
    setAnswer(event.target.value);
  };

  const scrollBy = () => {
    let lastElement = document.getElementById("last__div");
    lastElement?.scrollIntoView();
  };

  useEffect(() => {
    scrollBy();
  }, [responseTotal]);

  useEffect(() => {
    // setUserDetails(JSON.parse(localStorage.getItem("user")));
    setUHID(JSON.parse(localStorage.getItem("uhid")));
  }, []);

  // -------------- handleRefresh func for storing chat data when user refresh ----------------------

  // useEffect(() => {
  //   if (data?.userDetails?.user?.token !== undefined) {
  //     handleRefresh();
  //   }
  // }, [data?.userDetails?.user]);

  // const handleRefresh = async () => {
  //   console.log("handle refresh ran");
  //   setLoading(true);
  //   setTimeout(async () => {
  //     await axios
  //       .get(
  //         `${process.env.API_URL}/api/snowflake/package_recommendations_gpt3/list/`,
  //         {
  //           headers: {
  //             Authorization: `Token ${data?.userDetails?.user?.token}`,
  //           },
  //         }
  //       )
  //       .then((res) => {
  //         console.log(res?.data, "data");
  //         setResponseTotal(res.data);
  //         // if (res.data === null) {
  //         //   handleSubmit();
  //         // }
  //         setUserText(true);
  //         setLoading(false);
  //       });
  //   }, 200);
  // };

  useEffect(() => {
    if (userText) {
      const updatedText =
        responseTotal &&
        responseTotal?.length > 0 &&
        responseTotal?.map((ans) => {
          if (ans?.type === "user") {
            return {
              type: "user",
              data: {
                text:
                  ans?.data?.text !== null && ans?.data?.text !== ""
                    ? ans?.data?.text
                    : "greeting",
              },
            };
          }
          return ans;
        });
      setResponseTotal(updatedText);
    }
  }, [userText]);

  useEffect(() => {
    if (responseTotal !== null && responseTotal?.length !== 0) {
      setResponseTotal([...responseTotal, ...response]);
    } else {
      setResponseTotal([...response]);
    }
  }, [response]);

  //----------------- main send btn handle----------------
  const handleSubmit = async (event, customData) => {
    const customValue = customData?.inputValue ?? inputValue;
    const intent = customData?.intentOfResponse ?? intentOfResponse;

    if (customValue) event?.preventDefault();

    setLoading(true);
    scrollBy();

    //check if cookie exists
    let cookieArray = document.cookie.split(";");
    let permissionCookie;
    for (let i = 0; i < cookieArray.length; i++) {
      const element = cookieArray[i];
      if (element.trim()?.includes("permission=accepted")) {
        permissionCookie = element;
      }
    }

    if (permissionCookie) {
      setOpen(false);
      setSubmitConfimModal(true);
      customValue
        ? setResponse([
            {
              type: "user",
              data: { text: customValue },
            },
          ])
        : "";
    } else {
      setOpen(true);
      setLoading(false);
      return;
    }

    try {
      await axios
        .get(
          `${
            process.env.API_URL
          }/api/snowflake/package_recommendations_gpt3/?text=${customValue}${
            intent !== "" ? `&intent=${intent}` : ""
          }${
            intent === "ask_questions" ? `&question_answer=${inputValue}` : ""
          }${intent === "ask_questions" ? `&question_id=${questionId}` : ""}`,
          {
            headers: {
              Authorization: `Token ${data?.userDetails?.user?.token}`,
            },
          }
        )
        .then((res) => {
          setIntentOfResponse(res.data.intent);
          if (
            res.data?.question_data?.question_type === "text" ||
            res.data?.question_data?.question_type === "date"
          ) {
            setShowTypeAMessage(false);
          } else {
            setShowTypeAMessage(true);
          }
          setResponse([{ type: "chatbot", data: res.data }]);
          setQuestionId(res?.data?.question_id);
          setLoading(false);
          scrollBy();
        })
        .catch((error) => {
          setResponse([
            {
              type: "chatbot",
              data: { text: "Something is going wrong Please Search Again" },
            },
          ]);
          setLoading(false);
          setShowTypeAMessage(true);
          console.error("Failed to read data");
          scrollBy();
        });
      setInputValue("");
    } catch (error) {
      console.error(error);
    }
  };

  // for coming prompt btns call
  const btnCallSubmit = async (x) => {
    if (x.intent !== undefined) setIntent(x.intent);
    if (x.uhid !== undefined) {
      setUHID(x.uhid);
      localStorage.setItem("uhid", x.uhid);
    }
    setResponse([
      {
        type: "user",
        data: { text: x.text },
      },
    ]);
    setLoading(true);
    // const body = {
    //   message: {
    //     intent: x.intent,
    //     text: x.text,
    //   },
    //   uhid: x.uhid
    // };
    try {
      await axios
        .get(
          `${
            process.env.API_URL
          }/api/snowflake/package_recommendations_gpt3/?intent=${x.intent}${
            x.intent === "ask_questions" ? `&question_answer=${x.text}` : ""
          }${x.intent === "ask_questions" ? `&question_id=${questionId}` : ""}`,
          {
            // params: body,

            headers: {
              Authorization: `Token ${data?.userDetails?.user?.token}`,
            },
          }
        )
        .then((res) => {
          setIntentOfResponse(res.data.intent);
          if (
            res.data?.question_data?.question_type === "text" ||
            res.data?.question_data?.question_type === "date"
          ) {
            setShowTypeAMessage(false);
          } else {
            setShowTypeAMessage(true);
          }
          setResponse([{ type: "chatbot", data: res.data }]);
          setQuestionId(res?.data?.question_id);
          setLoading(false);
        })
        .catch((error) => {
          setResponse([
            {
              type: "chatbot",
              data: { text: "Something is going wrong Please Search Again" },
            },
          ]);
          setLoading(false);
          setShowTypeAMessage(true);
          console.error("Failed to read data");
        });
    } catch (error) {
      console.error(error);
    }
  };

  // according to prev flow
  const answerSubmit = async (x, option) => {
    setResponse([
      {
        type: "user",
        data: {
          text: `Answer given by you is "${answer !== "" ? answer : option}"`,
        },
      },
    ]);
    setLoading(true);
    try {
      await axios
        .get(
          `${
            process.env.API_URL
          }/api/snowflake/package_recommendations_gpt3/?question_id=${
            x.id
          }&question_answer=${
            answer !== "" ? answer : option
          }&uhid=${UHID}&intent=consultation_question`,
          {
            headers: {
              Authorization: `Token ${data?.userDetails?.user?.token}`,
            },
          }
        )
        .then((res) => {
          setAnswer("");
          setIntentOfResponse(res.data.intent);
          if (
            res.data?.question_data?.question_type === "text" ||
            res.data?.question_data?.question_type === "date"
          ) {
            setShowTypeAMessage(false);
          } else {
            setShowTypeAMessage(true);
          }
          setResponse([{ type: "chatbot", data: res.data }]);
          setLoading(false);
        })
        .catch((error) => {
          setResponse([
            {
              type: "chatbot",
              data: { text: "Please answer again. Unable to submit it." },
            },
          ]);
          setLoading(false);
          setShowTypeAMessage(true);
          console.error("Failed to read data");
        });
    } catch (error) {
      console.error(error);
    }
  };

  const handleFocus = () => {
    setFocus(true);
  };

  const handleBlur = () => {
    setFocus(false);
  };

  let userIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5524d0d5-79e9-4eb7-bba6-98b783d2137a.png";
  let gptIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ab8785a7-ab0b-4242-8253-890a4342db86.png";

  const preDefinedPrompts = [
    {
      id: 1,
      data: "I’ve had a mild headache since a few hours, what should I do ?",
    },
    {
      id: 2,
      data: "How to Book A Test at RedCliffe ?",
    },
    {
      id: 3,
      data: "My stress levels have increased since the last few days.",
    },
    {
      id: 4,
      data: "How can I download the reports from the website?",
    },
    {
      id: 5,
      data: "What is the ideal range for an HBA1C Test ?",
    },
    {
      id: 6,
      data: "How can I reduce pain in my Thyroid ?",
    },
  ];

  // handle promt after clicking on any prompt it will set or prefilled on input
  const fillInputBox = (data) => {
    setInputValue(data);
    setIntentOfResponse("custom_query");
    handleSubmit(null, {
      inputValue: data,
      intentOfResponse: "custom_query",
    });
  };

  // handle submit btn for the modal
  const handleSubmitConfimModal = (e) => {
    e.preventDefault();
    setSubmitConfimModal(true);
    setOpen(false);

    setTimeout(() => {
      handleSubmit();
    }, 100);
    const expires = new Date(Date.now() + 1200 * 1000).toUTCString();
    document.cookie = "permission=accepted; expires=" + expires + "";
  };

  useEffect(() => {
    if (!open) {
      setChecked(false);
    }
  }, [open]);

  return (
    <>
      {showLogin ? (
        <EmptyScreen
          head="Please login to Start RedGPT."
          btnText="Log In"
          onClick={() => dispatch(setloginSliderstate(true))}
        />
      ) : (
        <div className={chat.wrapper}>
          <div id={chat.main__container}>
            <div
              className={chat.container__head}
              style={
                !submitConfimModal ? { display: "block" } : { display: "none" }
              }
            >
              <h6>Get answers in seconds</h6>
              <p>
                I'm RedGpt and I can help you analyze any problems/symptoms
                you're facing! <br />
                What type of concern do you have?
              </p>
            </div>

            {!submitConfimModal ? (
              <>
                <div className={chat.chat__container__new}>
                  {deviceType === "desktop" ? (
                    <>
                      {preDefinedPrompts?.map((item, i) => {
                        return (
                          <div
                            className={chat.chat__preFilled__data}
                            onClick={() => fillInputBox(item?.data)}
                          >
                            <p className={chat.chat__preFilled__data__p}>
                              {item?.data}
                            </p>
                          </div>
                        );
                      })}
                    </>
                  ) : (
                    <>
                      {preDefinedPrompts?.slice(0, 4)?.map((item, i) => {
                        return (
                          <div
                            className={chat.chat__preFilled__data}
                            onClick={() => fillInputBox(item?.data)}
                          >
                            <p className={chat.chat__preFilled__data__p}>
                              {item?.data}
                            </p>
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                {responseTotal && (
                  <div className={chat.chat__container}>
                    {[...responseTotal]?.map((message, index) => (
                      <>
                        <div
                          key={index}
                          className={
                            message.type === "user"
                              ? chat.user__message
                              : chat.chatbot__message
                          }
                          id={
                            message === responseTotal[responseTotal.length - 1]
                              ? "last__element"
                              : ""
                          }
                        >
                          {message.type === "user" ? (
                            <div className={chat.user__message__name}>
                              <Image
                                src={userIcon}
                                layout="fill"
                                alt="user-icon"
                              />
                            </div>
                          ) : (
                            <div className={chat.user__message__name}>
                              <Image
                                src={gptIcon}
                                layout="fill"
                                alt="gpt-res-icon"
                              />
                            </div>
                          )}

                          <div className={chat.response__wrapper}>
                            <div className={chat.msgs__container}>
                              {message.type === "user" ? (
                                <p>
                                  {message?.data?.text
                                    .split("\n")
                                    ?.map((e, ind) => (
                                      <p key={ind}>{e} </p>
                                    ))}
                                </p>
                              ) : (
                                <Typewriter
                                  data={message?.data}
                                  setDisableInput={setDisableInput}
                                  btnCallSubmit={btnCallSubmit}
                                />
                              )}
                            </div>
                          </div>
                          {/* ----------for showing links--------------- */}
                          {message?.data?.links?.map((x, ind) => (
                            <a
                              className={chat.addLink}
                              key={ind}
                              onClick={() => {
                                window.open(x, "_blank");
                              }}
                            >
                              {x}
                            </a>
                          ))}

                          {/*--------------------setting data for another field question_type = "text","radio","date"----------------- */}
                          {/*-------------from here it is a prev flow-----------*/}
                          {message?.data?.question_data?.question_type ===
                          "text" ? (
                            <>
                              {message?.data?.question_data?.name}
                              {index < 2 ? (
                                <div>
                                  <textarea
                                    className={chat.input}
                                    style={{
                                      width: "98%",
                                      border: "1px solid",
                                    }}
                                    type="text"
                                    placeholder="Type answer..."
                                    value={answer}
                                    onChange={handleAnswerChange}
                                  ></textarea>
                                  <button
                                    className={chat.add__button}
                                    disabled={answer === ""}
                                    onClick={() =>
                                      answerSubmit(
                                        message.data?.question_data,
                                        ""
                                      )
                                    }
                                  >
                                    Submit
                                  </button>
                                </div>
                              ) : (
                                ""
                              )}
                            </>
                          ) : message?.data?.question_data?.question_type ===
                              "radio" && index < 2 ? (
                            <>
                              {message?.data?.question_data?.name}
                              {index < 2 ? (
                                <>
                                  {message?.data?.question_data?.options
                                    ?.split(",")
                                    ?.map((x, ind) => (
                                      <button
                                        className={chat.add__button}
                                        key={ind}
                                        onClick={() => {
                                          answerSubmit(
                                            message?.data?.question_data,
                                            x
                                          );
                                        }}
                                      >
                                        {x}
                                      </button>
                                    ))}
                                </>
                              ) : (
                                ""
                              )}
                            </>
                          ) : message?.data?.question_data?.question_type ===
                            "date" ? (
                            <>
                              {message?.data?.question_data?.name}
                              {index < 2 ? (
                                <div>
                                  <input
                                    name="dob"
                                    type="date"
                                    style={{ marginLeft: "40px" }}
                                    value={answer}
                                    max={`${moment(
                                      new Date(
                                        new Date().setFullYear(
                                          new Date().getFullYear() - 0
                                        )
                                      )
                                    ).format("YYYY-MM-DD")}`}
                                    onChange={(e) => {
                                      setAnswer(e.target.value);
                                    }}
                                  />
                                  <button
                                    className={chat.add__button}
                                    disabled={answer === ""}
                                    onClick={() =>
                                      answerSubmit(
                                        message?.data?.question_data,
                                        ""
                                      )
                                    }
                                  >
                                    Submit
                                  </button>
                                </div>
                              ) : (
                                ""
                              )}
                            </>
                          ) : (
                            ""
                          )}
                          {/*-------------till here is a prev flow-----------*/}
                        </div>
                      </>
                    ))}

                    {loading && (
                      <div className={chat.chatbot__message}>
                        <div className={chat.user__message__name}>
                          <Image
                            src={gptIcon}
                            layout="fill"
                            alt="gpt-res-icon"
                          />
                        </div>

                        <div class={chat.typing}>
                          <div class={chat.dot}></div>
                          <div class={chat.dot}></div>
                          <div class={chat.dot}></div>
                        </div>
                      </div>
                    )}

                    <div id="last__div"></div>
                  </div>
                )}
              </>
            )}
          </div>
          {showTypeAMessage && (
            <div className={chat.form__container}>
              <form onSubmit={handleSubmit}>
                <input
                  className={chat.input}
                  onBlur={handleBlur}
                  onFocus={handleFocus}
                  type="text"
                  placeholder="Type your query..."
                  value={inputValue}
                  onChange={handleInputChange}
                  disabled={loading || disableInput ? true : false}
                  style={{
                    cursor: loading || disableInput ? "not-allowed" : "auto",
                  }}
                />
                <button
                  className={chat.sendIcon}
                  type="submit"
                  disabled={
                    (inputValue?.length > 0 && inputValue ? false : true) ||
                    (loading ? true : false)
                  }
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      <Modal open={open} onClose={handleClose}>
        <Box className={chat.box__style}>
          <div className={chat.modal__para__main__div}>
            <input
              className={chat.checkbox}
              type="checkbox"
              onChange={() => setChecked(!checked)}
            />
            <p className={chat.modal__para}>
              Information provided for general purposes only. No warranties for
              completeness, reliability, or accuracy.
            </p>
          </div>
          <button
            className={chat.modal__submit__btn}
            onClick={(e) => handleSubmitConfimModal(e)}
            style={
              !checked
                ? { cursor: "not-allowed", opacity: "0.6" }
                : { cursor: "pointer", opacity: "1" }
            }
            disabled={!checked ? true : false}
          >
            Submit
          </button>
        </Box>
      </Modal>
    </>
  );
};

export default Chat;
