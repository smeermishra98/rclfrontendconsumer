import React, { useEffect, useState } from "react";
import styles from "./questionCard.module.css";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";
import Image from "next/legacy/image";
import Gender from "./Gender";
import Age from "./Age";

import MaleSvg from "../../assets/svg/male.svg";
import FemaleSvg from "../../assets/svg/female.svg";
import OtherSvg from "../../assets/svg/others.svg";

const QuestionCard = ({
  displayQue,
  display,
  setIsPositive,
  handleNext,
  handleBack,
  handleSubmit,
  setDisable,
  submit,
  setSubmit,
  setRecommendateQuestions,
  recommendateQuestions,
}) => {
  const [buttonYes, setButtonYes] = useState(false);
  const [buttonNo, setButtonNo] = useState(false);
  const [noDisabled, setNoDisabled] = useState(false);

  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");

  const [yesDisabled, setYesDisabled] = useState(false);
  const handleYes = () => {
    setNoDisabled(true);
    setYesDisabled(true);
    setButtonYes(true);
    let arr = [...recommendateQuestions];
    arr[displayQue.id].answer = "Yes";
    arr[displayQue.id].a = true;


    setRecommendateQuestions([...arr]);
    gtag("event", "recommendation", {
      hitType: "event",
      eventCategory: "Recommendation",
      eventAction: `${displayQue.q}`,
      eventLabel: `${displayQue.answer}`,
    });
    setTimeout(() => {
      if (displayQue.id === 6 || display < 7) handleNext();

      if (displayQue.id === 6) {
        setIsPositive(true);
      }
      setNoDisabled(false);
      setYesDisabled(false);
      setButtonYes(false);
    }, 300);
  };

  const handleNo = () => {
    setYesDisabled(true);
    setNoDisabled(true);
    setButtonNo(true);
    let arr = [...recommendateQuestions];
    arr[displayQue.id].answer = "No";
    arr[displayQue.id].a = false;

    setRecommendateQuestions(arr);

    gtag("event", "recommendation", {
      eventAction: `${displayQue.q}`,
      eventLabel: `${displayQue.answer}`,
    });
    setTimeout(() => {
      if (displayQue.id === 6 || display < 7) handleNext();
      if (displayQue.id === 6) {
        setIsPositive(false);
      }
      setNoDisabled(false);
      setYesDisabled(false);
      setButtonNo(false);
    }, 300);
  };

  useEffect(() => {
    let timeOut;
    if (gender) {
      setRecommendateQuestions((prev) => {
        return prev.map((ques) => {
          if (ques.id === displayQue.id) {
            ques["answer"] = gender;
            ques["a"] = false;
            return ques;
          }
          return ques;
        });
      });
      timeOut = setTimeout(() => {
        handleNext();
      }, 300);
    }
    return () => {
      clearTimeout(timeOut);
    };
  }, [gender]);

  useEffect(() => {
    let timeOut;
    if(age) {
      if(age === "18 - 30") {
        setIsPositive(false);
      } else {
        setIsPositive(true);
      }
      setRecommendateQuestions((prev) => {
        return prev.map((ques) => {
          if(ques.id === displayQue.id) {
            ques["answer"] = age;
            if(age === "18 - 30") {
              ques["a"] = false;
            } else {
              ques["a"] = true;
            }
            return ques;
          }
          return ques;
        })
      })
      timeOut = setTimeout(() => {
        handleNext();
      }, 300);
    }
    return () => {
      clearTimeout(timeOut);
    };
  }, [age]);

  // console.log('recommendateQuestions', recommendateQuestions)
  // console.log('displayQue', displayQue)

  return (
    <>
      <div className={styles.mainDiv}>
        <div className={styles.QuestionCardContainerCount}>
          <BiChevronLeft
            style={{ color: "white", fontSize: 25, cursor: "pointer" }}
            onClick={() => {
              gtag("event", "recommendation", {
                eventAction: `backward`,
                eventLabel: `${displayQue?.q}`,
              });
              handleBack();
            }}
          />
          <div>
            <progress
              id="file"
              value={(displayQue?.id + 1) * 100}
              max="600"
            ></progress>
          </div>
          <p>{displayQue?.id + 1} of 7</p>
        </div>

        <div className={styles.QuestionCardContainer}>
          <div className={styles.QuestionCardContainerImage}>
            {displayQue?.image && (
              <Image
                src={displayQue?.image}
                layout="fill"
                alt=""
                objectFit="cover"
                objectPosition="center"
              />
            )}
          </div>
          {displayQue?.id === 0 && (
            <div className={styles.question__gender}>
              <h3> {displayQue?.q}</h3>
              <div className={styles["question__gender--container"]}>
                <Gender
                  icon={
                    <MaleSvg
                      style={{
                        height: "100%",
                        width: "100%",
                        filter: gender === "Male" ? "brightness(0)" : "",
                      }}
                    />
                  }
                  text="Male"
                  setGender={setGender}
                  selected={gender}
                />
                <Gender
                  icon={
                    <FemaleSvg
                      style={{
                        height: "100%",
                        width: "100%",
                        filter: gender === "Female" ? "brightness(0)" : "",
                      }}
                    />
                  }
                  text="Female"
                  setGender={setGender}
                  selected={gender}
                />
                <Gender
                  icon={
                    <OtherSvg
                      style={{
                        height: "100%",
                        width: "100%",
                        filter: gender === "Others" ? "brightness(0)" : "",
                      }}
                    />
                  }
                  text="Others"
                  setGender={setGender}
                  selected={gender}
                />
              </div>
            </div>
          )}
          {displayQue.id === 1 && (
            <div className={styles.question__age}>
              <h3> {displayQue?.q}</h3>
              <div className={styles["question__age--container"]}>
                <Age text="18 - 30" age={age} setAge={setAge} />
                <Age text="31 - 45" age={age} setAge={setAge} />
                <Age text="46 - 60" age={age} setAge={setAge} />
                <Age text="60+" age={age} setAge={setAge} />
              </div>
            </div>
          )}
          {displayQue?.id > 1 && (
            <div className={styles.QuestionCardContainerQuestion}>
              <h3> {displayQue?.q}</h3>
              <div>
                <button
                  onClick={handleNo}
                  disabled={noDisabled}
                  style={
                    buttonNo || displayQue?.answer === "No"
                      ? {
                          backgroundColor: "#E00646",
                          color: "#fff",
                          border: "none",
                        }
                      : null
                  }
                >
                  <p
                    style={
                      buttonNo || displayQue?.answer === "No"
                        ? { color: "#fff" }
                        : null
                    }
                  >
                    No
                  </p>{" "}
                  <BiChevronRight
                    style={
                      buttonNo || displayQue?.answer === "No"
                        ? { color: "#fff", fontSize: 25 }
                        : { color: "#707070", fontSize: 25 }
                    }
                  />
                </button>
                <button
                  onClick={handleYes}
                  disabled={yesDisabled}
                  style={
                    buttonYes || displayQue?.answer === "Yes"
                      ? {
                          backgroundColor: "#E00646",
                          color: "#fff",
                          border: "none",
                        }
                      : null
                  }
                >
                  <p
                    style={
                      buttonYes || displayQue?.answer === "Yes"
                        ? { color: "#fff" }
                        : null
                    }
                  >
                    {" "}
                    Yes
                  </p>{" "}
                  <BiChevronRight
                    style={
                      buttonYes || displayQue?.answer === "Yes"
                        ? { color: "#fff", fontSize: 25 }
                        : { color: "#707070", fontSize: 25 }
                    }
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.QuestionCardArrowContainer}>
          <div
            style={{
              justifyContent: "flex-start",
              width: "50%",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            {displayQue?.id !== 0 && (
              <Image
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7f0c5573-f23b-4c59-852c-4e36aca47657.png"
                alt=""
                height={20}
                width={20}
                onClick={() => {
                  gtag("event", "recommendation", {
                    eventAction: `backward`,
                    eventLabel: `${displayQue.q}`,
                  });
                  handleBack();
                }}
              />
            )}
          </div>

          {displayQue?.id === 6 && displayQue.a !== null ? (
            <button
              className={styles.QuestionCardArrowButton}
              onClick={() => {
                setSubmit(true), handleSubmit();
              }}
              disabled={submit}
            >
              Submit
            </button>
          ) : (
            <div
              style={{
                justifyContent: "flex-end",
                width: "50%",
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
            >
              {displayQue?.a === null ? (
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/7c049e80-f386-4c06-9da9-51881445fb67.png"
                  alt=""
                  height={20}
                  width={20}
                  onClick={() => setDisable(true)}
                />
              ) : (
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/13c2cd65-2939-4bdc-9787-6748cc639b7e.png"
                  alt=""
                  height={20}
                  width={20}
                  onClick={() => {
                    gtag("event", "recommendation", {
                      eventAction: `forward`,
                      eventLabel: `${displayQue.q}`,
                    });
                    handleNext();
                  }}
                />
              )}
            </div>
          )}
        </div>
        {/* <div className={styles.backgroundBottom}></div> */}
      </div>
    </>
  );
};

export default QuestionCard;
