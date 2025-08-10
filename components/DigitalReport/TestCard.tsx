import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import styles from "./digital.module.scss";
import Wrapper from "./Wrapper";
import TestCardInfo from "./TestCardInfo";
import { getTestData } from "../../src/slice/historicalTrendSlice";
import CircularProgress from "@mui/material/CircularProgress";

interface IProps {
  name: string;
  openedTestCard: string;
  setOpenedTestCard: React.Dispatch<React.SetStateAction<string>>;
  patientId: string;
  testId: number;
  showAbnormalValues: boolean;
  selectedParameter: "vital" | "all";
  bookingDetails: any;
  bookingId: string;
}

const TestCard: React.FC<IProps> = ({
  name,
  openedTestCard,
  setOpenedTestCard,
  patientId,
  testId,
  showAbnormalValues,
  selectedParameter,
  bookingDetails,
  bookingId
}) => {
  const dispatch = useDispatch();

  const [parametersCount, setParametersCount] = useState({
    normal: 0,
    abnormal: 0,
  });

  const { userDetails } = useSelector((state: any) => state.loginPageSlice);
  const { testData, loadingTestData } = useSelector(
    (state: any) => state.historicalTrendSlice
  );

  // get individual test details
  useEffect(() => {
    if (userDetails?.user?.token && openedTestCard === name) {
      dispatch(
        // @ts-ignore
        getTestData({
          token: userDetails?.user?.token,
          testId,
          patientId,
          allParams: selectedParameter === "all",
          abnormal: showAbnormalValues,
          booking_id: +bookingId,
          apiCall: 'mongo'
        })
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails, openedTestCard, name, dispatch, patientId, testId]);

  // getting the normal and the abnormal parametes count
  useEffect(() => {
    const testDataKeys = Object.keys(testData);

    if (openedTestCard === name && testDataKeys?.length > 0) {
      const testCardData = testData[`${patientId}_${testId}`]?.data;

      // getting the test names
      if (testCardData) {
        const testNames = Object.keys(testCardData);

        for (let i = 0; i < testNames.length; i++) {
          // selecting current test
          const currentTest = testNames[i];

          

          // getting the current test data which will be an array of objects
          let currentTestData = testCardData[currentTest];
          // currentTestData = currentTestData[currentTestData.length - 1];

          let bookingIdTestData: any = [];

          for(let j=0; j<currentTestData?.length; j++) {
            if(currentTestData[j].booking_id === +bookingId) {
              bookingIdTestData = currentTestData[j];
            }
          }

          
          // console.log("currentTest", currentTestData)

          // is_highlighted = false => normal and vice-versa

          if(bookingIdTestData?.is_highlighted === false && bookingIdTestData?.parameter_value?.toLowerCase() !== "head") {
            setParametersCount((previousCounts) => {
              return {
                ...previousCounts,
                normal: previousCounts?.normal + 1,
              };
            });
          } else if (bookingIdTestData?.is_highlighted === true && bookingIdTestData?.parameter_value?.toLowerCase() !== "head") {
            setParametersCount((previousCounts) => {
              return {
                ...previousCounts,
                abnormal: previousCounts?.abnormal + 1,
              };
            });
          }
        }
      }
    }

    // resetting the count once the component unmounts
    return () => {
      setParametersCount({ normal: 0, abnormal: 0 });
    };
  }, [openedTestCard, name, testData, patientId, testId, loadingTestData]);

  return (
    <div className={styles.testCard}>
      <Wrapper
        onClick={() => setOpenedTestCard((prev) => (prev === name ? "" : name))}
        className={styles.testCard__name}
      >
        <h2>{name}</h2>
        <KeyboardArrowDownIcon
          style={{ transform: openedTestCard === name ? "rotate(180deg)" : "" }}
        />
      </Wrapper>
      {openedTestCard === name && (
        <>
          {loadingTestData ? (
            <div className={styles["testCard__info--loading"]}>
              <CircularProgress />
            </div>
          ) : (
            <TestCardInfo
              testData={testData[`${patientId}_${testId}`]?.data}
              parametersCount={parametersCount}
              patientId={patientId}
              showAbnormalValues={showAbnormalValues}
              bookingDetails={bookingDetails}
              bookingId={bookingId}
            />
          )}
        </>
      )}
    </div>
  );
};

export default TestCard;
