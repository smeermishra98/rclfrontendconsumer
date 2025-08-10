import styles from "./cl.module.css";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import Header from "../../components/Header";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { scrollToTop as scroll} from "shared/utils" ;

import {
  // getCentreList,
  getImagineCenterAddress,
} from "../../src/slice/centreListingSlice";

const DoctorListing = (props) => {
  const dispatch = useDispatch();

  // Icons Sources Links --
  let searchIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8218f8f7-6817-4318-b768-d429b7d4320c.svg";
  let myLocation =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9209e9d6-d715-4f0f-b8d0-b60c5a0e9954.svg";
  let callIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ca760353-2ae5-457d-9e33-854ec7e67749.svg";

  const [userCity, setUserCity] = useState("");
  const [userCityError, setUserCityError] = useState("");
  const [displayCityList, setDisplay] = useState(true);
  const [cityFocus, setCityFocus] = useState("");
  const [userCenter, setUserCenter] = useState("");
  const [displayCenterList, setCenterDisplay] = useState(true);
  const [count, setCount] = useState();
  const [page, setPage] = useState(1);
  const [focus, setFocus] = useState(false);
  let citiesObj = useSelector((state) => state.city);

  let citiesList = citiesObj?.navCities;

  //handel city change
  const handelCityChange = (e) => {
    setUserCity(e.target.value);
    setDisplay(true);
    let characterRegex = /^[A-Za-z ]+$/;
    if (e.target.value == "") {
      setUserCityError("");
    } else if (!e.target.value.match(characterRegex)) {
      setUserCityError("Enter a valid city");
    } else {
      setUserCityError("");
    }
  };

  const centerListAddress = useSelector(
    (state) => state.centreListingSlice.imagineCenterAddress
  );



  //set input city
  const setInputcity = (val) => {
    setUserCity(val);
    setDisplay(false);
    const data = {
      query: {
        display_name: val,
        name: userCenter,
      },
    };
    dispatch(getImagineCenterAddress(data));
  };

  useEffect(() => {
    if (userCity == "") {
      const data = {
        query: {
          display_name: userCity,
          name: userCenter,
        },
      };
      dispatch(getImagineCenterAddress(data));
    }
  }, [userCity]);

  //set input city
  const setInputCentername = (val) => {
    setUserCenter(val);
    setCenterDisplay(false);
  };

  useEffect(() => {
    const data = {
      query: {
        display_name: userCity,
        name: userCenter,
      },
    };
    dispatch(getImagineCenterAddress(data));
  }, [userCenter]);

  useEffect(() => {
    const data = {
      query: {
        page: page,
      },
    };
    dispatch(getImagineCenterAddress(data));
  }, [page])

  const handleSearch = (e) => {
    setUserCenter(e.target.value);
    setCenterDisplay(true);

    if (userCenter == "") {
      setCenterDisplay("");
    }
  };

  const handleFocus = () => {
    setFocus(true);
  };

  const handleBlur = () => {
    setTimeout(() => {
      setFocus(false);
    }, 500);
  };

  const handleChange = (event, value) => {
    setPage(value);
    scroll();
  };

  let totalCount = centerListAddress?.count;
  let pageSize = centerListAddress?.page_size;



  useEffect(() => {
    if (totalCount && pageSize) {
      setCount(Math.ceil(totalCount / pageSize));
    } else {
      setCount(Math.ceil(totalCount / pageSize));
    }
  }, [centerListAddress, count, totalCount]);

  return (
    <div>
      <Header />

      {/* section 1st */}
      <div className={styles.dl_sec1}>
        <div className={styles.dl_sec1Text}>
          <p className={styles.dl_sec1Heading}>Redcliffe Imaging Centers</p>
          <p className={styles.dl_sec1Para}>
            Find the nearest radiology center near you
          </p>
        </div>
        <div className={styles.dl_sec1Searchbar}>
          <div className={styles.searchBarLeft}>
            <div
              className={`${styles.citySelect} ${styles.citySelect1} ForMargin ${styles.dl__input}`}
              style={{ padding: "0", marginBottom: "0px" }}
            >
              <input
                type="text"
                onBlur={() => setCityFocus(true)}
                placeholder="Select City"
                onChange={handelCityChange}
                value={userCity}
                required
              />

              {/* <span className={styles.downListIcon">
                {" "}
                <IoIosArrowDown />{" "}
              </span> */}

              {/**CITY LIST ARRAY BELOW */}
            </div>
            <span className={styles.cityError}>{userCityError}</span>
            {userCity !== "" ? (
              <div
                className={
                  userCity && userCity !== ""
                    ? styles.newcityList
                    : styles.displayNone
                }
                id="cityList"
              >
                {userCity !== "" && !userCityError && citiesList?.cities
                  ? citiesList?.cities
                      .filter((name) => {
                        if (userCity == "") {
                          return name;
                        } else if (
                          name.toLowerCase().includes(userCity.toLowerCase())
                        ) {
                          return name;
                        }
                      })
                      .map((values, index) => {
                        if (index < 2) {
                          return (
                            <>
                              <div
                                onClick={() => setInputcity(values)}
                                key={index}
                                className={
                                  displayCityList
                                    ? styles.cityListVal
                                    : styles.displayNone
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
            ) : null}
          </div>
          <div className={styles.searchBarRight}>
            <input
              placeholder="Search Center Name"
              onChange={handleSearch}
              value={userCenter}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
            <img src={searchIcon} alt="search" />
            <div className={focus ? styles.centerNameList : styles.displayNone}>
              {centerListAddress?.results?.length > 0 &&
                centerListAddress?.results?.map((item) => {

                  return (
                    <div
                      className={
                        displayCenterList
                          ? styles.centerNameListItem
                          : styles.displayNone
                      }
                      onClick={() => {
                        setInputCentername(item?.center?.name);
                      }}
                      value={userCenter}
                    >
                      <span>{item?.center?.name}</span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
        {/* <div className={styles.dl_location}>
          <p>
            <img src={myLocation} alt="My Location" />
            Use my current location
          </p>
        </div> */}
      </div>

      {/* section 2nd */}
      <div className={`${styles.dl_sec2} container`}>
        <div className={styles.dl_sec2Head}>
          <div className={styles.dl_HeadLeft}>
            <p>
              Showing{" "}
              {centerListAddress?.results?.length
                ? centerListAddress?.results?.length
                : "0"}{" "}
              result
              {centerListAddress?.results?.length > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className={styles.dl_sec2Cards}>
          {centerListAddress?.results?.length > 0 ? (
            centerListAddress?.results?.map((item) => {
              return (
                <div className={styles.dl_sec2Card}>
                  <p className={styles.dl_cardHeading}>{item?.center?.name}</p>
                  <div className={styles.dl_cardPara}>
                    <p className={styles.dl_cardCity}>
                      {item?.location?.area}, {item?.location?.display_name}
                    </p>
                    <p className={styles.dl_cardAdd}>
                      {item?.location?.area}, {item?.location?.display_name},{" "}
                      {item?.address}, {item?.location?.pincode}
                    </p>
                  </div>
                  <div className={styles.dl_cardBottom}>
                    <div className={styles.cardBottom_phone}>
                      <a
                        href={`tel:+91${
                          item?.contact_number ? item?.contact_number : ""
                        }`}
                      >
                        <img src={callIcon} alt="Call" />
                        <span className={styles.cardBottom_phoneNo}>
                          {item?.contact_number ? item?.contact_number : ""}
                        </span>
                      </a>
                    </div>
                    <a href="#">VIEW</a>
                  </div>
                </div>
              );
            })
          ) : (
            <div className={styles.dl_noResults}>No Centre Found</div>
          )}
        </div>

        <div className={styles.dl_sec2PaginationDiv}>
          <Stack spacing={2}>
            <Pagination
              count={count}
              className="pagination"
              page={page}
              size="medium"
              onChange={handleChange}
            />
          </Stack>
        </div>
      </div>
    </div>
  );
};

export default DoctorListing;
