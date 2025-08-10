import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navigator from "../../components/global/Navigator";
import AlertModel from "../../components/model/AlertModel";
import style from "./health_risk.module.css";

import {
    selectloginSlider,
    selectOnCloseDisableLoginSlider, selectVerifySlider, setloginSliderstate
} from "../../src/slice/LoginPageSlice";

import Header from "../../components/Header";
import { physicalDetails } from "../../src/slice/healthAssesmentSlice";
function Index() {
  const [windowWidth, setWidth] = useState(480);
  const [showLogin, setShowLogin] = useState(false);
  const dispatch = useDispatch();
  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const errorApi = useSelector((state) => state.physicalDetails?.data);
  const onCloseLoginSliderDeactive = useSelector(
    selectOnCloseDisableLoginSlider
  );


  const [apiBody, setApiBody] = useState({
    name: "",
    age: "",
    gender: "",
    hight: "",
    hight_in: "cm",
    weight: "",
    weight_in: "kg",
  });
  const [error, setError] = useState({});

  useEffect(() => {
    if (window && window?.screen) {
      setWidth(window.screen.width);
    }
  }, []);

  const router = useRouter();
  const handelForm = (e) => {
    e.preventDefault();

    const userDetails = localStorage.getItem("user");


    const Token = userDetails && JSON.parse(userDetails).token;
    if (Token) {
      if (
        (apiBody?.name !== "" &&
          apiBody?.age !== "" &&
          apiBody?.gender !== "" &&
          apiBody?.hight !== "" &&
          apiBody?.weight !== "") ||
        error?.nameError == ""
      ) {
        try {
          const data = {
            Token,
            apiBody,
          };
          dispatch(physicalDetails(data));
        } catch (error) {


          setError({
            apiError: error.response.data.errors,
          });
        }
        setTimeout(() => {
          router.push("/health-risk/questions");
        }, 1000);
      } else {

        alert("fill form");
      }
    } else {
      // setShowLogin(true);
      dispatch(setloginSliderstate(true));
    }
  };

  const handelName = (e) => {
    let name = e.target.value;
    const characterRegex = /^([A-Za-z]+[ ]?)+$/;

    setApiBody({
      ...apiBody,
      name,
    });
    if (name !== "") {
      if (!name.match(characterRegex)) {
        setError({ ...error, nameError: "Invalid User Name" });
      } else {
        setError({ ...error, nameError: "" });
      }
    } else {
      setError({ ...error, nameError: "" });
    }
  };

  return (
    <div className="bg_light h_100vh">
      {windowWidth > 780 ? <Header /> : <Navigator title="Questionnaire" />}

      <form
        onSubmit={handelForm}
        className={
          windowWidth > 780
            ? "w_47 bg_white mx_auto mx-3 my-4 normal_text p-2 boxShadow"
            : "bg_white  mx-3 my-4 normal_text p-2 boxShadow"
        }
      >
        <div className="">
          <p className="font_bold normal_text text_dark">Get started</p>
        </div>

        <input
          className={`${style.input} normal_text w-100`}
          placeholder="Name*"
          value={apiBody?.name}
          required
          onChange={handelName}
        />
        <p className="error">{error?.nameError}</p>
        <div className="d_flex d_JSB">
          <input
            className={`${style.input} normal_text w_47`}
            placeholder="Age*"
            type="number"
            required
            value={apiBody?.age}
            onChange={(e) => setApiBody({ ...apiBody, age: e.target.value })}
            max="110"
            min="5"
          />

          <select
            className={`${style.input} normal_text w_47`}
            value={apiBody?.gender}
            required
            onChange={(e) => setApiBody({ ...apiBody, gender: e.target.value })}
          >
            <option value="" disabled>
              Gender*
            </option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="d_flex d_JSB d_AIC">
          <input
            className={`${style.input} normal_text w_47`}
            placeholder="Height*"
            value={apiBody?.hight}
            required
            type="number"
            max={apiBody?.hight_in == "cm" ? 300 : 10}
            onChange={(e) => setApiBody({ ...apiBody, hight: e.target.value })}
            min={apiBody?.hight_in == "cm" ? 30 : 1}
          />
          <div className="d_flex d_JCC    w_47">
            <label className={`${style.switch} `}>
              <input
                value={apiBody?.hight_in}
                onChange={() => {
                  apiBody?.hight_in == "cm"
                    ? setApiBody({ ...apiBody, hight_in: "ft" })
                    : setApiBody({
                        ...apiBody,
                        hight_in: "cm",
                      });
                }}
                type="checkbox"
              />
              <span className={`${style.slider} ${style.round} boxShadow`}>
                {" "}
                <span>cm</span>
                <span>ft</span>{" "}
              </span>
            </label>
          </div>
        </div>
        <div className="d_flex d_JSB d_AIC">
          <input
            className={`${style.input} normal_text w_47`}
            placeholder="Weight*"
            value={apiBody?.weight}
            required
            type="number"
            max={apiBody?.weight_in == "kg" ? 300 : 661}
            onChange={(e) => setApiBody({ ...apiBody, weight: e.target.value })}
            min={apiBody?.weight_in == "kg" ? 10 : 1}
          />
          <div className="d_flex d_JCC    w_47">
            <label className={`${style.switch} `}>
              <input
                value={apiBody?.weight_in}
                onChange={() => {
                  apiBody?.weight_in == "kg"
                    ? setApiBody({ ...apiBody, weight_in: "lbs" })
                    : setApiBody({
                        ...apiBody,
                        weight_in: "kg",
                      });
                }}
                type="checkbox"
              />
              <span className={`${style.slider} ${style.round} boxShadow`}>
                {" "}
                <span>Kg</span>
                <span>lbs</span>{" "}
              </span>
            </label>
          </div>
        </div>
        <button className="btn btn_blue w-100 text_white font_2ren my-1 cur_pointer">
          Submit
        </button>
      </form>

      {errorApi && errorApi?.detail && (
        <p className="error p-2">{`${errorApi?.detail} , Please try again`}</p>
      )}
      {/* <Greatwork /> */}

      {/* {showLogin && dispatch(setloginSliderstate(true))} */}

      {/* {showLogin && (
        <>
          {windowWidth < 780 && (
            <>
              <Drawer
                anchor={windowWidth > 780 ? "right" : "bottom"}
                open={loginSlider}
                PaperProps={{ style: { height: "calc(100vh - 60% )" } }}
                onClose={() => {
                  if (onCloseLoginSliderDeactive) {

                  } else {
                    dispatch(setloginSliderstate(false));
                  }
                }}
              >
                <Login />
              </Drawer>

              <Drawer
                anchor={windowWidth > 780 ? "right" : "bottom"}
                open={verifySlider}
                onClose={() => dispatch(setVerifyOtpSliderstate(false))}
              >
                <VerifyOtp />
              </Drawer>
            </>
          )}
        </>
      )} */}
      <AlertModel />
    </div>
  );
}

export default Index;
