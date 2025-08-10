import { useState, useEffect } from "react";
import Image from "next/legacy/image";

import styles from "../../pages/styles/Accordion.module.css";

import NoRisk from "../../assets/healthAssesment/NoRisk.png";
import LowRisk from "../../assets/healthAssesment/LowRisk.png";
import ModerateRisk from "../../assets/healthAssesment/ModerateRisk.png";
import HighRisk from "../../assets/healthAssesment/HighRisk.png";
import Existing from "../../assets/healthAssesment/Existing.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleXmark,
  faCircleCheck,
  faChevronUp,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

const Accordion = (props) => {
  const [show, setShow] = useState(false);


  useEffect(() => {
    if (props.diseaseName.slice(0, 1) === "A") {
      setShow(true);
    }
  }, []);

  let diseaseName = props.diseaseName.slice(3);




  return (
    <div className={styles.accordion}>
      <div
        active={show}
        onClick={() => setShow(!show)}
        className={styles.title}
      >
        <h3>{`${props.aplha}.  ${props.diseaseName}`}</h3>

        <div className={styles.arrow}>
          {show ? (
            <FontAwesomeIcon
              icon={faChevronUp}
              style={{
                fontSize: 16,
                color: "#000",
                background: "#fff",
                borderRadius: "50%",
                padding: "6px",
              }}
            />
          ) : (
            <FontAwesomeIcon
              icon={faChevronDown}
              style={{
                fontSize: 16,
                color: "#000",
                background: "#fff",
                borderRadius: "50%",
                padding: "6px",
              }}
            />
          )}
        </div>
      </div>
      {show && (
        <div className={styles.content}>
          <div className={`row ${styles.pichartrow}`}>
            <div className="col-md-6 col-12">
              <div className={`col-12 ${styles.text}`}>



                <p className={styles.textp}>
                  {props.desc}
                </p>

              </div>
            </div>

            <div className="col-md-6 col-12">
              <div className={`col-12 ${styles.pichart}`}>
                <div className={styles.pichartbox}>
                  <div className={styles.testrisk}>
                    <b className={styles.test}>Test Analysis </b>
                    <p
                      className={
                        props.RiskLevel === "low" || props.RiskLevel === "Low"
                          ? styles.lowrisk
                          : props.RiskLevel === "no" || props.RiskLevel === "No"
                            ? styles.norisk
                            : props.RiskLevel === "moderate" ||
                              props.RiskLevel === "Moderate"
                              ? styles.moderaterisk
                              : props.RiskLevel === "high" ||
                                props.RiskLevel === "High"
                                ? styles.highrisk
                                : styles.existing
                      }
                      style={{ textTransform: "capitalize" }}
                    >
                      {props.RiskLevel === "have" || props.RiskLevel === "Have"
                        ? <>Very High Risk<p>(Existing Condition)</p></>
                        : `${props.RiskLevel} Risk`}{" "}
                    </p>
                  </div>
                  <div className={styles.chart}>
                    <Image
                      src={
                        props.RiskLevel === "low" || props.RiskLevel === "Low"
                          ? LowRisk
                          : props.RiskLevel === "no" || props.RiskLevel === "No"
                            ? NoRisk
                            : props.RiskLevel === "moderate" ||
                              props.RiskLevel === "Moderate"
                              ? ModerateRisk
                              : props.RiskLevel === "high" ||
                                props.RiskLevel === "High"
                                ? HighRisk
                                : Existing
                      }
                      alt="Picture of Low Risk"
                      width={190}
                      height={108}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-5">
            <h4 className={styles.texth}>
              {props.RiskLevel === "no" || props.RiskLevel === "No" ? (
                <p>
                  You are doing fine! Keep it up and follow the below mentioned
                  tips.
                </p>
              ) : props.RiskLevel === "low" || props.RiskLevel === "Low" ? (
                <p>
                  You are at Low Risk! You can improve it by following the below
                  mentioned tips.
                </p>
              ) : props.RiskLevel === "moderate" ||
                props.RiskLevel === "Moderate" ? (
                <p>
                  You are at Moderate Risk! You can lower your risk by following
                  the below mentioned tips.
                </p>
              ) : props.RiskLevel === "high" || props.RiskLevel === "High" ? (
                <p>
                  You are at High Risk! You can lower your risk by following the
                  below mentioned tips.
                </p>
              ) : (
                <p>
                  You already have medical condition so follow the below
                  mentioned tips.
                </p>
              )}
            </h4>
            <div className="col-md-6 col-12">
              <div className={`col-12 ${styles.dos}`}>
                <h2>Do`s</h2>
                {props.dos &&
                  props.dos.map(function (element) {
                    return (
                      <>
                        <p className={styles.dosdontlist}>
                          <FontAwesomeIcon
                            icon={faCircleCheck}
                            style={{ fontSize: 20, color: "#31CCB0" }}
                          />{" "}
                          {element}
                        </p>
                      </>
                    );
                  })}
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className={`col-12 ${styles.dont}`}>
                <h2>Don`ts</h2>
                {props.dont &&
                  props.dont.map(function (element) {
                    return (
                      <>
                        <p className={styles.dosdontlist}>
                          <FontAwesomeIcon
                            icon={faCircleXmark}
                            style={{ fontSize: 20, color: "#E5184E" }}
                          />{" "}
                          {element}
                        </p>
                      </>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accordion;
