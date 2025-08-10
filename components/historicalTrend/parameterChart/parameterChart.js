import React, { useEffect, useState } from "react";
import Chart from "chart.js/auto";
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { getFormattedDate } from "../../../shared/utils";

const ParameterChart = ({ id, parameterData }) => {

  const [chartObj, setChartObj] = useState(null);

  const createChart = () => {

    let length = parameterData.length;
    // let upperBound = (parameterData[length - 1].gender === 'male' || parameterData[length - 1].gender === 'Male')
    //   ? parameterData[length - 1].test_parameter__upper_bound_male
    //   : parameterData[length - 1].test_parameter__upper_bound_female;
    // let lowerBound = (parameterData[length - 1].gender === 'male' || parameterData[length - 1].gender === 'Male')
    //   ? parameterData[length - 1].test_parameter__lower_bound_male
    //   : parameterData[length - 1].test_parameter__lower_bound_female;
    let upperBound = parseFloat(parameterData[length - 1]?.upper_bound);
    let lowerBound = parseFloat(parameterData[length - 1]?.lower_bound);

    const dateArr = parameterData.map((ele) => getFormattedDate(new Date(ele.booking_date)));
    const valArr = parameterData.map((ele) => {
      if(/(<|<=|>|>=)/.test(ele?.value)) {
        return ele?.value?.match(/(<|<=|>|>=)\s?(\d+)/)[2];
      } else if (Number.isNaN(parseFloat(ele.value))) {
        return 0;
      } else {
        return parseFloat(ele.value);
      }
    });

    // const stepSize = (Math.round(((upperBound - lowerBound) / 5) * 10) / 10);
    // const yAxisMaxi = (Math.round((Math.max(...valArr) + stepSize) * 10) / 10);
    // const yAxisMini = (Math.round((Math.min(...valArr) - stepSize) * 10) / 10);

    let yAxisMaxi = "";
    let yAxisMini = "";
    let stepSize = "";

    if (valArr.length === 1) {
      if (valArr[0] >= upperBound) {
        yAxisMaxi = Math.max(upperBound, (valArr[0] + (0.2 * (valArr[0] - lowerBound))));
        yAxisMini = lowerBound;
      } else if (valArr[0] <= lowerBound) {
        yAxisMaxi = upperBound
        yAxisMini = Math.min(lowerBound, (valArr[0] - (0.2 * (upperBound - valArr[0]))));
      } else {
        if (((upperBound - valArr[0]) < (valArr[0] - lowerBound)) ?? 0) {
          yAxisMaxi = upperBound + (upperBound - lowerBound)   //Math.round((valArr[0] + (upperBound - lowerBound)) * 10) / 10;  //upperBound * 1.2 ?? 
          yAxisMini = lowerBound   //Math.round((valArr[0] - (upperBound - lowerBound)) * 10) / 10;  //lowerBound * 0.8 ?? 
        } else {
          yAxisMaxi = upperBound    //Math.round((valArr[0] + (upperBound - lowerBound)) * 10) / 10;  //upperBound * 1.2 ?? 
          yAxisMini = lowerBound - (upperBound - lowerBound)   //Math.round((valArr[0] - (upperBound - lowerBound)) * 10) / 10;  //lowerBound * 0.8 ?? 
        }


      }
    } else {
      const valuesRange = Math.max(...valArr) - Math.min(...valArr)
      yAxisMaxi = Math.max(...valArr) + (0.2 * valuesRange);
      yAxisMini = Math.min(...valArr) - (0.2 * valuesRange);
      if (yAxisMaxi - yAxisMini < 1) {
        yAxisMaxi += 0.5;
        yAxisMini -= 0.5;
      }
    }
    stepSize = (Math.round(((yAxisMaxi - yAxisMini) / 5) * 10) / 10);
    const ctx = document.getElementById(id);

    const bgColorPlugin = {
      id: id + "bgColor",
      beforeDraw(chart, args, options) {
        const {
          ctx,
          chartArea: { left, top, right, bottom },
          scales: { x, y },
        } = chart;

        const upperLimit = y.getPixelForValue(upperBound);
        const lowerLimit = y.getPixelForValue(lowerBound);


        ctx.save();
        // ABOVE SAFE LIMIT (RED)
        if (top < upperLimit) {
          ctx.fillStyle = "#E26B7FAA";
          ctx.fillRect(left, top, right, Math.min(bottom, upperLimit) - top);
        }

        // WITHIN SAFE LIMIT (GREEN)
        if (!(lowerLimit < top || upperLimit > bottom)) {
          ctx.fillStyle = "#69D691A0";
          // ctx.fillRect(left, upperLimit, right, lowerLimit - upperLimit);
          ctx.fillRect(left, Math.max(upperLimit, top), right, Math.min(lowerLimit, bottom) - Math.max(upperLimit, top));
        }

        // BELOW SAFE LIMIT (RED)
        if (bottom > lowerLimit) {
          ctx.fillStyle = "#E26B7FAA";
          ctx.fillRect(left, Math.max(top, lowerLimit), right, bottom - Math.max(top, lowerLimit));
        }
        ctx.restore();
      },
    };

    if (!chartObj) {
      const tmpChartObj = new Chart(ctx, {
        type: "line",
        plugins: [bgColorPlugin, ChartDataLabels],
        data: {
          labels: [null, ...dateArr, null],
          datasets: [
            {
              label: "",
              data: [null, ...valArr, null],
              borderWidth: 2,
              borderColor: "#0E3F6C",
              backgroundColor: "white",
            },
          ],
        },
        options: {
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              // intersect: false,
              enabled: false,
            },
            datalabels: {
              color: '#2E2E2E',
              align: function (context) {

                var index = context.dataIndex;
                var value = context.dataset.data[index];
                var prevValue = context.dataset.data[index - 1];
                var nextValue = context.dataset.data[index + 1];

                if (index === 0 || index === context.dataset.data.length - 1)
                  return 'top'
                if (index === 1 || index === context.dataset.data.length - 2)
                  return 'top'
                if (value >= prevValue && value >= nextValue)
                  return 'top'   //top
                if (value <= prevValue && value <= nextValue)
                  return 'bottom' //bottom
                if (value > prevValue && value < nextValue)
                  return 225 //'bottom'
                if (value < prevValue && value > nextValue)
                  return 315 //'top'
                return 'top'
              },
              formatter: function (value, context) {
                return "( " + value + " ) "
              },
              font: {
                family: "Jost",
                weight: 500,
                style: "normal",
              },
              offset: 0,
              padding: 4,
            },
          },
          // layout: {
          //   padding: {
          //     left: 10,
          //     right: 10,
          //   },
          //   // autoPadding : true,
          // },
          scales: {
            y: {
              min: yAxisMini,
              max: yAxisMaxi,
              ticks: {
                // stepSize: stepSize,
              },
              // offset: true,
            },
            x: {
              // offset: true,
              ticks: {
                minRotation: 22.5,
                maxRotation: 45,
                // autoSkipPadding : 10,
                // autoSkip : true,
              }
            }
          }
        },
      });
      setChartObj({ ...tmpChartObj })
    }
  };

  useEffect(() => {
    createChart();
    return () => {
      chartObj && chartObj.destroy();
    };
  }, []);


  return (
    <>
      <canvas id={id} ></canvas>
    </>
  );
};

export default ParameterChart;