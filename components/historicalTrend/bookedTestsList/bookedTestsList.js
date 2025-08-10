import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import RemoveCircleRoundedIcon from '@mui/icons-material/RemoveCircleRounded';
import { getTestsList } from "../../../src/slice/historicalTrendSlice";
import { Divider } from "@mui/material";
import TestHistory from "../testHistory/testHistory"
import DataNotAvailable from "../noData/noData";
import BarGraphIcon from "../../../assets/svg/bar-graph.svg"
import styles from "./bookedTestsList.module.css"
import styles2 from "../patientsList/patientsList.module.css"

const BookedTestsList = ({ selectedPatientId }) => {
  const dispatch = useDispatch();
  const [showTestIdParameters, setShowTestIdParameters] = useState("");

  const testsList = useSelector(
    (state) => state.historicalTrendSlice.testsList
  );
  const loading = useSelector((state) => state.historicalTrendSlice.loadingTestsList);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user.token;
    if (token) {
      dispatch(getTestsList({ token: token, patientId: selectedPatientId }))
    }
  }, [])

  const handleTestClick = (e, eleId, id) => {
    // if (showTestIdParameters[id] === true) {
    //   showDetailsObj[id] = false;
    // } else {
    //   showDetailsObj[id] = true;
    // }
    if (showTestIdParameters === id)
      setShowTestIdParameters("");
    else {
      setShowTestIdParameters(id);
    }
  }

  return (
    <div className={styles.testsContainer}>
      {loading ? (
        <CircularProgress className={styles2.loading} />
      ) : (
        testsList.length ? (
          testsList.map((test) => {
            return (
              <div
                key={test.id}
                className={styles.testContainer}
                id={selectedPatientId + "-" + test.id}
              >
                <div className={showTestIdParameters === test.id ? styles.testBarSticky : ""}>
                  <div
                    id={test.name + test.id}
                    className={`${styles.testBar} ${""}`}
                    onClick={(e) => handleTestClick(e, test.name + test.id, test.id)
                    }
                  >
                    <BarGraphIcon className={styles.barLogo} />
                    <span
                      className={`${styles.testName} ${showTestIdParameters === test.id ? styles.openState : ""}`}
                    >
                      {test.name}
                      {/* &nbsp;&nbsp;{"(" + test.parameter + " Parameters)"} */}
                    </span>
                    {showTestIdParameters !== test.id
                      ? < AddCircleRoundedIcon className={styles.toggleState} />
                      : < RemoveCircleRoundedIcon className={`${styles.toggleState} ${styles.openState}`} />
                    }
                  </div>
                  {showTestIdParameters === test.id && <Divider className={styles.horizontalBar} />}
                </div>
                {showTestIdParameters === test.id &&
                  <TestHistory selectedPatientId={selectedPatientId} testId={test.id} testName={test.name} />
                }
              </div>
            );
          })
        ) : (
          <DataNotAvailable />
        )
      )}
    </div>
  )
}

export default BookedTestsList;