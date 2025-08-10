import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import styles from "./PrescribedTest.module.css";
import MobileTitleBar from "../../../components/mobileTitleBar/mobileTitleBar";
import PrescribedTest from "../../../components/Prescription/prescribed-tests/PrescribedTest";
import Header from "../../../components/Header";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";

// Slices
import DashboardMenu from "../../../components/Dashboard/DashboardMenu";
import { useDeviceType } from "../../../customHooks";

function PrescribedTestsHome() {
  // Handling Screen Size Change
  const [windowWidth, setWindowWidth] = useState(480);
  const deviceType = useDeviceType();

  const [id, setId] = useState("");
  const [availablePackage, setAvailablePackage] = useState();
  const [unavailablePackage, setUnavailablePackage] = useState();
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);

  useEffect(() => {
    let available = [];
    let availableId = [];
    let unavailable = [];

    if (window.screen) {
      setWindowWidth(window.screen.width);
    }

    if (typeof window !== undefined) {
      const _token = JSON.parse(localStorage.getItem("user"))?.token;

      if (router.query.prescription_id && _token) {
        axios
          .get(
            `${PrefixApi}booking/prescription/get-all-prescription-test/${router?.query?.prescription_id}`,
            {
              headers: {
                Authorization: `Token ${_token}`,
              },
            },
            setLoading(true)
          )
          .then((res) => {
            res.data.results.map((p) => {
              if (p.slug) {
                available.push(p);
                availableId.push(p.id);
              } else {
                unavailable.push(p);
              }
            });

            setAvailablePackage([...available]);
            setUnavailablePackage([...unavailable]);
          })
          .then(() => {
            setLoading(false);
          });
      }
    }
  }, [router.query, userDetails]);

  const [hisLength, setHisLength] = useState();
  useEffect(() => {
    setHisLength(window.history.length);
  }, []);

  const handleBack = () => {
    if (hisLength > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <>
      <div className={styles.prescription___header}>
        <Header />
      </div>

      {deviceType === "mobile" ? (
        <>
          <MobileTitleBar
            title={"My Prescription"}
            onBack={() => handleBack()}
          />
        </>
      ) : null}

      <div className={styles.prescription__main__section}>
        <DashboardMenu>
          <PrescribedTest
            availablePackage={availablePackage}
            unavailablePackage={unavailablePackage}
            loading={loading}
          />
        </DashboardMenu>
      </div>
    </>
  );
}

export default PrescribedTestsHome;
