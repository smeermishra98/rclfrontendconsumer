import React, { useEffect, useState } from "react";
import styles from "./patientHistory.module.css";
import { BiChevronLeft } from "react-icons/bi";
import PatientsList from "../../../components/historicalTrend/patientsList/patientsList";
import BookedTestsList from "../../../components/historicalTrend/bookedTestsList/bookedTestsList";
import DesktopHeader from "../../../components/headerV2/headerV2";
import Footer from "../../../components/Footer";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import LoginButton from "../../../components/loginButton/loginButton";

const HistoricalTrends = ({ query }) => {
  const router = useRouter();
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [isMobile, setIsMobile] = useState(true);
  const [login, setLogin] = useState(true);
  const [userAgent, setUserAgent] = useState("");

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  // const user = userDetails?.user ?? {};

  function hashChangePatientsTestsToggle() {
    let hash = window.location.hash;

    if (!hash) {
      setSelectedPatientId("");
    }
  }

  useEffect(() => {
    window.screen.width > 780 && setIsMobile(false);

    const user = JSON.parse(localStorage.getItem("user"));
    const token = user && user.token;
    !token && setLogin(false);

    window.addEventListener("hashchange", hashChangePatientsTestsToggle);

    return () =>
      window.removeEventListener("hashchange", hashChangePatientsTestsToggle);
  }, []);

  useEffect(() => {
    if (!login && userDetails?.user?.token) {
      setLogin(true);
    }
  }, [userDetails]);

  const handleBackClick = () => {
    // if (window.location.hash === "#tests") {
    //   setSelectedPatientId("");
    //   window.location.hash = "";
    // } else {
    //   // window.showProfileDrawer = true;
    //     router.back();
    // }
    router.back();
  };

  useEffect(() => {
    if (typeof window !== undefined) {
      setUserAgent(getUserAgent(window.navigator.userAgent));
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

  // useEffect(() => {

  //   window.location.hash === "" && setSelectedPatientId("");
  // })

  return (
    <>
      {!isMobile && <DesktopHeader />}
      <div className={styles.container}>
        {isMobile && userAgent === "Web" && (
          <div className={styles.topNav}>
            <BiChevronLeft
              className={styles.backArrow}
              onClick={handleBackClick}
            />
            Historical Trend
          </div>
        )}
        {!login ? (
          <LoginButton
            message={"Please Log In To View Your Historical Health Trends"}
          />
        ) : !selectedPatientId ? (
          <PatientsList setSelectedPatientId={setSelectedPatientId} />
        ) : (
          <BookedTestsList selectedPatientId={selectedPatientId} />
        )}
      </div>
      {!isMobile && <Footer />}
    </>
  );
};

export default HistoricalTrends;

export async function getServerSideProps(context) {
  return {
    props: {
      query: context.query,
    }, // will be passed to the page component as props
  };
}
