import React, { useState, useEffect } from "react";
import {
  firstTrueSecondQuestionTrue,
  firstTrueSecondQuestionFalse,
  firstFalseSecondQuestionTrue,
  firstFalseSecondQuestionFalse,
} from "./allQuestion";
import styles from "./survey_form.module.css";
import RateExperience from "./ExperienceRate";
import { useDispatch } from "react-redux";
import { generateLead } from "../../src/slice/HomePageSlice";

const FormInput = ({ labelText, id, placeHolder, type, value, onChange }) => {
  return (
    <div className={styles.survey_form_input}>
      <label className={styles.survey_form_label} htmlFor={id}>
        {labelText}
      </label>
      <input
        name={id}
        id={id}
        placeHolder={placeHolder}
        type={type}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
};

const OptionsForm = ({ labelText, options, name, onChange, checked, type }) => {
  const [text, setText] = useState("");
  const handleChange = (e) => {
    let val = "";
    val = e.target.value;
    onChange(val, name, labelText);
  };

  const disableInput = () => {
    if (name.split("|")[0] === "Any other, please specify" || type === "text")
      return false;
    else return true;
  };

  const handleChangeText = (e) => {
    setText(e.target.value);
    if (checked.split("|")[0] === "Any other, please specify") {
      onChange(
        "Any other, please specify" + "|" + e.target.value,
        name,
        labelText
      );
    } else onChange(e.target.value, name, labelText);
  };

  return (
    <div className={styles.survey_form_optionsForm}>
      <label className={styles.survey_form_label}>{labelText}</label>
      <div
        className={styles.survey_form_options_container}
        style={
          options?.length > 3 || type === "radioText"
            ? { flexDirection: "column" }
            : { flexDirection: "row" }
        }
      >
        {type === "radio" || type === "radioText"
          ? options?.map((option, index) => {
              const isOptionChecked = option.value === checked.split("|")[0];

              return (
                <>
                  <div
                    key={index}
                    className={styles.survey_form_option}
                    style={isOptionChecked ? { background: "#134674" } : {}}
                  >
                    <input
                      id={name + option.value}
                      key={index}
                      type="radio"
                      name={name}
                      value={option.value}
                      onChange={handleChange}
                      checked={isOptionChecked}
                      style={
                        isOptionChecked ? { border: "1.5px solid #fff" } : {}
                      }
                    />
                    <label htmlFor={name + option.value}>{option.label}</label>
                  </div>
                </>
              );
            })
          : null}

        {type === "radioText" || type === "text" ? (
          <div className={styles.textInputContainer}>
            <input
              type="text"
              value={text}
              onChange={handleChangeText}
              placeholder={
                type === "text" ? "Write brand name" : "Please specify here"
              }
              disabled={disableInput()}
              required={!disableInput()}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

const SurveyForm = ({ setSuccessMessage, checkUser }) => {
  const [allQuestion, setAllQuestion] = useState([]);
  const [sanitized, setSanitizedNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [nameError, setNameError] = useState("");
  const [initialFormData, setInitialFormData] = useState({
    name: "",
    phone: "",
    shortSurvey: "",
    heardAboutRedcliffe: "",
    usedLabService: "",
    availedService: "",
  });

  const dispatch = useDispatch();

  useEffect(() => {
    if (initialFormData?.usedLabService === "Yes") {
      setAllQuestion(firstTrueSecondQuestionTrue);
    }

    if (initialFormData?.usedLabService === "No") {
      setAllQuestion(firstTrueSecondQuestionFalse);
    }
    if (initialFormData?.availedService === "Yes")
      setAllQuestion(firstFalseSecondQuestionTrue);
    if (initialFormData?.availedService === "No")
      setAllQuestion(firstFalseSecondQuestionFalse);
  }, [initialFormData, allQuestion]);

  useEffect(() => {
    if (phoneError === "" && initialFormData.phone !== "") {
      let phone = "";
      if (
        sanitized.startsWith("+91") ||
        sanitized.startsWith("0") ||
        sanitized.startsWith("00") ||
        sanitized.startsWith("91")
      ) {
        phone = sanitized.substring(sanitized.length - 10);
      } else {
        phone = sanitized;
      }
      const data = {
        body: {
          name: initialFormData?.name,
          phone_no: phone || initialFormData?.phone,
          source: "cinepolis_f",
          url: window.location.href,
        },
      };
      dispatch(generateLead(data));
    }
  }, [phoneError, initialFormData.phone]);

  const formInputOnChange = (value, name) => {
    setInitialFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "heardAboutRedcliffe" || name === "shortSurvey") {
      setAllQuestion([]);
      setInitialFormData((prev) => ({
        ...prev,
        usedLabService: "",
        availedService: "",
      }));
    }
  };

  const mobileNumberSanitizer = (e) => {
    let val = e.target.value;
    if (/\s/g.test(val)) {
      val = val.replace(/[\s.]+/g, "");
    }
    let numberVerificationMessage =
      /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/;
    if (val.match(numberVerificationMessage)) {
      return val;
    }

    return "";
  };

  const formOnChange = (e) => {
    const { value, name } = e.target;
    const sanitizedNumber = mobileNumberSanitizer(e);
    setSanitizedNumber(sanitizedNumber);
    setInitialFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "phone") {
      setPhoneError("");
      if (sanitizedNumber !== "") {
        setPhoneError("");
      } else if (sanitizedNumber === "" && e.target.value !== "") {
        setPhoneError("Enter a valid number");
      } else {
        setPhoneError("");
      }
    }
    if (name === "name") {
      setNameError("");

      const regex = /^[a-zA-Z\s]+$/g;
      if (e.target.value == "") {
        setNameError("");
      } else if (!e.target.value.match(regex)) {
        setNameError("Enter a valid name");
      } else {
        setNameError("");
      }
    }
  };

  const handleOptionSelect = (val, name, question) => {
    const dataFiltered = [...allQuestion];
    const changeData = dataFiltered.map((item) => {
      if (item?.question === question) {
        item.answer = val;
      }
      return item;
    });
    setAllQuestion(changeData);
  };

  const checkDisabled = () => {
    const findUnAnswered = allQuestion.find(
      ({ answer }) => answer === "" || answer === "Any other, please specify"
    );

    if (
      initialFormData.shortSurvey === "No" &&
      (initialFormData?.name.trim() !== "") & (initialFormData?.phone !== "") &&
      phoneError === ""
    )
      return false;

    if (
      findUnAnswered ||
      initialFormData?.name.trim() === "" ||
      initialFormData?.phone === "" ||
      initialFormData?.heardAboutRedcliffe === "" ||
      (initialFormData?.usedLabService === "" &&
        initialFormData?.availedService === "")
    ) {
      return true;
    } else return false;
  };

  const handleSubmit = async () => {
    let phone = "";
    if (
      sanitized.startsWith("+91") ||
      sanitized.startsWith("0") ||
      sanitized.startsWith("00") ||
      sanitized.startsWith("91")
    ) {
      phone = sanitized.substring(sanitized.length - 10);
    } else {
      phone = sanitized;
    }

    const dataToSend = allQuestion.map((item) => {
      const data = {
        question: item.question,
        answer:
          item.answer.split("|").length > 1
            ? item.answer.split("|")[1]
            : item.answer.split("|")[0],
      };
      return data;
    });

    dataToSend.push({
      question: "Would you love to continue with a short survey?",
      answer: initialFormData?.shortSurvey,
    });

    if (initialFormData?.heardAboutRedcliffe !== "") {
      dataToSend.push({
        question: "Have you ever heard about Redcliffe Labs?",
        answer: initialFormData?.heardAboutRedcliffe,
      });
    }
    if (initialFormData?.availedService !== "") {
      dataToSend.push({
        question:
          "Did you avail any diagnostics service in the last 6 months for you and your Family?",
        answer: initialFormData?.availedService,
      });
    }
    if (initialFormData?.usedLabService !== "") {
      dataToSend.push({
        question: "Have you used Redcliffe Labs service?",
        answer: initialFormData?.usedLabService,
      });
    }

    const data = {
      type: "cinepolis",
      name: initialFormData?.name,
      mobile: phone || initialFormData?.phone,
      answers: dataToSend,
    };

    const leadData = {
      body: {
        name: initialFormData?.name,
        phone_no: phone || initialFormData?.phone,

        source: "cinepolis_t",
        url: window.location.href,
      },
    };

    dispatch(generateLead(leadData));

    const header = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
    await fetch(`${process.env.API_URL}/api/v1/service/survey-answer/`, header)
      .then((res) => res.json())
      .then((res) => {
        setSuccessMessage({
          success: true,
          selectedNo: initialFormData.shortSurvey === "No" ? true : false,
        });
      });
  };

  return (
    <div className={styles.survey_form}>
      {/* name and mobile inputs */}
      <div className={styles.survey_form_inputs}>
        <FormInput
          labelText={"Name"}
          id="name"
          placeHolder={"Enter Name"}
          type={"text"}
          value={initialFormData.name}
          onChange={formOnChange}
        />
        {nameError && <span className={styles.formError}>{nameError}</span>}

        <FormInput
          labelText={"Mobile Number"}
          id="phone"
          placeHolder={"Enter Mobile Number"}
          type={"number"}
          value={initialFormData.phone}
          onChange={formOnChange}
        />
        {phoneError && <span className={styles.formError}>{phoneError}</span>}
      </div>

      {/* additional questions */}

      {initialFormData.phone !== "" && phoneError === "" ? (
        <div className={styles.survey_form_questions}>
          <OptionsForm
            labelText={"Would you love to continue with a short survey?"}
            name="shortSurvey"
            options={[
              {
                label: "Yes",
                value: "Yes",
              },
              {
                label: "No",
                value: "No",
              },
            ]}
            onChange={formInputOnChange}
            checked={initialFormData.shortSurvey}
            type={"radio"}
          />
        </div>
      ) : null}

      {initialFormData.shortSurvey === "Yes" ? (
        <div className={styles.survey_form_questions}>
          <OptionsForm
            labelText={"Have you ever heard about Redcliffe Labs?"}
            name="heardAboutRedcliffe"
            options={[
              {
                label: "Yes",
                value: "Yes",
              },
              {
                label: "No",
                value: "No",
              },
            ]}
            onChange={formInputOnChange}
            checked={initialFormData.heardAboutRedcliffe}
            type={"radio"}
          />
        </div>
      ) : null}

      {initialFormData?.heardAboutRedcliffe === "Yes" &&
        initialFormData.shortSurvey === "Yes" && (
          <div className={styles.survey_form_questions}>
            <OptionsForm
              labelText={"Have you used Redcliffe Labs service?"}
              name="usedLabService"
              options={[
                {
                  label: "Yes",
                  value: "Yes",
                },
                {
                  label: "No",
                  value: "No",
                },
              ]}
              onChange={formInputOnChange}
              checked={initialFormData.usedLabService}
              type={"radio"}
            />
          </div>
        )}
      {initialFormData?.heardAboutRedcliffe === "No" &&
        initialFormData.shortSurvey === "Yes" && (
          <div className={styles.survey_form_questions}>
            <OptionsForm
              labelText={
                "Did you avail any diagnostics service in the last 6 Months for you and your family?"
              }
              name="availedService"
              options={[
                {
                  label: "Yes",
                  value: "Yes",
                },
                {
                  label: "No",
                  value: "No",
                },
              ]}
              onChange={formInputOnChange}
              checked={initialFormData.availedService}
              type={"radio"}
            />
          </div>
        )}

      {allQuestion.length > 0 &&
        allQuestion.map((item, index) => {
          return (
            <div className={styles.survey_form_questions} key={index}>
              {item?.type === "vote" ? (
                <RateExperience
                  question={item?.question}
                  onChange={(val, name, question) =>
                    handleOptionSelect(val, name, question)
                  }
                />
              ) : (
                <OptionsForm
                  labelText={item?.question}
                  name={item?.answer}
                  options={item?.options}
                  onChange={(val, name, question) =>
                    handleOptionSelect(val, name, question)
                  }
                  checked={item?.answer}
                  type={item?.type}
                />
              )}
            </div>
          );
        })}

      <button
        type="button"
        className={
          checkDisabled()
            ? styles.survey_form_btn_disabled
            : styles.survey_form_btn
        }
        disabled={checkDisabled()}
        onClick={() => handleSubmit()}
      >
        Submit
      </button>
    </div>
  );
};

export default SurveyForm;