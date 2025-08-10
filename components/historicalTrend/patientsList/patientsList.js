import React, { useEffect } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useDispatch, useSelector } from "react-redux";
import DataNotAvailable from "../noData/noData";
import { getPatientsList } from "../../../src/slice/historicalTrendSlice";
import { useRouter } from "next/router";
import Loader from "../../Loader/Loader";

import styles from "./patientsList.module.css";

const PatientsList = ({ setSelectedPatientId }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const patientsList = useSelector(
    (state) => state.historicalTrendSlice.patientsList
  );
  const loading = useSelector((state) => state.historicalTrendSlice.loadingPatientsList);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user && user.token;
    if (token && !patientsList.length) {
      dispatch(getPatientsList({ token: token }));
    }
  }, []);

  const handlePatientClick = (id) => {

    setSelectedPatientId(id);
    router.push({
      pathname: router.pathname,
      hash: 'tests',
    })
    // window.location.hash = "tests"
  };

  return (
    <div className={styles.patientsContainer}>
      {loading ? (
        <Loader />
      ) : (
        patientsList.length ? (
          patientsList.map((patient) => {
            return (
              <div
                key={patient.id}
                className={styles.patientBar}
                onClick={() => handlePatientClick(patient.id)}
              >
                <div className={styles.patientNameUpdate}>
                  <span className={styles.patientName}>
                    {patient.display_name}
                  </span>
                  {/* <span className={styles.patientLastUpdate}> FOR LAST UPDATE  </span> */}
                </div>
                <ArrowForwardIosIcon className={styles.forwardArrow} />
              </div>
            );
          })
        ) : (
          <DataNotAvailable />
        )
      )}
    </div>
  );
};

export default PatientsList;
