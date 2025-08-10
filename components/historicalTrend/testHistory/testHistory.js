import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getTestData } from "../../../src/slice/historicalTrendSlice"
import CircularProgress from "@mui/material/CircularProgress";
import ChartContainer from "../chartContainer/chartContainer"
import TextValue from "../parameterTextValue/parameterTextValue";
import styles from "./testHistory.module.css"

const TestHistory = ({ selectedPatientId, testId, testName }) => {


  const dispatch = useDispatch()

  const testData = useSelector((state) => state.historicalTrendSlice.testData);
  const loading = useSelector((state) => state.historicalTrendSlice.loadingTestData);


  const isElementInViewport = (el) => {
    var rect = el.getBoundingClientRect();

    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && /* or $(window).height() */
      rect.right <= (window.innerWidth || document.documentElement.clientWidth) /* or $(window).width() */
    );
  }

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user.token;
    if (token && !testData[`${selectedPatientId}_${testId}`] && !loading) {
      dispatch(getTestData({ token: token, testId: testId, patientId: selectedPatientId }))
    }
  }, [])

  useEffect(() => {
    if (loading === false) {
      let el = document.getElementById(selectedPatientId + "-" + testId)
      if (!isElementInViewport(el)) {
        var rect = el.getBoundingClientRect();
        if (rect.top < 60) {
          window.scrollBy({
            top: rect.top - 50,
            left: 0,
            behavior: "smooth"
          })
        }
      }
    }
  }, [loading])

  let parametersData = [];
  if (testData[`${selectedPatientId}_${testId}`]) {
    for (const key in testData[`${selectedPatientId}_${testId}`].data) {
      parametersData.push({ name: key, data: testData[`${selectedPatientId}_${testId}`].data[key] });
    }
  }

  const isValidNumber = (num) => {
    if (num === "" || num === null || Number.isNaN(Number(num)))
      return false;
    return true;
  }

  const getParameterDataDisplayType = (parameterData) => {
    if (parameterData.every((data) => isValidNumber(data.value))) {

      let sortedParamData = parameterData.slice().sort((a, b) => {
        return a.booking_date.localeCompare(b.booking_date);
      }, []);

      if (sortedParamData.length) {
        let lastData = sortedParamData[sortedParamData.length - 1];
        if ((lastData["gender"] === "male" || lastData["gender"] === "Male")
          && isValidNumber(lastData['test_parameter__lower_bound_male'])
          && isValidNumber(lastData['test_parameter__upper_bound_male'])
        )
          return "chart"
        else if ((lastData["gender"] === "female" || lastData["gender"] === "Female")
          && isValidNumber(lastData['test_parameter__lower_bound_female'])
          && isValidNumber(lastData['test_parameter__upper_bound_female'])
        )
          return "chart"
      }
      return "textValue"
    }
    if (parameterData.every((data) => data?.value?.match(/(positive)|(negative)/i)))
      return "binary"
    return "textValue"
  }



  return (
    <div className={styles.chartsContainer}>
      {(loading && !parametersData.length)
        ? <CircularProgress />
        : parametersData.map((parameter, index) => {
          let dataDisplayType = getParameterDataDisplayType(parameter.data)
          if (dataDisplayType === "chart")
            return (
              <ChartContainer
                key={testName + "-" + parameter.name + "-" + index}
                testName={testName}
                patientId={selectedPatientId}
                parameterName={parameter.name}
                parameterData={parameter.data}
              />
            )
          // if (dataDisplayType === "binary")
          //   return (
          //     <PositiveNegative
          //       key={testName + "-" + parameter.name + "-" + index}
          //       testName={testName}
          //       parameterName={parameter.name}
          //       parameterData={parameter.data}
          //     />
          //   )
          return (
            <TextValue
              key={testName + "-" + parameter.name + "-" + index}
              testName={testName}
              parameterName={parameter.name}
              parameterData={parameter.data}
            />
          )
        })
      }
      {/* {
        dateChart && dateChart.length ? <>
          {
            dateChart.map((tests, index) => {

              return <ChartContainer dateChart={dateChart} id={index} tests={tests} />
            })
          }a
        </> : null
      } */}
    </div>
  )
}

export default TestHistory;