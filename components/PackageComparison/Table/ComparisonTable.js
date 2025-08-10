import React, { useState, useEffect, useRef } from "react";
import styles from "./ComparisonTable.module.css";
import { BsFillInfoCircleFill } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { Modal } from "@mui/material";
import InfoModal from "../InfoModal/InfoModal";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import axios from "axios";
import { PrefixApi, PrefixApiBeta } from "../../../src/slice/PrefixApi";
import { useCart } from "../../../src/providers/cart";
import Image from "next/image";
import CheckIcon from "../../../assets/svg/check.svg";
import UnCheckIcon from "../../../assets/svg/uncheck.svg";
import TickIcon from "../../../assets/svg/tickSquare.svg";
import CrossIcon from "../../../assets/svg/CloseSquare.svg";
import CrossIcon2 from "../../../assets/svg/cross_modal.svg";
import DownArrow from "../../../assets/svg/down_arr.svg";


function Table({
  userAgent
}) {
  const [showInfo, setShowInfo] = useState(false);
  const [allParameters, setAllParameters] = useState([]);
  const [parmasInPackage, setParmasInPackage] = useState([]);
  const [showDifferences, setShowDifferences] = useState(false);
  const [toggle, setToggle] = useState();
  const [packages, setPackages] = useState([]);
  const [packParameters, setPackParameters] = useState([]);
  const [showScroll, setShowScroll] = useState(true);
  const [packageEffectivesnessData, setPackageEffectivesnessData] = useState(
    []
  );
  const [includedTestsData, setIncludedTestsData] = useState({
    name: "",
    data: []
  });
  const thirdCell = useRef(null);

  const { addPackageToCart, cart } = useCart();

  const router = useRouter();
  const city = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    router?.query.codes &&
      axios
        .get(
          `${PrefixApiBeta}core/packages/data?codes=${router?.query.codes}&city=${city}`
        )
        .then(async (res) => {
          let packageQueryArr = router?.query?.codes?.split(",");
          let firstEl = [...res.data.results]?.find(
            (el) => el?.code === packageQueryArr[0]
          );
          let dataSet = new Set();
          dataSet.add(firstEl);
          res.data.results?.map((item) => {
            dataSet.add(item);
          });
          let finalArray = Array.from(dataSet);

          setPackages([...finalArray]);

          //GA EVENT
          let pckgNames = [];
          res.data.results?.map((item) => {
            pckgNames.push(item?.name);
          });

          gtag("event", "compare_page", {
            items: pckgNames,
          });

          //GA EVENT END

          let tmpPackageEffectivesnessData = [];
          let packageEffectivesnessKeys = [];
          finalArray?.forEach((pack) => {
            let packageEffectivesness = pack?.effectiveness ?? {};
            for (const key in packageEffectivesness) {
              if (!packageEffectivesnessKeys.includes(key)) {
                packageEffectivesnessKeys.push(key);
                tmpPackageEffectivesnessData.push({
                  parameter: key,
                  values: [],
                });
              }
            }
          });

          finalArray?.forEach((pack) => {
            let packageEffectivesness = pack?.effectiveness ?? {};
            packageEffectivesnessKeys.forEach((key, idx) => {
              tmpPackageEffectivesnessData[idx].values.push(
                packageEffectivesness[key] ?? 0
              );
            });
          });

          setPackageEffectivesnessData([...tmpPackageEffectivesnessData]);

          let arr = [];

          for (let i = 0; i < finalArray.length; i++) {
            const element = finalArray[i];

            await axios
              .get(`${PrefixApi}package/pack-parameter/${element?.id}/`)
              .then((res) => {
                arr.push(res.data.results);
              });
          }

          setPackParameters([...arr]);
        });
  }, [router?.query.codes]);

  useEffect(() => {
    let arr = [];

    for (let i = 0; i < packParameters.length; i++) {
      arr.push(new Set(packParameters[i].map((x) => x.id)));
    }

    let sortedParams = packParameters.flat().reduce((accumulator, current) => {
      let param = accumulator.find((item) => item.id === current.id);
      if (!param) {
        accumulator.push({ ...current, presentIn: 1 });
      } else {
        param.presentIn += 1;
      }
      return accumulator;
    }, []);

    if (showDifferences) {
      setAllParameters([
        ...sortedParams?.filter((item) => item.presentIn !== packages.length),
      ]);
    } else {
      setAllParameters([...sortedParams]);
    }

    setParmasInPackage(arr);
  }, [packParameters, showDifferences]);

  useEffect(() => {
    let elements = [...document.querySelectorAll("#mono_cell")];

    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      el.style.width = `${100 / (packages?.length + 1)}%`;
    }
  }, []);

  useEffect(() => {
    let observer = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting === true) setShowScroll(false);
      },
      { threshold: [1] }
    );

    if (thirdCell.current) {
      observer.observe(thirdCell?.current);
    }
  }, [thirdCell.current]);

  function bookButtonHandler(details) {
    let arr = [];

    if (userAgent === "Web") {
      for (let i = 0; i < cart.length; i++) {
        const element = cart[i];
        arr.push(element?.product.package.id);
      }

      if (arr?.includes(details.id)) {
        router.push("/checkout");
      } else {
        addPackageToCart(details, false);
        router.push("/checkout");
      }
    } else {
      window?.MyJSClient?.onBookPackage(details?.id);
    }
  }

  function renderIndicators(count) {
    let res = [];

    [...Array(5)]?.map((item, index) => {
      if (index + 1 === count || index + 1 < count) {
        res.push(
          <div className={styles.radio__wrap}>
            <CheckIcon
              style={{
                height: "100%",
                width: "100%",
              }}
            />
          </div>
        );
      } else {
        res.push(
          <div className={styles.radio_uncheck}>
            <UnCheckIcon
              style={{
                height: "100%",
                width: "100%",
              }}
            />
          </div>
        );
      }

      // <input
      //   type="radio"
      //   key={index}
      //   checked={index + 1 === count || index + 1 < count ? true : false}
      //   onChange={() => {
      //     return;
      //   }}
      // />;
    });
    return res;
  }

  return router?.query?.codes ? (
    <>
      <div className={styles.table__wrapper} id="table__wrapper"
        style={userAgent === "Android App" ? { marginTop: 0 } : {}}
      >
        <table className={styles.table__container} id="table">
          <thead className={styles.table__head}>
            <tr>
              {/* <th id="mono_cell" className={styles.mono__cell}>
                <h4>Package Parameters</h4>
              </th> */}
              {packages?.map((pack, index) => (
                <th
                  id="mono_cell"
                  className={styles.mono__cell}
                  key={index}
                  name={index === 1 ? "third-cell" : ""}
                  ref={index === 1 ? thirdCell : null}
                >
                  <div>
                    <p>{pack?.name}</p>
                    <div className={styles.mono__cell__price}>
                      <p>₹{pack?.package_city_prices?.offer_price}</p>
                      {pack?.package_city_prices?.offer_price!==pack?.package_city_prices?.package_price && <p>₹{pack?.package_city_prices?.package_price}</p>}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.table__body}>
            {/* <tr>
              <th valign="top">
                <h4 className={styles.title}>Description</h4>
              </th>
              {packages?.map((pack) => (
                <>
                  <td valign="top">
                    <p>{pack?.description}</p>
                  </td>
                </>
              ))}
            </tr> */}
            {/* <tr className={styles.table_row_title}>
              <td colSpan={packages?.length}>Price</td>
            </tr>
            <tr className={styles.package_row_info}>
              <th valign="top">
                <h4 className={styles.title}>Price</h4>
              </th>
              {packages?.map((pack, index) => (
                <td key={index}>
                  <div className={styles.package__price}>
                    <p>₹{pack?.package_city_prices?.offer_price}</p>
                    <p>₹{pack?.package_city_prices?.package_price}</p>
                    <button onClick={() => bookButtonHandler(pack)}>
                      Book
                    </button>
                  </div>
                </td>
              ))}
            </tr> */}
            <tr className={styles.table_row_title}>
              <td colSpan={packages?.length}>Parameters INCLUDED</td>
            </tr>
            <tr className={styles.package_row_info}>
              {/* <th valign="top">
                <h4 className={styles.title}>
                  Parameters /<br />
                  Total Tests
                </h4>
              </th> */}
              {packages?.map((pack, index) => (
                <td className={styles.package_parameters} key={index}>
                  <p>{pack?.parameter}</p>
                </td>
              ))}
            </tr>
            {/* <tr>
              <th valign="top">
                <h4 className={styles.title}>Get Reports in</h4>
              </th>
              {packages?.map((pack, index) => (
                <td key={index}>
                  <p>{pack?.tat_time ?? pack?.package_city_prices?.tat_time}</p>
                </td>
              ))}
            </tr> */}

            {/* <tr className={styles.vitals__div}>
              <th colSpan={1}>
                <div className={styles.vitals_title__text}>
                  <h4>Package Effectiveness </h4>
                  <div
                    className={styles.info__icon}
                    onClick={() => setShowInfo(!showInfo)}
                  >
                    <BsFillInfoCircleFill />
                  </div>
                </div>
              </th>
              {packages.map((item, index) => (
                <td key={index}></td>
              ))}
            </tr> */}

            {/* {packageEffectivesnessData?.map((item, index) => (
              <tr className={styles.vitals__div} key={index}>
                <th valign="top">
                  <h4 className={styles.title}>{item?.parameter}</h4>
                </th>

                {item?.values?.map((el, index) => (
                  <td key={index}>
                    <div className={styles.vital__indicators}>
                      {renderIndicators(el)}
                    </div>
                  </td>
                ))}
              </tr>
            ))} */}

            <tr>
              <th colSpan={packages?.length} className={styles.included__test__wrapper}>
                <div className={styles.included__test__text}>
                  <h4>Included Tests</h4>

                  <div className={styles.differences__check}>
                    <input
                      type="checkbox"
                      name=""
                      id="differences"
                      onChange={() => {
                        setShowDifferences(!showDifferences);
                        setToggle();
                      }}
                    />
                    <label htmlFor="differences">Show only differences </label>
                  </div>
                </div>
              </th>
            </tr>
            {allParameters?.map((item, index) => (
              <>
                <tr className={`${styles.table_row_title} ${styles.table_row_greyTitle}`}>
                  <td
                    colSpan={packages?.length}
                  >
                    <p onClick={() => setIncludedTestsData({
                      name: item?.name,
                      data: item?.package_details
                    })} >{item?.name} ({item?.package_details?.length})
                      <span>
                        <DownArrow style={{ width: "100%", height: '100%' }} />
                      </span>
                    </p>
                  </td>
                </tr>
                <tr key={index} className={styles.package_row_info}>
                  {/* <th>
                    <div
                      className={styles.parameter__accordion}
                      onClick={() => {
                        if (toggle === index) {
                          setToggle();
                        } else {
                          setToggle(index);
                        }
                      }}
                    >
                      <div className={styles.item__name}>
                        <p>
                          {item?.name} {`(${item.package_details?.length})`}{" "}
                          <span>
                            {toggle !== index ? (
                              <>
                                <FaChevronDown />
                              </>
                            ) : (
                              <>
                                <FaChevronUp />
                              </>
                            )}
                          </span>
                        </p>

                        {toggle === index && (
                          <ul>
                            {item?.package_details?.map((item, index) => (
                              <li key={index}>{item?.name}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </th> */}
                  {parmasInPackage?.map((pack, index) => (
                    <>
                      <td key={index} className={styles.package_test_included}>
                        {pack?.has(item.id) ? (
                          <div className={styles.check__icon}>
                            <TickIcon style={{ width: '100%', height: '100%' }} />
                          </div>
                        ) : (
                          <div className={styles.cross__icon}>
                            <CrossIcon style={{ width: '100%', height: '100%' }} />
                          </div>
                        )}
                      </td>
                    </>
                  ))}
                </tr>
              </>
            ))}

            <tr className={styles.table_row_title}>
              <td colSpan={packages?.length}>Get reports in</td>
            </tr>
            <tr className={`${styles.package_row_info} ${styles.package_row_tatTime}`}>
              {packages?.map((pack, index) => {

                return <td key={index} className={styles.package_row_tatTime}>
                  <p>{(pack?.tat_time ?? pack?.package_city_prices?.tat_time)?.replace(/Within /g, "")}</p>
                </td>
              })}
            </tr>
            <tr className={styles.bottom__book__wrapper}>
              {/* <th> </th> */}
              {packages?.map((item, index) => (
                <td key={index}>
                  <div>
                    <button onClick={() => bookButtonHandler(item)}>
                      Book
                    </button>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>

        <InfoModal setShowInfo={setShowInfo} showInfo={showInfo} />
        {showScroll && (
          <div className={styles.slide__animation}>
            <div
              className={styles.arrow}
              onClick={() => {
                let el = document.querySelector("#table__wrapper");
                el.scroll({ top: 0, left: el.scrollWidth, behavior: "smooth" });
                setShowScroll(false);
              }}
            >
              <Image
                src={
                  "https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/177472e1-f8c4-4c25-92e8-863d78c5fc16.gif"
                }
                height={48}
                width={48}
                alt="swipe left"
              />
            </div>
            <p>Scroll for all packages</p>
          </div>
        )}
      </div>
      <Modal
        open={includedTestsData?.data?.length > 0}
        onClose={() => setIncludedTestsData({
          name: "",
          data: []
        })}
        classes={{ root: styles.included__test__modal__container }}
      >
        <div className={styles.included__test__modal}>
          <div
            className={styles.included__test__modal_cross}
            onClick={() => setIncludedTestsData({
              name: "",
              data: []
            })}
          >
            <CrossIcon2 style={{ width: '100%', height: '100%' }} />
          </div>
          <div className={styles.included__test__modal__data}>
            <p>{includedTestsData?.name} ({includedTestsData?.data?.length})</p>
            <ul className={styles.included__test__modal__list}>
              {includedTestsData?.data?.map((item, index) => {
                return <li key={index}>{item?.name}</li>
              })}
            </ul>
          </div>
        </div>
      </Modal>
    </>
  ) : (
    <div className={styles.empty__div}>
      <h1>PLEASE SELECT PACKAGES TO COMPARE</h1>
    </div>
  );
}

export default Table;
