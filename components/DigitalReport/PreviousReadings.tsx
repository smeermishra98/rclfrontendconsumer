import { useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import styles from "./digital.module.scss";
import Wrapper from "./Wrapper";

import ChartContainer from "../historicalTrend/chartContainer/chartContainer";

import AnalystIcon from "/assets/svg/analyst.svg";
import moment from "moment";
import ReadingsTable from "./ReadingsTable";

type Props = {
  patientId: string;
  parameterData: any;
  parameterName: string;
  isLimitsPresent: boolean;
  testUnit: string;
  alphabetsAvailable: boolean;
};

const PreviousReadings = ({
  patientId,
  parameterName,
  parameterData,
  isLimitsPresent,
  testUnit,
  alphabetsAvailable,
}: Props) => {
  const [showPreviousReadings, setShowPreviousReadings] =
    useState<boolean>(false);

  // creating a new array for parameter data to render the graph
  let updatedParameterData = [],
    lowerBounds: any[] = [],
    upperBounds: any[] = [];

  for (let i = 0; i < parameterData?.length; i++) {
    const current = parameterData[i];

    const updatedObj = {
      value: current?.parameter_value,
      is_highlighted: current?.is_highlighted,
      test_parameter_id: current?.test_parameter_id,
      parameter: current?.parameter_name,
      test_unit: current?.unit,
      upper_bound: current?.upper_bound,
      lower_bound: current?.lower_bound,
      booking_date: current?.booking_date,
    };

    updatedParameterData.push(updatedObj);
    lowerBounds.push(current?.lower_bound);
    upperBounds.push(current?.upper_bound);
  }

  const lbSet = new Set(lowerBounds);
  const ubSet = new Set(upperBounds);
  // lbSet.add("2")
  // ubSet.add("5");
  lbSet.delete("");
  lbSet.delete("-");
  ubSet.delete("");
  ubSet.delete("-");
  lowerBounds = Array.from(lbSet);
  upperBounds = Array.from(ubSet);

  const observedValData = parameterData.slice().sort((a: any, b: any) => {
    return a.booking_date.localeCompare(b.booking_date);
  }, []);

  return (
    <>
      <div
        className={styles["testCard__parameter--previous"]}
        onClick={() => setShowPreviousReadings((prev) => !prev)}
      >
        <Wrapper className={styles["testCard__parameter--previous__container"]}>
          <div>
            <div className={styles["testCard__parameter--previous__icon"]}>
              <AnalystIcon style={{ width: "100%", height: "100%" }} />
            </div>
            <p>Compare Readings</p>
          </div>
          <KeyboardArrowDownIcon
            style={{
              transform: showPreviousReadings ? "rotate(180deg)" : "",
              transition: "all .3s ease-in-out",
            }}
          />
        </Wrapper>
      </div>
      {showPreviousReadings && (
        <Wrapper
          className={styles["testCard__parameter--previousReadings"]}
          style={{ width: !isLimitsPresent ? "100%" : "" }}
        >
          {isLimitsPresent && !alphabetsAvailable ? (
            <>
              {testUnit?.trim()?.length !== 0 &&
                testUnit !== "-" &&
                upperBounds?.length === 1 &&
                lowerBounds?.length === 1 && (
                  <p className={styles["testCard__parameter--text"]}>
                    Comparison graph in {testUnit}
                  </p>
                )}
              {upperBounds?.length === 1 && lowerBounds?.length === 1 ? (
                <ChartContainer
                  patientId={patientId}
                  parameterData={updatedParameterData}
                  testName={parameterName}
                  parameterName={parameterName}
                  isSmartReport={true}
                />
              ) : (
                <>
                  <ReadingsTable parameterData={parameterData} />
                </>
              )}
            </>
          ) : (
            <>
              <div className={styles["testCard__parameter--observed"]}>
                <div className={styles["testCard__parameter--dateContainer"]}>
                  <p>Date</p>
                  <p>Observed Value</p>
                </div>
                <div className={styles["testCard__parameter--observed--value"]}>
                  {observedValData?.reverse()?.map((cur: any, index: number) => {
                    return (
                      <div key={index}>
                        <p>{moment(cur?.booking_date).format("Do MMM YYYY")}</p>
                        <p>
                          {cur?.parameter_value || "Absent"}{" "}
                          {cur?.unit &&
                          cur?.unit !== "-" &&
                          !/[A-Za-z]+/.test(cur?.parameter_value)
                            ? cur?.unit
                            : ""}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
          {}
        </Wrapper>
      )}
    </>
  );
};

export default PreviousReadings;