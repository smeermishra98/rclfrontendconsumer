import CancelIcon from "@mui/icons-material/Cancel";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { AiFillStar } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "react-responsive-modal";
import Navigator from "../../components/global/Navigator";
import Header from "../../components/Header";
import Form from "../../components/healthRisk/Form";
import AlertModel from "../../components/model/AlertModel";
import { updateAssesment } from "../../src/slice/healthAssesmentSlice";
import styles from "./questions.module.css";

function Questions({ query }) {
  // const [locationKeys, setLocationKeys] = useState([]);

  const router = useRouter();
  const [windowWidth, setWidth] = useState(480);
  useEffect(() => {
    if (window && window?.screen) {
      setWidth(window.screen.width);
    }
  }, []);
  //MODEL COMMENTS
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);
  //

  const assesment = useSelector((state) => state.physicalDetails);
  const [assMentId, setAssesmentId] = useState("");

  const {
    data: { id: assesmentId, hight, weight },
    loading,
  } = assesment;

  const [userHeightWeight, setUserHeightWeight] = useState({});
  const [userAgent, setUserAgent] = useState();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!loading) {
      setAssesmentId(assesmentId);
      if (hight && weight) {
        setUserHeightWeight({ hight, weight });
      } else {
        setUserHeightWeight({});
      }
    }
  }, [loading]);

  useEffect(() => {
    // window.addEventListener("beforeunload", function (e) {
    //   e.preventDefault();
    //   // onOpenModal();
    //   e.returnValue = "";
    //   // alert("Exiting");
    // });

    if (typeof window !== undefined) {
      setUserAgent(getUserAgent(window.navigator.userAgent));
    }
  }, []);

  const handelHeightWeight = (e) => {
    e.preventDefault();
    const userDetails = localStorage.getItem("user");
    const Token = userDetails && JSON.parse(userDetails).token;
    // let heightConv = inches / 12;
    let finalHeight = parseInt(userDetail.hight);
    const apiBody = {
      ...userDetail,
      hight: finalHeight.toFixed(1),
      hight_2: inches,
    };
    const body = {
      Token,
      apiBody,
    };

    if (assMentId) {
      apiBody.AssessmentId = assMentId;

      localStorage.setItem("mainAssesmentId", JSON.stringify(assMentId));
      dispatch(updateAssesment(body));
    }
  };

  ///// setting user details ---
  const [inches, setInches] = useState("");
  const [userDetail, setUserdetail] = useState({
    hight: "",
    hight_in: "ft",
    weight: "",
    weight_in: "kg",
  });

  const popStateListener = () => {
    if (getUserAgent(window.navigator.userAgent) !== "Andriod App") {
      let event = window.confirm(
        "You will lose all progress! Are you sure you want to exit ?"
      );
      if (event) {
        window.history.pushState(null, "", window.location.href);

        window.removeEventListener("popstate", popStateListener);
      } else {
        router.push("/health-risk/questions");
      }
    }
  };

  useEffect(() => {
    // window.history.pushState(null, "", window.location.href);

    if (typeof window !== undefined) {
      if (getUserAgent(window.navigator.userAgent) !== "Andriod App") {
        if (router.asPath == "/health-risk/questions") {
          window.addEventListener("popstate", popStateListener);
        }
      }
    }
  }, []);

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  return (
    <>
      {windowWidth > 780 ? (
        <Header />
      ) : (
        userAgent === "Web" && <Navigator title="Health Assessment" />
      )}

      {/* First Form for taking the user's height and weight for BMI Score */}
      <div
        className="bg_white"
        style={{
          display:
            userHeightWeight?.hight && userHeightWeight?.weight
              ? "none"
              : "block",
        }}
      >
        {/** FORM FOR HEIGHT AND WEIGHT */}
        <form
          onSubmit={handelHeightWeight}
          className={`${styles.form} bg_white   my-1 normal_text p-2 `}
        >
          <div className="activeClass my-2" style={{ margin: "2rem 0" }}>
            <div
              className={`${styles.starDiv} star_pairs   w_33 d_flex d_AIC d_JSB normal_text`}
            >
              <AiFillStar />
              <AiFillStar />
            </div>

            <progress
              className={`${styles.progress}  normal_text w-100`}
              value={0}
              max={13}
            >
              {" "}
              32%{" "}
            </progress>
          </div>
          <p style={{ margin: "2rem 0" }} className="text_dark font_2ren">
            What is your height and weight?
          </p>

          <div className="d_flex d_JSB my-1" style={{ margin: "1rem 0" }}>
            <div
              className="border d_flex w_47 d_JSB "
              style={{ padding: "1rem" }}
            >
              <input
                className=" normal_text  w_90"
                placeholder="height"
                value={userDetail.hight}
                style={{ border: "none" }}
                onChange={(e) =>
                  setUserdetail({ ...userDetail, hight: e.target.value })
                }
                type="number"
                max={8}
                required
                min={3}
              />
              <span className="text_dark">ft.</span>
            </div>

            <div
              className="border d_flex w_47 d_JSB  "
              style={{ padding: "1rem" }}
            >
              <input
                className=" normal_text  w_90"
                required
                type="number"
                min={0}
                max={11}
                style={{ border: "none" }}
                value={inches}
                onChange={(e) => setInches(e.target.value)}
              />
              <span className="text_dark">in.</span>
            </div>
          </div>

          <div style={{ margin: "1rem 0" }}>
            <div
              className="border d_flex w-100 d_JSB  "
              style={{ padding: "1rem" }}
            >
              <input
                className=" normal_text  w_90"
                placeholder="weight"
                style={{ border: "none" }}
                type="number"
                max={250}
                onChange={(e) =>
                  setUserdetail({
                    ...userDetail,
                    weight: e.target.value,
                  })
                }
                required
                value={userDetail.weight}
                min={10}
              />
              <span className="text_dark">kg.</span>
            </div>
          </div>

          <div className="d_flex d_JSB d_AIC my-1">
            <button
              onClick={() => {
                router.back();
              }}
              type="button"
              // className={`btn border  normal_text text_primary w_33 border-red text_pink`}
              className={`${styles.primaryButton} cur_pointer`}
            >
              Back
            </button>
            <button
              type="submit"
              style={
                userDetail.hight == "" ||
                userDetail.weight == "" ||
                inches == ""
                  ? { background: "#A7A7A7" }
                  : {}
              }
              className={`${styles.nextButton}  cur_pointer`}
            >
              Next
            </button>
          </div>
        </form>
      </div>

      {/* Questions form for users to take the response for prepare the final scoreboard */}
      <div
        style={{
          display:
            userHeightWeight?.hight && userHeightWeight?.weight
              ? "block"
              : "none",
        }}
      >
        <Form
          assMentId={assMentId}
          windowWidth={windowWidth}
          BackForm={setUserHeightWeight}
        />
      </div>
      <Modal
        open={open}
        onClose={onCloseModal}
        center
        classNames={{
          modal: styles.modelCSS,
        }}
        closeIcon={<CancelIcon style={{ fontSize: "3rem" }} />}
      >
        <AlertModel close={onCloseModal} BackForm={setUserHeightWeight} />
      </Modal>
    </>
  );
}

export default Questions;

export async function getServerSideProps(context) {
  return {
    props: {
      query: context.query,
    }, // will be passed to the page component as props
  };
}
