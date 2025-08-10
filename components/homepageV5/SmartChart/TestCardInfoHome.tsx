import React from "react";
import styles from "./info.module.scss";
import Wrapper from "./Wrapper";
import { ParameterData } from "../../DigitalReport/types";
import GrayBorderBox from "../../GrayBorderBox";
import PreviousReadings from "./PreviousReadings";
import BottomInfo from "./BottomInfo";

interface IProps {
  patientId: string;
  parametersCount: { normal: number; abnormal: number };
  testData: any;
  showAbnormalValues: boolean;
  bookingDetails: any;
  bookingId: string;
  customerId:string;
  blogData:any;
  consultationStat:any;
  consultationStatus:any;
  setConsultationStat:any;
  days:any;
  createdDate : any
}

const TestCardInfoHome: React.FC<IProps> = ({
  patientId,
  parametersCount,
  testData,
  showAbnormalValues,
  bookingDetails,
  bookingId,
  customerId,
  blogData,
  consultationStat,
  consultationStatus,
  setConsultationStat,
  days,
  createdDate
}) => {
  // console.log("testData", testData);

  const showPreviousReadings = process.env.NEXT_PUBLIC_SHOW_PREVIOUS_READINGS;

  // console.log(testData,"testDataInside");
  // console.log(blogData,"blogData");
  

  return (
    <>
      {testData?.length === 0 ? (
        <div className={styles.testCard__evaluation}>
          <p>Some tests are under evaluation</p>
        </div>
      ) : (
        <div className={styles.testCard__info}>
          {/* Particular test paramters */}

          {/* Test Summary */}
          {/* <Wrapper className={styles.testCard__summary}>
        <p>
          Iron Studies test includes a set of tests to determine the amount of
          iron in your body; these tests are usually performed together as
          relative changes in each can impact the result of one or more results.
        </p>
      </Wrapper> */}

          {/* showing individual paramters */}
          <Wrapper style={{ marginTop: "13px" }}>
            {testData &&
              Object.keys(testData)?.length > 0 &&
              Object.keys(testData)?.map((objKey: string, index: number) => {
                const currentTest: ParameterData[] = testData[objKey];

                let parameter: any = "";

                let isSingle: boolean = false;

                if (currentTest?.length > 1) {
                  for (let i = 0; i < currentTest?.length; i++) {
                    const curTest = currentTest[i];
                    if (curTest?.booking_id === +bookingId) {
                      parameter = curTest;
                      break;
                    } else {
                      parameter = {};
                    }
                  }
                } else {
                  isSingle = true;
                  if (currentTest[0]?.booking_id === +bookingId) {
                    parameter = currentTest[0];
                  } else {
                    parameter = {};
                  }
                }

                // selecting the most recent paramter to display
                let { lower_bound: lowerBound, upper_bound: upperBound } =
                  parameter;

                lowerBound = parseFloat(lowerBound);
                upperBound = parseFloat(upperBound);

                // limits
                const isLimitsPresent =
                  (upperBound || upperBound === 0) &&
                  (lowerBound || lowerBound === 0)
                    ? true
                    : false;

                // console.log("parameter", { parameter: parameter?.parameter_name , isLimitsPresent });

                let symbolPresent = "";
                let match = "";

                if (/(<|<=|>|>=)/.test(parameter?.parameter_value)) {
                  match =
                    parameter?.parameter_value.match(/(<|<=|>|>=)\s?(\d+)/);
                  symbolPresent = match[1];
                }

                const parameterValue = symbolPresent
                  ? parseFloat(match[2])
                  : parseFloat(parameter?.parameter_value);

                const isWithinRange =
                  parameterValue >= lowerBound && parameterValue <= upperBound;

                const alphabetsAvailable = /[A-Za-z]+/.test(
                  parameter?.parameter_value
                );

                // console.log("parameterData", { parameter: parameter?.parameter_name, parameterValue, isSingle, lowerBound, upperBound, isWithinRange, isLimitsPresent })

                let left: number,
                  right: number,
                  color: string,
                  pointMargin: number;
                let parameterWidth = upperBound - lowerBound;
                if (parameterValue < lowerBound) {
                  left = parameterValue - parameterWidth * 0.2;
                  // left = left < 0 ? 0 : left;
                  right = upperBound;
                  color = "#e00646";
                } else if (parameterValue > upperBound) {
                  left = lowerBound;
                  right = parameterValue + parameterWidth * 0.2;
                  color = "#e00646";
                } else {
                  left = lowerBound - parameterWidth * 0.2;
                  right = upperBound + parameterWidth * 0.2;
                  color = "#31CCB0";
                }
                let scale = (right - left) / 100;
                pointMargin = (parameterValue - left) / scale;
                let div1 = (lowerBound - left) / scale;
                let div2 = (upperBound - lowerBound) / scale;
                let div3 = (right - upperBound) / scale;

                return (
                  <>
                    {Object.keys(parameter)?.length > 0 && (
                      <>
                        {parameter?.parameter_value?.toLowerCase() !==
                          "head" && (
                          <GrayBorderBox
                            key={index}
                            className={styles.testCard__parameter}
                          >
                            {/* parameter name and normal range */}
                            <div
                              className={styles["testCard__parameter--name"]}
                            >
                              <div>
                                <p>{parameter?.parameter_name}</p>
                                <p>
                                  {isLimitsPresent
                                    ? `Normal Range: ${lowerBound} - ${upperBound} ${
                                        parameter?.unit !== "-"
                                          ? parameter?.unit
                                          : ""
                                      }`
                                    : ""}
                                </p>
                              </div>
                              {createdDate !== "" ? <div className={styles.date}><span> {createdDate}</span></div> : ""}
                            </div>

                            {/* showing the currnet result on a scale */}

                            {/* indications and recommendations */}
                            {/* <Wrapper className={styles["testCard__parameter--IndAndRec"]}>
                    <p>
                      <span>Indications:</span> test includes a set of tests to
                      determine the amount of iron in your body.
                    </p>

                    <p>
                      <span>Recommendations:</span> test includes a set of tests
                      to determine the amount of iron in your body tests to
                      determine the amount of iron in your body.
                    </p>
                  </Wrapper> */}

                            {/* previous readings btn which will toggle the graph to be displayed */}
                            {showPreviousReadings === "true" &&
                            (upperBound ||
                              upperBound === 0 ||
                              isNaN(upperBound)) &&
                            (lowerBound ||
                              lowerBound === 0 ||
                              isNaN(lowerBound)) &&
                            !isSingle &&
                            parameter?.parameter_value !== "HEAD" ? (
                              <PreviousReadings
                                parameterName={parameter?.parameter_name}
                                testUnit={parameter?.unit}
                                patientId={patientId}
                                parameterData={currentTest}
                                isLimitsPresent={isLimitsPresent}
                                alphabetsAvailable={alphabetsAvailable}
                              />
                            ) : (
                              <div className={styles.outer_scale}>
                              <Wrapper
                                className={styles["testCard__parameter--scale"]}
                                style={{
                                  paddingLeft: 0,
                                  paddingRight: 0,
                                  margin: "0 15px",
                                  height: !isLimitsPresent ? "auto" : "57px",
                                  paddingBottom: !isLimitsPresent ? "12px" : "",
                                }}
                              >
                                {isLimitsPresent && !alphabetsAvailable ? (
                                  <>
                                    {(parameterValue < lowerBound ||
                                      isWithinRange) && (
                                      <div
                                        className={
                                          styles[
                                            "testCard__parameter--negative"
                                          ]
                                        }
                                        style={{ width: `${div1}%` }}
                                      />
                                    )}
                                    <div
                                      className={
                                        styles["testCard__parameter--positive"]
                                      }
                                      style={{
                                        width: `${
                                          isWithinRange
                                            ? 100
                                            : div2 <= 20
                                            ? 20
                                            : div2
                                        }%`,
                                      }}
                                    >
                                      <p>{lowerBound}</p>
                                      <p>{upperBound}</p>
                                    </div>
                                    {(parameterValue > upperBound ||
                                      isWithinRange) && (
                                      <div
                                        className={
                                          styles[
                                            "testCard__parameter--negative"
                                          ]
                                        }
                                        style={{ width: `${div3}%` }}
                                      />
                                    )}
                                  </>
                                ) : (
                                  ""
                                )}
                                {/* {!isLimitsPresent && !alphabetsAvailable && (
                          <p
                            style={{
                              marginTop: "-10px",
                              textTransform: "capitalize",
                            }}
                            className={
                              styles["testCard__parameter--scale--reading"]
                            }
                          >
                            {parameter?.parameter_value === "HEAD"
                              ? "Not available in digital report"
                              : parameter?.parameter_value?.trim()?.length >
                                0
                              ? `${parameter?.parameter_value} ${
                                  /[-!@#$^&*(),.?":{}|<>]/.test(
                                    parameter?.unit
                                  )
                                    ? ""
                                    : parameter?.unit
                                }`
                              : ""}
                          </p>
                        )} */}

                                {isLimitsPresent && !alphabetsAvailable ? (
                                  <>
                                    <div
                                      className={
                                        styles["testCard__parameter--pointer"]
                                      }
                                      style={{
                                        left:
                                          parameterValue === lowerBound
                                            ? "10%"
                                            : `${pointMargin}%`,
                                        background: "#fff",
                                        border: `2px solid ${color}`,
                                      }}
                                    />
                                    <p
                                      style={{
                                        // left: `${pointMargin > 75 && (parameter?.unit?.length > 3) ? "75%" : `${pointMargin}%`}`,
                                        ...(pointMargin > 75
                                          ? { right: "20px" }
                                          : {
                                              left:
                                                parameterValue === lowerBound
                                                  ? "10%"
                                                  : `${pointMargin}%`,
                                            }),
                                        color,
                                        // width: '100px'
                                      }}
                                      className={
                                        styles[
                                          "testCard__parameter--pointerValue"
                                        ]
                                      }
                                    >
                                      {symbolPresent ? symbolPresent : ""}
                                      {parameterValue}{" "}
                                      <span>
                                        {parameter?.unit !== "-"
                                          ? parameter?.unit
                                          : ""}
                                      </span>
                                    </p>
                                  </>
                                ) : (
                                  <p
                                    style={{
                                      marginTop: "-10px",
                                    }}
                                    className={
                                      styles[
                                        "testCard__parameter--scale--reading"
                                      ]
                                    }
                                  >
                                    <span
                                      style={{ textTransform: "uppercase" }}
                                    >
                                      {parameter?.parameter_value}
                                    </span>{" "}
                                    {!alphabetsAvailable
                                      ? /[-!@#$^&*(),.?":{}|<>]/.test(
                                          parameter?.unit
                                        )
                                        ? ""
                                        : parameter?.unit
                                      : ""}
                                  </p>
                                )}
                              </Wrapper>
                              </div>
                            )}
                            <BottomInfo testData={testData} blogData={blogData} name={parameter?.parameter_name} consultationStat={consultationStat} consultationStatus={consultationStatus}
                        setConsultationStat={setConsultationStat} bookingId={bookingId} days={days} customerId={customerId}/>
                          </GrayBorderBox>
                        )}
                      </>
                    )}
                  </>
                );
              })}
          </Wrapper>
        </div>
      )}
    </>
  );
};
// ${parameter.test_parameter__lower_bound_male} - ${parameter.test_parameter__upper_bound_male}
export default TestCardInfoHome;
