import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import { AiOutlineRight } from "react-icons/ai";
import scoreStyles from "../questions-home/question.module.css";
import styles from "./index.module.css";
import {
  selectOnCloseDisableLoginSlider,
  selectloginSlider,
  selectVerifySlider,
} from "../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";
import {
  getFamilyMemberDetails,
  refreshMemberAdded,
} from "../../src/slice/CartPageSlice";
import { useRouter } from "next/router";
import Image from "next/legacy/image";
import Addmember from "../../components/survey/Addmember";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
import Navigator from "../../components/global/Navigator";
import Loader from "../../components/Loader/Loader";

function index({ query }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const familyData = useSelector((store) => store.CartPageSlice);
  const userDetails = useSelector((store) => store.loginPageSlice);
  const { cartLoading, familyMemberDetails, dataLoading } = familyData;
  const [windowWidth, setWindowWidth] = useState(480);
  const [editUser, setEditUser] = useState({});
  const [familyList, setFamilyList] = useState([]);
  const [userAgent, setUserAgent] = useState();
  const [showLogin, setShowLogin] = useState(false);

  const onCloseLoginSliderDeactive = useSelector(
    selectOnCloseDisableLoginSlider
  );
  const verifySlider = useSelector(selectVerifySlider);

  const userLogin = useSelector((store) => store.loginPageSlice);

  const {
    useProfile: { profile },
  } = userLogin;

  const loginSlider = useSelector(selectloginSlider);

  const handleClickBtn = () => {
    dispatch(setloginSliderstate(true));
  };

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    let num = 1;
    if (user) {
      if (familyMemberDetails.length > 0) {
        setFamilyList(familyMemberDetails);
      } else {
        const data = {
          token: user?.token,
        };
        dispatch(getFamilyMemberDetails(data));
      }
      setShowLogin(false);
    } else {
      if (userAgent === "Web") {
        setShowLogin(true);
        dispatch(setloginSliderstate(true));
      }
    }
  }, [profile, cartLoading, userAgent]);

  useEffect(() => {
    if (!cartLoading) {
      if (familyMemberDetails.length > 0) {
        setFamilyList(familyMemberDetails);
      }
    }
  }, [familyData]);
  const [formDisplay, setformDisplay] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window) {
      let screenWidth = window.screen.width;
      setWindowWidth(screenWidth);
      setUserAgent(getUserAgent(window.navigator.userAgent));
    }
  }, []);

  const edit = (val) => {
    setEditUser(val);
    setShow(true);
    dispatch(refreshMemberAdded());
  };

  const handelClick = (val) => {
    localStorage.setItem("selectedMember", JSON.stringify(val));
    setTimeout(() => {
      router.push(`/questions-home/scoreboard/?member_id=${val.id}`);
    }, 200);
  };

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  let emptyFolder =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/349d6571-5753-43bc-8ee3-542dba109b50.png";

  return (
    <>
      {windowWidth > 780 ? (
        <Header />
      ) : (
        userAgent === "Web" && <Navigator title="Health Assessment" />
      )}

      {dataLoading && <Loader />}

      {cartLoading ? (
        <>
          {showLogin && userAgent === "Web" && (
            <div className={styles.btlContainer}>
              <Image
                width={200}
                height={200}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/0a846b16-dc1e-4507-9caa-fc6a6234f94e.svg"
              />
              <p className={styles.btlPara}>
                You need to login to take the assessment.
              </p>

              {userAgent === "Web" && (
                <button
                  type="button"
                  className={styles.btlBtn}
                  onClick={handleClickBtn}
                >
                  LOG IN
                </button>
              )}
            </div>
          )}
        </>
      ) : show ? (
        <Addmember editUser={editUser} setShow={setShow} />
      ) : familyList && familyList?.length > 0 ? (
        <div className={`${styles.main} d_flex d_AIC flex_colmn`}>
          <div className={`${styles.memberBox} border  mx_auto bg_light`}>
            <p
              className="font_2ren text_dark  "
              style={{ fontFamily: "jost", fontWeight: "500", margin: "0" }}
            >
              Members List
            </p>
            <div className={`${styles.row} d_flex d_AIC d_JSB familyRow`}>
              {familyList.map((val, idx) => {
                const {
                  designation,
                  first_name,
                  customer_gender,
                  customer_age,
                  relation,
                  id,
                } = val;
                return (
                  <div
                    key={id}
                    className={`${styles.memberDetail} hoverGrey cur_pointer border  normal_text `}
                    style={{ padding: "1rem" }}
                  >
                    <p
                      onClick={() => handelClick(val)}
                      style={{ margin: "0rem" }}
                      className="d_flex d_AIC d_JSB text_dark"
                    >
                      {designation ?? ""} {first_name}
                      <AiOutlineRight />
                    </p>
                    <p
                      onClick={() => handelClick(val)}
                      style={{ margin: "0rem" }}
                    >
                      {customer_gender}, {customer_age} Years
                    </p>
                    <div className="d_flex d_JSB">
                      {" "}
                      <p style={{ margin: "0rem" }}>{relation} </p>{" "}
                      <p
                        style={{ margin: "0rem" }}
                        onClick={() => edit(val)}
                        className="cur_pointer"
                      >
                        Edit
                      </p>{" "}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <button
            onClick={() => {
              setShow(!show),
                dispatch(refreshMemberAdded(false)),
                setEditUser({});
            }}
            className={`${styles.addButton}   ${styles.nextButton} cur_pointer`}
          >
            ADD A NEW MEMBER
          </button>
        </div>
      ) : (
        <div className={scoreStyles.noDataModel}>
          {!dataLoading && <>
            <div className={scoreStyles.emptyImage}>
              <Image width={100} height={80} src={emptyFolder} />
            </div>
            <div>
              <p
                style={{ fontFamily: "jost" }}
                className="font_2ren text_dark center my-4"
              >
                You have not added any members yet.
              </p>
              <button
                onClick={() => setShow(true)}
                className={`${scoreStyles.button} cur_pointer`}
              >
                ADD MEMBER
              </button>
            </div>
          </>}
        </div>
      )}

      {/* <>
        {windowWidth < 780 ? (
          <Drawer
            anchor={"right"}
            open={loginSlider}
            PaperProps={{ style: { height: "100vh" } }}
            onClose={() => {
              if (onCloseLoginSliderDeactive) {

              } else {
                dispatch(setloginSliderstate(false));
              }
            }}
          >
            <Login />
          </Drawer>
        ) : null}

        {windowWidth < 780 ? (
          <Drawer
            anchor={"right"}
            open={verifySlider}
            onClose={() => dispatch(setVerifyOtpSliderstate(false))}
          >
            <VerifyOtp />
          </Drawer>
        ) : null}
      </> */}
    </>
  );
}

export default index;

export async function getServerSideProps(context) {
  return {
    props: {
      query: context.query,
    }, // will be passed to the page component as props
  };
}