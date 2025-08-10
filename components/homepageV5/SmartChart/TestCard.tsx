import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";
import TestCardInfo from "../../DigitalReport/TestCardInfo";
import { getTestData } from "../../../src/slice/historicalTrendSlice";

interface IProps {
  name: string;
  patientId: string;
  testId: number;
  showAbnormalValues: boolean;
  selectedParameter: "vital" | "all";
  bookingDetails: any;
  bookingId: string;
}

const TestCard: React.FC<IProps> = ({
  name,
  patientId,
  testId,
  showAbnormalValues,
  selectedParameter,
  bookingDetails,
  bookingId,
}) => {
  const dispatch = useDispatch();
  const { userDetails } = useSelector((state: any) => state.loginPageSlice);
  const { testData, loadingTestData } = useSelector(
    (state: any) => state.historicalTrendSlice
  );
  const [parametersCount] = useState({
    normal: 0,
    abnormal: 0,
  });

  useEffect(() => {
    if (userDetails?.user?.token) {
      dispatch(
        // @ts-ignore
        getTestData({
          token: userDetails?.user?.token,
          testId,
          patientId,
          allParams: selectedParameter === "all",
          abnormal: showAbnormalValues,
          booking_id: +bookingId,
          apiCall: "mongo",
        })
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails, name, dispatch, patientId, testId]);

  console.log(testData,"testddata");
  

  //   let myData = Object.keys(testData).map(key => {
  //     return testData[key].data;
  // })

  // const mergedArray = myData.reduce((merged, obj) => {
  //   for (const key in obj) {
  //     merged.push({ [key]: obj[key] });
  //   }
  //   return merged;
  // }, []);
  // console.log(mergedArray,"Array");
  
  return (
    <>
      {loadingTestData ? (
        <div className={""}>
          <CircularProgress />
        </div>
      ) : (
        <TestCardInfo
          testData={testData.data}
          parametersCount={parametersCount}
          patientId={patientId}
          showAbnormalValues={showAbnormalValues}
          bookingDetails={bookingDetails}
          bookingId={bookingId}
        />
      )}
    </>
  );
};

export default TestCard;
