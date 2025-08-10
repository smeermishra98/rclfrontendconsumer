import "bootstrap/dist/css/bootstrap.min.css";
import styles from "../styles/scoreboard.module.css";
import scoreStyles from "./question.module.css";
import Image from "next/legacy/image";
import "swiper/css/bundle";
import CircularProgress from "@mui/material/CircularProgress";
import Navigator from "../../components/global/Navigator";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  selectTopPackages,
  getTopPackages,
} from "../../src/slice/HomePageSlice";
import { getCity } from "../../src/slice/citySlice";
import BestHealthPacks from "../../components/BestHealthPacks";
import {
  faCircleXmark,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import ProgressProvider from "../../components/scoreboard/progressProvider";
import Accordion from "../../components/scoreboard/Accordion";
// Import Swiper React components

import { useSelector, useDispatch } from "react-redux";

import { useEffect, useState } from "react";
import {
  userHealthReport,
} from "../../src/slice/questionnaireSlice";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useRouter } from "next/router";
import Header from "../../components/Header";
import {
  physicalDetails,
  getUserAssessment,
} from "../../src/slice/healthAssesmentSlice";

const Score = () => {
  const { id } = useSelector((state) => state.physicalDetails.data);
  const [initializeScoreCard, setInitializeScoreCard] = useState(true);
  const dispatch = useDispatch();
  const [recommendedPacakges, setRecommendedPacakges] = useState([]);
  const city = useSelector(getCity);
  const topPackages = useSelector(selectTopPackages);
  const router = useRouter();
  const loading = useSelector((state) => state.questionnaire.loading);
  const [windowWidth, setWindowWidth] = useState(480);
  const healthReport = useSelector((state) => state.questionnaire.healthReport);
  const assesmentDoneByuser = useSelector((state) => state.physicalDetails);
  const [userAgent, setUserAgent] = useState();

  const {
    loading: assigmentLoading,
    data: { results },
  } = assesmentDoneByuser;

  const [UserAssesmentId, setUserAssesmentId] = useState("");

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Andriod App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  useEffect(() => {
    if (window) {
      let screenWidth = window.screen.width;
      setWindowWidth(screenWidth);
      setUserAgent(getUserAgent(window.navigator.userAgent));
    }
  }, []);
  const [memberAssesment, setMemberAssesment] = useState([]);

  //getting already done assesment
  useEffect(() => {
    if (!assigmentLoading) {
      if (results) {
        const array = [...results];

        const filterArrray = array.filter((values) => {
          return values.height !== null && values.weight !== null;
        });
        const sorted = filterArrray.sort((a, b) => {
          return a.id + b.id;
        });

        setMemberAssesment(sorted);
        setUserAssesmentId(sorted[0]?.id);
      }
    }
  }, [assigmentLoading]);
  const handelClick = () => {
    const userDetails = localStorage.getItem("user");

    const Token = userDetails && JSON.parse(userDetails).token;
    const SelectedMember = JSON.parse(localStorage.getItem("selectedMember"));

    const { first_name, customer_age, customer_gender, designation, id } =
      SelectedMember;
    if (Token) {
      const apiBody = {
        name: `${designation ?? ""} ${first_name ?? "Guest"}`,
        age: customer_age,
        gender: customer_gender.toLowerCase(),
        member: id,
      };

      const data = {
        apiBody,
        Token,
      };

      dispatch(physicalDetails(data));
      router.push("/health-risk/questions");
    }
  };
  useEffect(() => {
    let array = [];
    let i = 0;
    if (healthReport && healthReport.diseases.length > 0) {
      while (i < healthReport.diseases.length) {
        array.push(...healthReport.diseases[i].packages);
        i++;
      }
    }

    setRecommendedPacakges(array);
  }, [healthReport]);

  useEffect(() => {
    if (router.query.member_id) {
      const userDetails = localStorage.getItem("user");

      const Token = userDetails && JSON.parse(userDetails).token;
      if (Token) {
        const apiBody = {
          member_id: router.query.member_id,
        };
        const data = {
          Token,
          apiBody,
        };
        dispatch(getUserAssessment(data));
      } else {
      }
    } else {
      // router.push("/survey")
    }
  }, [router.query.member_id]);

  useEffect(() => {
    const userDetails = localStorage.getItem("user");
    const Token = userDetails && JSON.parse(userDetails).token;

    if (
      memberAssesment.length > 0 &&
      (memberAssesment[0].hight || memberAssesment[0].weight)
    ) {
      const assesmentId = memberAssesment[0].id;
      if (assesmentId && assesmentId !== "") {
        const data = { assessmentID: assesmentId, Token: Token };

        dispatch(userHealthReport(data));
        dispatch(getTopPackages(city ?? "delhi"));
      } else {
        // setTimeout(() => {
        //   router.push("/health-risk")
        // }, 1000)
      }
    }
  }, [memberAssesment]);

  useEffect(() => {
    const userDetails = localStorage.getItem("user");
    const Token = userDetails && JSON.parse(userDetails).token;

    if (!assigmentLoading) {
      if (
        assesmentDoneByuser?.data &&
        assesmentDoneByuser?.data?.results &&
        assesmentDoneByuser?.data?.results.length > 0 &&
        assesmentDoneByuser?.data?.results[0].hight &&
        assesmentDoneByuser?.data?.results[0].weight
      ) {
        if (assesmentDoneByuser?.data?.results[0]?.id) {
          const data = {
            assessmentID: assesmentDoneByuser?.data?.results[0]?.id,
            Token: Token,
          };

          dispatch(userHealthReport(data));
          dispatch(getTopPackages(city ?? "delhi"));
        }
      }
    }
  }, [assigmentLoading]);

  if (
    memberAssesment.length > 0 &&
    (memberAssesment[0].hight || memberAssesment[0].weight)
  ) {
    if (
      healthReport === null ||
      (healthReport && healthReport.diseases === [])
    ) {
      return (
        <>
          <div className={`${styles.loader}`}>
            <div>
              {" "}
              <CircularProgress />
            </div>
          </div>
        </>
      );
    }

    if (healthReport) {
      var { name, age, gender, hight, hight_2, hight_in, weight, weight_in } =
        healthReport;

      var total_score = healthReport && healthReport.total_score;

      var AllDiseases =
        healthReport && healthReport.diseases ? healthReport.diseases : [];

      var AllPackages = [];
      for (let i = 0; i < AllDiseases.length; i++) {
        let packagesForIthDisease = AllDiseases[i].packages;
        for (let j = 0; j < packagesForIthDisease.length; j++) {
          AllPackages.push(packagesForIthDisease[j]);
        }
      }

      var lifestyle = healthReport.lifestyle;

      var alcoholic = false;
      var smoker = false;
      var active = false;
      var non_veg = false;

      for (let i = 0; i < lifestyle.length; i++) {
        if (lifestyle[i] === "alcoholic") {
          alcoholic = true;
        } else if (lifestyle[i] === "non_vegetarian") {
          non_veg = true;
        } else if (lifestyle[i] === "physially_active") {
          active = true;
        } else if (lifestyle[i] === "smoker") {
          smoker = true;
        }
      }
    }
  }

  let emptyFolder =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/349d6571-5753-43bc-8ee3-542dba109b50.png";

  return (
    <>
      {windowWidth > 780 ? (
        <Header />
      ) : (
        userAgent === "Web" && (
          <Navigator title="Scoreboard" from="scoreboard" />
        )
      )}
      {assigmentLoading ? (
        <CircularProgress />
      ) : memberAssesment.length > 0 &&
        (memberAssesment[0].hight || memberAssesment[0].weight) &&
        memberAssesment[0].completed ? (
        <div className="memberDetails">
          <div className={`${scoreStyles.box} container`}>
            <div className={styles.scoreboard}>
              <div
                className={`row justify-content-center ${styles.headingrow}`}
              >
                <h3 className={`text-center ${styles.heading}`}>Scoreboard</h3>
              </div>
              <div className="row  justify-content-space-around">
                <div className={`col-md-4 col-6 ${styles.personalDetailsCol}`}>
                  <p>Personal Details</p>
                  <div className={styles.personalDetails}>
                    <div className={styles.detailsbox}>
                      <p className={styles.details}>
                        Name : <b className={styles.detailsBold}>{name}</b>
                      </p>
                      <p className={styles.details}>
                        Age : <b className={styles.detailsBold}>{age}</b>
                      </p>
                      <p className={styles.details}>
                        Gender : <b className={styles.detailsBold}>{gender}</b>
                      </p>
                      <p className={styles.details}>
                        Height :{" "}
                        <b className={styles.detailsBold}>
                          {/* {hight.toString().replace(".", "'")} {hight_in} */}
                          {(hight ?? "") + "'" + (hight_2 ?? "")}{" "}
                          {hight_in ?? "ft"}
                        </b>
                      </p>
                      <p className={styles.details}>
                        Weight :{" "}
                        <b className={styles.detailsBold}>
                          {weight} {weight_in}
                        </b>
                      </p>
                    </div>
                  </div>
                </div>

                <div className={`col-md-4 col-6 ${styles.scoreCol}`}>
                  <p>Score</p>
                  <div className={styles.score}>
                    <div className={styles.scoreText}>
                      <b className={styles.yourScore}>Your Health Score </b>
                    </div>
                    <div className={styles.scoreChart}>
                      <ProgressProvider valueStart={0} valueEnd={total_score}>
                        {(value) => (
                          <CircularProgressbar
                            value={value}
                            text={`${value}/100`}
                            styles={buildStyles({
                              strokeLinecap: "butt",
                              textSize: "18px",
                              rotation: 0.25,
                              pathTransitionDuration: 0.1,
                              // pathColor: `rgba(62, 152, 199, ${total_score / 100})`,
                              textColor: "#2E2E2E",
                              trailColor: "#F493AC",
                              backgroundColor: "#659AC9",
                            })}
                            strokeWidth={14}
                          />
                        )}
                      </ProgressProvider>
                    </div>
                  </div>
                </div>
                <div className={`col-md-4 col-12 ${styles.lifestyleCol}`}>
                  <p>Lifestyle</p>
                  <div className={styles.lifestyle}>
                    <div className={`row ${styles.lifestyle1}`}>
                      <div className="col-8">
                        <p>Smoking</p>
                      </div>
                      <div className="col-4">
                        {smoker ? (
                          <p>
                            Yes{" "}
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{ fontSize: 20, color: "#31CCB0" }}
                            />
                          </p>
                        ) : (
                          <p>
                            No{" "}
                            <FontAwesomeIcon
                              icon={faCircleXmark}
                              style={{ fontSize: 20, color: "#E5184E" }}
                            />
                          </p>
                        )}
                      </div>
                    </div>
                    <div className={`row ${styles.lifestyle2}`}>
                      <div className="col-8">
                        <p>Consuming Alcohol</p>
                      </div>
                      <div className="col-4">
                        {alcoholic ? (
                          <p>
                            Yes{" "}
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{ fontSize: 20, color: "#31CCB0" }}
                            />
                          </p>
                        ) : (
                          <p>
                            No{" "}
                            <FontAwesomeIcon
                              icon={faCircleXmark}
                              style={{ fontSize: 20, color: "#E5184E" }}
                            />
                          </p>
                        )}
                      </div>
                    </div>
                    <div className={`row ${styles.lifestyle1}`}>
                      <div className="col-8">
                        <p>Physically Active</p>
                      </div>
                      <div className="col-4">
                        {active ? (
                          <p>
                            Yes{" "}
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{ fontSize: 20, color: "#31CCB0" }}
                            />
                          </p>
                        ) : (
                          <p>
                            No{" "}
                            <FontAwesomeIcon
                              icon={faCircleXmark}
                              style={{ fontSize: 20, color: "#E5184E" }}
                            />
                          </p>
                        )}
                      </div>
                    </div>
                    <div className={`row ${styles.lifestyle2}`}>
                      <div className="col-8">
                        <p>Non - Vegetarian</p>
                      </div>
                      <div className="col-4">
                        {non_veg ? (
                          <p>
                            Yes{" "}
                            <FontAwesomeIcon
                              icon={faCircleCheck}
                              style={{ fontSize: 20, color: "#31CCB0" }}
                            />
                          </p>
                        ) : (
                          <p>
                            No{" "}
                            <FontAwesomeIcon
                              icon={faCircleXmark}
                              style={{ fontSize: 20, color: "#E5184E" }}
                            />
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.healthRisk}>
              <div
                className={`row justify-content-center ${styles.headingrow}`}
              >
                <h3 className={`text-center ${styles.heading}`}>
                  Health Risk!!
                </h3>
              </div>
              <div className={`row justify-content-center ${styles.accordion}`}>
                {healthReport &&
                  healthReport.diseases.length > 0 &&
                  healthReport.diseases.map((hel, idx) => {
                    return (
                      <Accordion
                        key={idx}
                        diseaseName={`${hel.name}`}
                        RiskLevel={hel.level}
                        desc={hel?.disc}
                        aplha={(idx + 10).toString(36).toUpperCase()}
                        dos={hel.dos}
                        dont={hel.donts}
                      />
                    );
                  })}
              </div>
            </div>
          </div>
          <p
            onClick={handelClick}
            className="font_2ren headingColor center p-2 cur_pointer border-red container font_bold  my-4"
            style={{ fontFamily: "jost" }}
          >
            RE-TAKE THE ASSESSMENT
          </p>

          {userAgent === "Web" && (
            <div className="activeClass">
              <BestHealthPacks
                title="Recommended Packages"
                city={city}
                props={recommendedPacakges}
              />
            </div>
          )}
        </div>
      ) : (
        <div className={scoreStyles.noDataModel}>
          <div className={scoreStyles.emptyImage}>
            <Image width={100} height={80} src={emptyFolder} />
          </div>
          <div>
            <p
              style={{ fontFamily: "jost" }}
              className="font_2ren text_dark center my-4"
            >
              No health assessment exists
            </p>
            <button
              onClick={handelClick}
              className={`${scoreStyles.button} cur_pointer`}
            >
              START ASSESSMENT
            </button>
          </div>
        </div>
      )}
    </>
  );
};
export default Score;
