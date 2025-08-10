import React, { useEffect, useState } from "react";
import styles from "./labnetwork.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Head from "next/head";
import Image from "next/legacy/image";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { useRouter } from "next/router";
// import { Modal } from "react-responsive-modal";
import {
  FaPhoneAlt,
} from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import Axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { scrollToTop as scroll} from "shared/utils" ;
import { useSelector } from "react-redux";
import { RED_LAB_NETWORK } from "../../shared/variables";
import MicroScope from "../../assets/svg/microScope.svg";

let labNetworkcontroller = new AbortController();

const Index = () => {
  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const [fetchData, setFetchData] = useState([]);
  const [labData, setLabData] = useState([]);
  const [FilterCheck, setFilterCheck] = useState(false);
  const [displayLabs, setDisplayLabs] = useState(true);
  const [displayCentre, setDisplayCentre] = useState(false);
  const [pageNum, setPageNum] = useState(1);
  const [centrepageNum, setCentrePageNum] = useState(1);
  const [totalPage, setTotalPage] = useState();
  const [totalCentrePage, setTotalCentrePage] = useState();
  const [totalCentre, setTotalCentre] = useState();
  const [totalLabs, setTotalLabs] = useState();
  const [displayCityList, setDisplayList] = useState(true);
  const [filters, setFilters] = useState(false);

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  const router = useRouter();
  const setInputcity = (val) => {
    setCity(val);
    setDisplayList(false);
  };

  const handlePageChange = (event, value) => {
    setPageNum(value);
    scroll();
  };

  const handleCentrePageChange = (event, value) => {
    setCentrePageNum(value);
    scroll();
  };

  const handleClickLabs = () => {
    setDisplayLabs(true);
    setDisplayCentre(false);
  };

  const handleClickCentre = () => {
    setDisplayCentre(true);
    setDisplayLabs(false);
  };

  const fetchLabs = () => {
    setTimeout(() => {
      if (displayLabs === true) {
        if (RED_LAB_NETWORK.loading) {
          labNetworkcontroller.abort();
        }
        labNetworkcontroller = new AbortController();
        RED_LAB_NETWORK.loading = true;
        Axios.get(
          `${PrefixApi}panel/lab_web/?city=${city}&name=${name}&page=${centrepageNum}`,
          { signal: labNetworkcontroller.signal }
        ).then((result) => {
          setLabData(result.data.results);
          setTotalCentrePage(result.data.count / 20);
          setTotalLabs(result.data.count);
          RED_LAB_NETWORK.loading = false;
        });
      }
    }, [100]);
  };

  const fetchCenter = () => {
    setTimeout(() => {
      if (displayCentre === true) {
        if (RED_LAB_NETWORK.loading) {
          labNetworkcontroller.abort();
        }
        labNetworkcontroller = new AbortController();
        RED_LAB_NETWORK.loading = true;
        Axios.get(
          `${PrefixApi}center/data/?cityname=${city}&name=${name}&page=${pageNum}`,
          { signal: labNetworkcontroller.signal }
        ).then((result) => {
          setFetchData(result.data.results);
          setTotalPage(result.data.count / 20);
          setTotalCentre(result.data.count);
          RED_LAB_NETWORK.loading = false;
        });
      }
    }, [100]);
  };

  useEffect(() => {
    window.screen.width > 480 && setFilters(true);
  }, []);

  useEffect(() => {
    fetchCenter();
    fetchLabs();
  }, [city, pageNum, centrepageNum, name, displayCentre, displayLabs]);

  const [screenWidth, setScreenWidth] = useState();
  useEffect(() => {
    if (window !== undefined) {
      setScreenWidth(window.screen.width);
    }
  }, [screenWidth]);

  return (
    <div>
      <Head>
        <title>Our labs and Network - Redcliffe Labs</title>

        <meta
          name="description"
          content="Redcliffe Labs is the leading diagnostic network in India, with over 1700 collection centers and 80+ Labs across the country. We provide reliable & affordable diagnostic services."
        />

        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
      </Head>
      <Header />
      <div className={styles.CenterNew}>
        <div className={styles.center}>
          <Image
            className={styles.banner_image}
            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4d25d0d0-f7bc-41bf-a338-af0fb2081636.jpeg"
            width={1250}
            height={515}
            layout="responsive"
          />

          {/* <div className={styles.center_leftSide}>
            <h2 className={styles.heading_centerPink}>#RedcliffeLabs</h2>
            <h1 className={styles.heading_centerBlue}>Our Labs & Network</h1>
          </div>
          <div className={styles.center_rightBanner}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/4d25d0d0-f7bc-41bf-a338-af0fb2081636.jpeg"
              alt="banner"
            />
          </div> */}
        </div>
        <div className={styles.FilterMobForLabCenter}>
          <div className={styles.row}>
            <div
              className={styles.insideFilterMobForLabCenter}
              onClick={() => setFilters(!filters)}
            >
              <div className={styles.col1}>
                <span
                  style={filters ? { color: "black", fontWeight: "600" } : null}
                >
                  FILTERS
                </span>
              </div>
              <div
                className={styles.col2}
                style={filters ? { color: "black" } : null}
              >
                {filters === true ? <BiChevronUp /> : <BiChevronDown />}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.center_address}>
          {filters && (
            <div className={styles.center_addressLeft}>
              <form>
                <div className={styles.form_center}>
                  <h4 className={styles.filter_heading}>FILTERS</h4>
                  <div className={styles.input_divCenter}>
                    <div className={styles.displayFlex}>
                      <input
                        type="button"
                        className={
                          displayLabs === true
                            ? styles.inputSelect
                            : styles.inputNotSelectbtn
                        }
                        name="Type"
                        value="Lab"
                        checked=""
                        onClick={() => handleClickLabs()}
                      />
                    </div>
                    <div className={styles.displayFlex}>
                      <input
                        type="button"
                        className={
                          displayCentre === true
                            ? styles.inputSelect
                            : styles.inputNotSelectbtn
                        }
                        name="Type"
                        value="Collection Centre"
                        onClick={() => handleClickCentre()}
                      />
                    </div>
                  </div>

                  <div className={styles.input_divCenterNew}>
                    <label>Search By</label>
                    <div className={styles.NewCenterCSSForSelectCity}>
                      <div className={styles.selectAreaPincode}>
                        <div
                          className={styles.parentOutClick}
                          style={{ width: "100%" }}
                        >
                          <div className={styles.citySelectHome}>
                            <form>
                              <input
                                className={styles.cityDrop_model}
                                placeholder="search city"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                              />
                              <div
                                className={
                                  city !== ""
                                    ? `${styles.cityList} `
                                    : `${styles.displayNone}`
                                }
                                id="cityList"
                              >
                                {city !== "" && cities
                                  ? cities
                                      .filter((name) => {
                                        if (city == "") {
                                          return name;
                                        } else if (
                                          name
                                            .toLowerCase()
                                            .includes(city.toLowerCase())
                                        ) {
                                          return name;
                                        }
                                      })
                                      .map((values, index) => {
                                        if (index < 6) {
                                          return (
                                            <>
                                              <div
                                                onClick={() =>
                                                  setInputcity(values)
                                                }
                                                key={index}
                                                className={
                                                  displayCityList
                                                    ? `${styles.cityListVal}`
                                                    : `${styles.displayNone}`
                                                }
                                              >
                                                <span>{values}</span>
                                              </div>
                                            </>
                                          );
                                        }
                                      })
                                  : null}
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                    <input
                      type="text"
                      className={styles.inputNotSelect}
                      placeholder="Search Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>
              </form>
            </div>
          )}
          <div className={styles.center_addressRight}>
            {displayLabs === true && displayCentre === false ? (
              <>
                <div>
                  <h4 className={styles.packDetails_center}>
                    Found <span className={styles.colorPink}>{totalLabs}</span>{" "}
                    results
                  </h4>

                  {labData &&
                    labData.length > 0 &&
                    labData.map((data) => {
                      return (
                        <div
                          className={styles.address_card}
                          key={data?.results?.id}
                        >
                          <div className={styles.place_address}>
                            {(data?.lab_credentials?.admin ||
                              (data?.lab_credentials?.latitude &&
                                data?.lab_credentials?.longitude)) && (
                              <div className={styles.topPinLogoDiv}>
                                <a
                                  target="_blank"
                                  rel="noreferrer"
                                  href={
                                    data?.lab_credentials?.admin ||
                                    `https://maps.google.com/maps?z=12&t=m&q=loc:${data?.lab_credentials?.latitude}+${data?.lab_credentials?.longitude}`
                                  }
                                >
                                  <div className={styles.linkAnchor}>
                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB8AAAAbCAYAAACEP1QvAAAABHNCSVQICAgIfAhkiAAAAmJJREFUSEvtV9FRGzEQXdEATgUxFWBXEKcDqICjATAV5FyBORoAKgiuIKYCoAJMBUADp7y3p/NIdyefPLH5imY8jK3Vvn27b1fCyBbLzmUgB3KGIxk+I3f0GX8fpJTCXMnHFu7EpBoDeATg37AfRs58IIBzBPCQ6jMJHMBDAD/B6aDXcSljBMBs9K408EKW8PSj11tlsDKXcpRi2wvuWL8Gzqx8omB3+I01Zv2/B/ulnKakvx/8RqZiZd5w/hPOmQ3R4AzSbOTQs5mBfd7Hvh+8UCe/fEdwHJyz7bI8wmby7+A3SKuV2wbzIzBfOeZsP4pxuHvmVW+/N1hQzTn4s+Y5ggtZlrIuS5M9ynQCf8fIzKyVdm+QTHFwAaMp0kpxcbikrDec8bOgZ2yVQZav2mOAtTeATsDkDJ/MQ+DgYNuQfaj4WBgea0fkEqYkEs4I2inogda0Fa36N3JlLuQa7HN8C4TXga9CU1CDDjFIcWwwKXihwgn7NPSqbeNYLLF13EmavW9lRCE6Qn821siB241GAmG4nnXzncpuL4O5fqHaYO8zm7sDZ9o1A11DR+QeexmVzMm2D3AL8eml0VD/C36fOFE+IYhv+wHnLK/UL0jrEjUerutc6E3G/q1FvNO019p4BsDY1XbAB4SfiX2DE5cXCXuXixcPW0rXV4BHG+Q/+K77vG8YbVvzMcfrJqdvaK2MrxZVNIUVvlhatU+suQ6lGPgj32j1uPQR3H18EgskCl6/+0q5rh8iTfAFmHJzGZWzt9EVSAd4lAjB9TIAaF5HlALctKkDcTOe/2Bkjsgq5u8vy0xEX4kJGZEAAAAASUVORK5CYII=" />
                                    Open in Google Maps
                                  </div>
                                </a>
                              </div>
                            )}

                            <div className={styles.destiantion_details}>
                              <span className={styles.Main_Address}>
                                Redcliffe Labs {data?.lab_credentials?.name}
                              </span>
                              <div className={styles.detailsSpanMain}>
                                <a
                                  target="_blank"
                                  rel="noreferrer"
                                  href={
                                    data?.lab_credentials?.admin ||
                                    `https://maps.google.com/maps?z=12&t=m&q=loc:${data?.lab_credentials?.latitude}+${data?.lab_credentials?.longitude}`
                                  }
                                  className={styles.detailsSpan}
                                >
                                  <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAuCAYAAABJcBuEAAAABHNCSVQICAgIfAhkiAAAA2ZJREFUWEfFWF1S2zAQ3lU7LX0qPOGQdJqcoHCChgPEuCcoPQFwAuAE0BOUnqAmHAB6goYTYKYJMU/Qp0KmlbpSbI8TLEsiDtVLfixpv/3202rXCA5jsNzZAGQBAm8KgYuAsKqWC+ghilsBLALBw/r1ybHttmiaOPSCJgexC0IEZHDRND8BdAuI4WgBd1pReFu2RgvgohksvrjjW+TdtrXhaUsCCAgc1uPuvg5EIQBl/Dc/zSi2crtkEoVo9IqtF7HxAEC/HqziH2Xcjm5bcMSGeM7WG4Owl18yASDx/KJy46lFAkFMtPJMZAAqp13HDIWjft1dSx9nAAaev0d/7toyOuO8fRKmtEdk01BHTfAfc6O+4HSkoVAArjz/SAB8nNErp+Vk+OtK3N1UAAbL/o2b93hJ6e+IAzuT6xnwNpG5Sf+9tUZBgiQtLOHVSicQHL9ZLwTI4je9xlVHyMQHdKRfazwF4wJCIHzGvuefURzemxnAy3p83DTPo5B6G5FNOEh335HiL9U/vtXKh9H7dHm/5h+igC3ThmMAnk+f5kGCW38Th0p0puGiq/8PgERIhQS8NnlFzysPAR3dSwcRQkTps2UBlEToX9A8o2CVBmwFkxg2suCyX3IMO5QO8YuNZ8mcPV2F01/2DxCpgrIcKhElpdeN5Zp0WiQEhAhCnQoB2CbDgQ3teTujBbak7gL7ZOQIs2w6wnF92KUKWwFwDsPMSASIT4345EgBkGF4eccjy+M4s3Ey+ut+gTVlaZZVRI6X0kwgpPobw64SawZg3IBweX7nPhiwVi0OowkA8sdTsJBWQqmXE2X5U7CQ9/4BA/NmIR/7QgbmeSLyys+LrLA3vKp1tqn9PqhSjdS+76wMTw6n99R2x4Oa36Mc+64SEAjnlPUKqy4tgJ9e0KZy+7QKAOIZW5tuSrUayBt0uVpLgJZe4aVvSMY3paB22qHhmFTY+egla5e9JTG+olHvC/5S3/iIUUa9VQjSSS7NRg6nsXoqTEQ6R11qBlnrNeJu24Y0YwjSTWSaFsB7pitbl3B0YKwByA1sjqZLA+MUAhs96LJdWSicGMhA1PyQsuTGxMZJjWcTd+NdYNpE5Yd7fpalakq1pvNeiQbym6SiHMeRraYVjgn89PNHhSDdRCYp+V2X523A/APrCIxrysQrwQAAAABJRU5ErkJggg==" />
                                  <span>
                                    {data?.lab_credentials?.lab_address}
                                  </span>
                                </a>
                                <a
                                  href={`tel: +91${data?.lab_credentials?.contact_number?.replaceAll(
                                    " ",
                                    ""
                                  )}`}
                                  className={styles.detailsSpan}
                                >
                                  <FaPhoneAlt />
                                  <span>
                                    {" "}
                                    {data?.lab_credentials?.contact_number}
                                  </span>
                                </a>
                                <a
                                  href={`mailto:${data?.lab_credentials?.email}`}
                                  className={styles.detailsSpan}
                                >
                                  <IoMdMail />
                                  <span> {data?.lab_credentials?.email}</span>
                                </a>
                              </div>
                            </div>
                          </div>
                          {data?.lab_credentials?.public_key ==
                            "NABL Certified" &&
                          data?.lab_credentials?.nabl_certification_number ? (
                            <div className={styles.certifiedDiv}>
                              <div className={styles.nablCertified}>
                                <div className={styles.nablCertifiedImageDiv}>
                                  <Image
                                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/c03763a7-d8d2-4a09-bb84-b8ae4dfaf614.png"
                                    alt="NABL img"
                                    width={45}
                                    height={45}
                                    layout="responsive"
                                  ></Image>
                                </div>
                                <span
                                  className={`${styles.detailsSpan} ${styles.span}`}
                                  style={{ display: "block" }}
                                >
                                  <b>NABL</b>
                                  <span style={{ paddingLeft: "7px" }}>
                                    Accredited
                                  </span>
                                  <p
                                    className={
                                      styles.nablCertifiedImageDivNABLNUmber
                                    }
                                  >
                                    {
                                      data?.lab_credentials
                                        ?.nabl_certification_number
                                    }
                                  </p>
                                </span>
                              </div>
                              <div className={styles.isoCertified}>
                                <div className={styles.isoCertifiedImageDiv}>
                                  <Image
                                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/6d56c767-c180-4001-bf97-11ab84e33b27.png"
                                    alt="NABL img"
                                    width={35}
                                    height={35}
                                    layout="responsive"
                                  ></Image>
                                </div>
                                <span
                                  className={`${styles.detailsSpan} ${styles.span}`}
                                >
                                  <b className={styles.boldContent}>ISO</b>
                                  Certified
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className={styles.certifiedDiv}>
                              <div className={styles.nablCertified}>
                                <div className={styles.cardpart2SVG}>
                                  <MicroScope />
                                </div>
                                <span
                                  className={`${styles.detailsSpan} ${styles.span}`}
                                >
                                  Follows<b>NABL</b> & <b>ISO</b> guidelines
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}

                  <Stack spacing={2}>
                    <Pagination
                      count={Math.ceil(totalCentrePage)}
                      variant="outlined"
                      shape="rounded"
                      page={centrepageNum}
                      onChange={handleCentrePageChange}
                      className={styles.pagination}
                      size="medium"
                      // boundaryCount={0.5}
                    />
                  </Stack>
                </div>
              </>
            ) : displayCentre === true && displayLabs === false ? (
              <>
                <div>
                  <h4 className={styles.packDetails_center}>
                    Found{" "}
                    <span className={styles.colorPink}>{totalCentre}</span>{" "}
                    results
                  </h4>

                  {fetchData &&
                    fetchData.length > 0 &&
                    fetchData.map((data) => {
                      return (
                        <div
                          className={styles.address_card}
                          key={data?.results?.id}
                        >
                          <div className={styles.place_address}>
                            <div className={styles.topPinLogoDiv}>
                              {(data.google_map ||
                                (data.latitude && data.logitude)) && (
                                <a
                                  target="_blank"
                                  rel="noreferrer"
                                  href={
                                    data?.google_map ||
                                    `https://maps.google.com/maps?z=12&t=m&q=loc:${data?.latitude}+${data?.logitude}`
                                  }
                                >
                                  <div className={styles.linkAnchor}>
                                    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB8AAAAbCAYAAACEP1QvAAAABHNCSVQICAgIfAhkiAAAAmJJREFUSEvtV9FRGzEQXdEATgUxFWBXEKcDqICjATAV5FyBORoAKgiuIKYCoAJMBUADp7y3p/NIdyefPLH5imY8jK3Vvn27b1fCyBbLzmUgB3KGIxk+I3f0GX8fpJTCXMnHFu7EpBoDeATg37AfRs58IIBzBPCQ6jMJHMBDAD/B6aDXcSljBMBs9K408EKW8PSj11tlsDKXcpRi2wvuWL8Gzqx8omB3+I01Zv2/B/ulnKakvx/8RqZiZd5w/hPOmQ3R4AzSbOTQs5mBfd7Hvh+8UCe/fEdwHJyz7bI8wmby7+A3SKuV2wbzIzBfOeZsP4pxuHvmVW+/N1hQzTn4s+Y5ggtZlrIuS5M9ynQCf8fIzKyVdm+QTHFwAaMp0kpxcbikrDec8bOgZ2yVQZav2mOAtTeATsDkDJ/MQ+DgYNuQfaj4WBgea0fkEqYkEs4I2inogda0Fa36N3JlLuQa7HN8C4TXga9CU1CDDjFIcWwwKXihwgn7NPSqbeNYLLF13EmavW9lRCE6Qn821siB241GAmG4nnXzncpuL4O5fqHaYO8zm7sDZ9o1A11DR+QeexmVzMm2D3AL8eml0VD/C36fOFE+IYhv+wHnLK/UL0jrEjUerutc6E3G/q1FvNO019p4BsDY1XbAB4SfiX2DE5cXCXuXixcPW0rXV4BHG+Q/+K77vG8YbVvzMcfrJqdvaK2MrxZVNIUVvlhatU+suQ6lGPgj32j1uPQR3H18EgskCl6/+0q5rh8iTfAFmHJzGZWzt9EVSAd4lAjB9TIAaF5HlALctKkDcTOe/2Bkjsgq5u8vy0xEX4kJGZEAAAAASUVORK5CYII=" />
                                    Open in Google Maps
                                  </div>
                                </a>
                              )}
                            </div>
                            <div className={styles.destiantion_details}>
                              <span className={styles.Main_Address}>
                                {data.display_name} Redcliffe Authorized
                                Collection Centre{" "}
                              </span>
                              <div className={styles.detailsSpanMain}>
                                <div className={styles.detailsSpan}>
                                  <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAuCAYAAABJcBuEAAAABHNCSVQICAgIfAhkiAAAA2ZJREFUWEfFWF1S2zAQ3lU7LX0qPOGQdJqcoHCChgPEuCcoPQFwAuAE0BOUnqAmHAB6goYTYKYJMU/Qp0KmlbpSbI8TLEsiDtVLfixpv/3202rXCA5jsNzZAGQBAm8KgYuAsKqWC+ghilsBLALBw/r1ybHttmiaOPSCJgexC0IEZHDRND8BdAuI4WgBd1pReFu2RgvgohksvrjjW+TdtrXhaUsCCAgc1uPuvg5EIQBl/Dc/zSi2crtkEoVo9IqtF7HxAEC/HqziH2Xcjm5bcMSGeM7WG4Owl18yASDx/KJy46lFAkFMtPJMZAAqp13HDIWjft1dSx9nAAaev0d/7toyOuO8fRKmtEdk01BHTfAfc6O+4HSkoVAArjz/SAB8nNErp+Vk+OtK3N1UAAbL/o2b93hJ6e+IAzuT6xnwNpG5Sf+9tUZBgiQtLOHVSicQHL9ZLwTI4je9xlVHyMQHdKRfazwF4wJCIHzGvuefURzemxnAy3p83DTPo5B6G5FNOEh335HiL9U/vtXKh9H7dHm/5h+igC3ThmMAnk+f5kGCW38Th0p0puGiq/8PgERIhQS8NnlFzysPAR3dSwcRQkTps2UBlEToX9A8o2CVBmwFkxg2suCyX3IMO5QO8YuNZ8mcPV2F01/2DxCpgrIcKhElpdeN5Zp0WiQEhAhCnQoB2CbDgQ3teTujBbak7gL7ZOQIs2w6wnF92KUKWwFwDsPMSASIT4345EgBkGF4eccjy+M4s3Ey+ut+gTVlaZZVRI6X0kwgpPobw64SawZg3IBweX7nPhiwVi0OowkA8sdTsJBWQqmXE2X5U7CQ9/4BA/NmIR/7QgbmeSLyys+LrLA3vKp1tqn9PqhSjdS+76wMTw6n99R2x4Oa36Mc+64SEAjnlPUKqy4tgJ9e0KZy+7QKAOIZW5tuSrUayBt0uVpLgJZe4aVvSMY3paB22qHhmFTY+egla5e9JTG+olHvC/5S3/iIUUa9VQjSSS7NRg6nsXoqTEQ6R11qBlnrNeJu24Y0YwjSTWSaFsB7pitbl3B0YKwByA1sjqZLA+MUAhs96LJdWSicGMhA1PyQsuTGxMZJjWcTd+NdYNpE5Yd7fpalakq1pvNeiQbym6SiHMeRraYVjgn89PNHhSDdRCYp+V2X523A/APrCIxrysQrwQAAAABJRU5ErkJggg==" />
                                  <span className={styles.addLab}>
                                    {data?.address}
                                  </span>
                                </div>
                                {/* <div className={styles.detailsSpan}>
                                  <FaPhoneAlt />
                                  <span> {data?.mobile}</span>
                                </div>
                                <div className={styles.detailsSpan}>
                                  <IoMdMail />
                                  <span> {data?.email}</span>
                                </div> */}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  <Stack spacing={2}>
                    <Pagination
                      count={Math.ceil(totalPage)}
                      variant="outlined"
                      shape="rounded"
                      page={pageNum}
                      onChange={handlePageChange}
                      className={styles.pagination}
                      size="medium"
                      // boundaryCount={0.5}
                    />
                  </Stack>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
export default Index;
