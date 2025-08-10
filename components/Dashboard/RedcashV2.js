import React, { useState, useEffect, useRef, useCallback } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import LoginButton from "../loginButton/loginButton";
import ShimmerCard from "../shimmerCard/shimmerCard";
// import * as styles from "./Redcash.module.css";
import * as styles from "./RedcashV2.module.css";
import { getRedcashBalance } from "../../src/slice/LoginPageSlice";
import { useSelector, useDispatch } from "react-redux";
import {
  getRedCashDetail,
  selectRedcashDetails,
} from "../../src/slice/DashboardSlice";
import RedCashSvg from "../../assets/svg/red-cash-newIcon.svg";
import moment from "moment";
import { PrefixApi } from "../../src/slice/PrefixApi";
import axios from "axios";
import RedcashV2benefit from "./RedcashV2benefits";
import RupiSymbol from "../../assets/svg/rupi-symbol.svg";
import { useDeviceType } from "../../customHooks";

const RedCashBox = ({ amount, text, formatToINR }) => {
  return (
    <div className={styles["redcash__totalAndSpent--box"]}>
      <p className={styles["redcash__totalAndSpent--text"]}>{text}</p>
      <p className={styles["redcash__totalAndSpent--amount"]}>
        <RupiSymbol /> {formatToINR(+amount)}
      </p>
    </div>
  );
};

const initialData = {
  loading: false,
  error: false,
  results: [],
  links: {},
};

let limit = 10;

