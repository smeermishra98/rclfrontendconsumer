import React, { useState, useEffect } from "react";
import styles from "./TestsResults.module.scss";
import ProductCard from "../ProductCardSearch/ProductCard";
import { CircularProgress } from "@mui/material";
import { FaChevronDown } from "react-icons/fa";
import { useRouter } from "next/router";

const TestsResults = ({ testsList, setTestPageCount, loading, deviceType }) => {
  const { next, results } = testsList;
  const router = useRouter();

  useEffect(() => {
    if (deviceType === "mobile") {
      if (results.length < 2 || results.length > 6) {
        setCount(results?.length);
      } else {
        setCount(2);
      }
    } else {
      if (results.length < 4 || results.length > 6) {
        setCount(results?.length);
      } else {
        setCount(4);
      }
    }
  }, [results?.length, deviceType]);

  const [count, setCount] = useState(0);

  const showMoreButtonCLick = () => {
    if (deviceType === "mobile" && count === 2) {
      setCount(6);
    } else {
      setTestPageCount((prev) => prev + 1);
    }
  };

  //----------------------------------------------event----------------------------------
  const showMoreClickEvent = () => {
    if (window?.dataLayer) {
      window?.gtag("event", "rcl_search_listing_tests_show_more_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

      window?.Moengage?.track_event("rcl_search_listing_tests_show_more_click", {
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });
    }
  }

  return (
    <div className={styles.testsResults}>
      <div className={styles.testsResults__heading}>
        <span>
          {/* Found {testsList?.count} test{" "}
          {testsList?.count === 1 ? "result" : "results"} */}
          Search results for
          <i>&quot;{testsList?.searchValue}&quot;</i> - tests
        </span>
      </div>

      <div className={styles.testsResults__productCards}>
        {results?.length > 0 &&
          results?.slice(0, count).map((pack, index) => {
            return <ProductCard details={pack} key={index} />;
          })}
      </div>

      {next === null && count !== testsList?.count && (
        <div className={styles.show__more__btn}>
          {!loading ? (
            <button
              onClick={() => {
                setCount(testsList?.count);
                showMoreClickEvent();
              }}
            >
              Show More
              <span>
                <FaChevronDown color="#0e3f6c" />
              </span>
            </button>
          ) : (
            <>
              <CircularProgress
                style={{ cursor: "pointer", color: "#0e3f6c" }}
                thickness={7}
                size="22px"
              />
            </>
          )}
        </div>
      )}

      {next && (
        <div className={styles.show__more__btn}>
          {!loading ? (
            <button onClick={() =>{showMoreClickEvent(), showMoreButtonCLick()}}>
              Show More
              <span>
                <FaChevronDown color="#0e3f6c" />
              </span>
            </button>
          ) : (
            <>
              <CircularProgress
                style={{ cursor: "pointer", color: "#0e3f6c" }}
                thickness={7}
                size="22px"
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default TestsResults;
