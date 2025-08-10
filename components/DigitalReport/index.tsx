import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./digital.module.scss";
import DigitalInfo from "./DigitalInfo";
// import DigitalParameters from "./DigitalParameters";
import TestCard from "./TestCard";
import MobileTitleBar from "../mobileTitleBar/mobileTitleBar";
import { TestNames } from "./types";
import { CircularProgress, Dialog } from "@mui/material";
import { getTestsList } from "../../src/slice/historicalTrendSlice";

interface IProps {
  patientId: string;
  testData: TestNames[];
  selectedMember: any;
  bookingDetails: any;
  loadingTestsList: boolean;
  bookingId: string;
  abnormal: string;
  parameter: "vital" | "all";
}

const DigitalReport: React.FC<IProps> = ({
  selectedMember,
  patientId,
  testData,
  bookingDetails,
  loadingTestsList,
  bookingId,
  abnormal,
  parameter,
}) => {

  
  const [showAbnormalValues, setShowAbnormalValues] = useState<boolean>(
    abnormal === "1"
  );
  const [openedTestCard, setOpenedTestCard] = useState<string>("");
  // @ts-ignore
  const [selectedParameter, setSelectedParameter] = useState<"all" | "vital">(
    parameter ?? "vital"
  );
  const [userAgent, setUserAgent] = useState<"Android App" | "IOS App" | "Web">(
    "Web"
  );
  const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);

  const dispatch = useDispatch<any>();

  const { userDetails } = useSelector((state: any) => state.loginPageSlice);

  const getUserAgent = (ua: any) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  // opening the first test card by default
  useEffect(() => {
    if (testData?.length > 0) {
      setOpenedTestCard(testData[0]?.name);
    }
  }, [testData]);

  // setting the user agent
  useEffect(() => {
    setUserAgent(getUserAgent(window.navigator.userAgent));
  }, []);

  // making the API calls to filter out the data based on the fitlers selected
  useEffect(() => {
    const token = userDetails?.user?.token;
    if (selectedParameter === "vital") {
      // if the selected parameter is "vital" and user has switched on the abnormal value filter
      if (token && showAbnormalValues) {
        dispatch(
          // @ts-ignore
          getTestsList({
            token,
            patientId,
            bookingId: +bookingId,
            abnormal: true,
            apiCall: "mongo",
          })
        );
      }
      // if the selected parameter is "vital" and user has switched off the abnormal value filter
      else if (token && !showAbnormalValues) {
        dispatch(
          // @ts-ignore
          getTestsList({ token, patientId, bookingId, apiCall: "mongo" })
        );
      }
    } else if (selectedParameter === "all") {
      // if the selected parameter is "all" and user has switched on the abnormal value filter
      if (token && showAbnormalValues) {
        dispatch(
          // @ts-ignore
          getTestsList({
            token,
            patientId,
            bookingId: +bookingId,
            abnormal: true,
            allParams: true,
            apiCall: "mongo",
          })
        );
      }
      // if the selected parameter is "all" and user has switched off the abnormal value filter
      else if (token && !showAbnormalValues) {
        dispatch(
          // @ts-ignore
          getTestsList({
            token,
            patientId,
            bookingId: +bookingId,
            allParams: true,
            apiCall: "mongo",
          })
        );
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAbnormalValues, userDetails, selectedParameter]);

  return (
    <>
      <div className={styles.digital}>
        {userAgent === "Web" && (
          // @ts-ignore
          <MobileTitleBar
            title={`${
              selectedMember?.first_name
                ? `${selectedMember?.first_name}'s Report`
                : "Loading..."
            } `}
            smartReport={selectedMember?.first_name ? true : false}
            style={{
              marginBottom: 0,
              boxShadow: "none",
              borderBottom: "1px solid #F5F5F5",
            }}
            infoBtnClick={() => setOpenInfoModal(true)}
          />
        )}

        <div className={styles.digital__container}>
          {/* showing the parameters options  */}
          {/* <DigitalParameters
          selectedParameter={selectedParameter}
          setSelectedParameter={setSelectedParameter}
        /> */}

          {/* showing report date and toggle switch to switch between abnormal values and normal values  */}
          <DigitalInfo
            bookingDetails={bookingDetails}
            showAbnormalValues={showAbnormalValues}
            setShowAbnormalValues={setShowAbnormalValues}
          />

          {/* rendering different test cards */}
          {loadingTestsList ? (
            <div
              className={styles["testCard__info--loading"]}
              style={{ marginTop: "10px" }}
            >
              <CircularProgress />
            </div>
          ) : testData?.length >= 1 ? (
            testData?.map((test, index) => {
              return (
                <TestCard
                  key={index}
                  testId={test.id}
                  name={test.name}
                  openedTestCard={openedTestCard}
                  setOpenedTestCard={setOpenedTestCard}
                  patientId={patientId}
                  showAbnormalValues={showAbnormalValues}
                  selectedParameter={selectedParameter}
                  bookingDetails={bookingDetails}
                  bookingId={bookingId}
                />
              );
            })
          ) : (
            <p className={styles.noData}>No data available</p>
          )}
        </div>
      </div>
      <Dialog
        classes={{ paper: styles.infoModal }}
        open={openInfoModal}
        onClose={() => setOpenInfoModal(false)}
      >
        <div className={styles.infoModal__container}>
          <p className={styles.infoModal__title}>
            Seeing a different range here than the report?
          </p>
          <p className={styles.infoModal__text}>
            The range mentioned here might differ from the report range. This is
            due to continuous updates in testing guidelines (consider the range
            published in report as the final one)
          </p>
          <button type="button" onClick={() => setOpenInfoModal(false)}>
            Okay!
          </button>
        </div>
      </Dialog>
    </>
  );
};

export default DigitalReport;