function Redcash() {
  const deviceType = useDeviceType();
  const dispatch = useDispatch();
  const { redCashDetails, redcashBalance } = useSelector(
    (state) => state.loginPageSlice
  );
  const data = useSelector((state) => state.loginPageSlice);
  const redcash = useSelector(selectRedcashDetails);

  const [currentRedcashBalance, setCurrentRedcashBalance] = useState(0);
  const [redCashData, setRedCashData] = useState(initialData);
  const [token, setToken] = useState("");
  const [isCrossingIntersection, setIsCrossingIntersection] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const columns = ["Description", "Earned", "Spent", "Balance"];

  const loader = useRef();

  const formatToINR = (amount) =>
    amount.toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    });

  const formatTotableCellINR = (amount) =>
    "₹" +
    amount.toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    });

  const getFirstPage = async (token) => {
    try {
      setRedCashData((prev) => {
        return { ...prev, loading: true };
      });
      const { data } = await axios.get(
        `${PrefixApi}coupon/redcashdetails/?page_size=${limit}`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      setRedCashData({
        loading: false,
        error: false,
        results: data?.results,
        links: data?.links,
      });
    } catch (err) {
      return err;
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setShowLogin(true);
    } else {
      setShowLogin(false);
    }

    if (data?.userDetails?.user) {
      const token = data?.userDetails?.user && data?.userDetails?.user?.token;
      const tokenData = {
        token,
      };
      setToken(token);
      dispatch(getRedCashDetail(tokenData));
      getFirstPage(token);
      dispatch(getRedcashBalance(tokenData));
    }
  }, [data?.userDetails]);

  useEffect(() => {
    if (redcash && redcash[0] && redcash[0]?.coins) {
      setCurrentRedcashBalance(redcash[0]?.coins);
    }
  }, [redcash]);

  const fetchNextPage = useCallback(async () => {
    if (token && !redCashData?.loading) {
      try {
        if (redCashData.links?.next) {
          setRedCashData({ ...redCashData, loading: true });
          const { data: result } = await axios.get(
            redCashData.links.next?.replace("http:", "https:"),
            {
              headers: {
                Authorization: `Token ${token}`,
              },
            }
          );
          setRedCashData({
            ...redCashData,
            loading: false,
            results: [...redCashData.results, ...result.results],
            links: result.links,
            count: result.count,
          });
        }
      } catch (e) {
        console.log("error", e);
        setRedCashData({
          ...redCashData,
          error: true,
          loading: false,
          links: {},
        });
      }
    }
  }, [redCashData, token]);

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: "0px",
      threshold: 0,
    };
    const currentLoader = loader.current;

    if (loader.current) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting) {
          setIsCrossingIntersection(true);
          fetchNextPage();
        } else {
          setIsCrossingIntersection(false);
        }
      }, option);
      observer.observe(loader.current);
      return () => {
        observer.disconnect(currentLoader);
      };
    }
  }, [fetchNextPage]);

  let runBalance = currentRedcashBalance ?? 0;

  return (
    <div className={styles.redcash__new}>
      {showLogin && (
        <LoginButton message="Please log in to view your RedCash balance" />
      )}

      {redCashData.loading ? (
        <ShimmerCard
          cardHeight={"100px"}
          cardWidth={"100%"}
          cardBorderRadius={"16px"}
          forceShimmer={true}
        />
      ) : (
        data?.userDetails?.user && (
          <div className={styles.redcash__current}>
            {!data?.userDetails?.user ? null : (
              <div className={styles.redcash__balance}>
                <div className={styles.redcash__img}>
                  <RedCashSvg className={styles["redcash__img--svg"]} />
                </div>
                <div>
                  <p className={styles.redcash__amount}>
                    {formatToINR(+currentRedcashBalance)}
                  </p>
                  <p className={styles.redcash__text}>
                    current RedCash balance
                  </p>
                </div>
              </div>
            )}
          </div>
        )
      )}

      {redcashBalance?.earned === 0 ? null : (
        <div className={styles.redcash__totalAndSpent}>
          {redCashData.loading && (
            <ShimmerCard
              cardHeight={"20px"}
              cardWidth={"100%"}
              cardBorderRadius={"16px"}
              forceShimmer={true}
            />
          )}
          {!redCashData.loading && (
            <div className={styles["redcash__totalAndSpent--container"]}>
              <RedCashBox
                amount={redcashBalance?.earned || 0}
                text="Earned"
                formatToINR={formatToINR}
              />
              <div className={styles["redcash__totalAndSpent--line"]} />
              <RedCashBox
                amount={redcashBalance?.redeemed || 0}
                text="Spent"
                formatToINR={formatToINR}
              />
            </div>
          )}
        </div>
      )}

      {redcashBalance?.earned === 0 ? <RedcashV2benefit /> : null}

      {data?.userDetails?.user && (
        <div className={styles.redcash__summary}>
          {redCashData &&
            redCashData.results &&
            redCashData.results?.length > 0 && <p>RedCash Summary</p>}

          <div className={styles["redcash__summary--table"]}>
            {redCashData.loading && (
              <ShimmerCard
                cardHeight={"50px"}
                cardWidth={"100%"}
                cardBorderRadius={"16px"}
                forceShimmer={true}
              />
            )}

            {redCashData &&
              redCashData.results &&
              redCashData.results?.length > 0 && (
                <TableContainer className={styles.redcash__tableContainer}>
                  <Table className={styles.redcash__table}>
                    <TableHead className={styles.redcash__tableHead}>
                      <TableRow className={styles.redcash__tableRow}>
                        {columns.map((column, index) => (
                          <TableCell
                            key={index}
                            className={styles.redcash__tableCell}
                            sx={{
                              borderTopLeftRadius:
                                deviceType === "desktop"
                                  ? index === 0
                                    ? "15px"
                                    : 0
                                  : null,
                              borderTopRightRadius:
                                deviceType === "desktop"
                                  ? index === columns.length - 1
                                    ? "15px"
                                    : 0
                                  : null,
                              borderBottomRightRadius:
                                deviceType === "desktop"
                                  ? index === columns.length - 1
                                    ? "15px"
                                    : 0
                                  : null,
                              borderBottomLeftRadius:
                                deviceType === "desktop"
                                  ? index === 0
                                    ? "15px"
                                    : 0
                                  : null,
                            }}
                          >
                            {column}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody className={styles.redcash__tableBody}>
                      {redCashData?.results?.map((data, index) => {
                        const tempBalance = runBalance;
                        runBalance =
                          tempBalance - data?.earn_coins + data?.redeam_coins;

                        return (
                          <TableRow
                            key={index}
                            className={styles.redcash__tableRow}
                          >
                            <TableCell
                              className={styles.redcash__tableCell}
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                backgroundColor: "#fff",
                              }}
                            >
                              <div style={{display: "flex", flexDirection: "column"}}>
                                <span style={{ fontWeight: "500" }}>
                                  Booking ID: {data?.booking?.id}
                                </span>
                                <span style={{ fontWeight: "400" }}>
                                  Date:{" "}
                                  {moment(data?.created_at).format(
                                    "Do MMM YYYY"
                                  )}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell
                              className={styles.redcash__tableCell}
                              style={{
                                verticalAlign: "top",
                                backgroundColor: "#fff",
                              }}
                            >
                              <div>
                                {formatTotableCellINR(+data?.earn_coins)}
                              </div>
                            </TableCell>
                            <TableCell
                              className={styles.redcash__tableCell}
                              style={{
                                verticalAlign: "top",
                                backgroundColor: "#fff",
                              }}
                            >
                              <div>
                                {formatTotableCellINR(+data?.redeam_coins)}
                              </div>
                            </TableCell>
                            <TableCell
                              className={styles.redcash__tableCell}
                              style={{
                                verticalAlign: "top",
                                backgroundColor: "#fff",
                              }}
                            >
                              <div>{formatTotableCellINR(tempBalance)}</div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            {redCashData.loading && isCrossingIntersection && (
              <ShimmerCard
                cardBorderRadius={"5px"}
                cardHeight={"60px"}
                cardWidth={"100%"}
                forceShimmer={true}
              />
            )}
            {redCashData &&
              redCashData.results &&
              redCashData.results?.length > 0 && (
                <div ref={loader} style={{ width: "0.1px", height: "0.1px" }} />
              )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Redcash;
