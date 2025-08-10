import React, { useEffect, useState, useRef } from "react";
import { BsChevronDown } from "react-icons/bs";
import { getCityList, setCity } from "../../../../src/slice/citySlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { getFilteredCities } from "../../../../shared/utils";
import * as cityStyles from "./City.module.css";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { AiFillCloseCircle } from "react-icons/ai";

const CitySelect = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const focusedCityRef = useRef(null);
  const [displayCitySelect, setDisplayCitySelect] = useState(false);
  const [searchCity, setSearchCity] = useState("");

  const [cityDrawer, setCityDrawer] = useState(false);
  const openCityDrawer = () => setCityDrawer(true);
  const closeCityDrawer = () => setCityDrawer(false);

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  const cityState = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    let city = localStorage.getItem("city");

    if (city) {
      dispatch(setCity(city));
      setSearchCity(city);
    } else {
      // dispatch(setCity("Noida"));
      // setSearchCity("Noida");
    }


    !cities?.length && dispatch(getCityList());
  }, []);

  useEffect(() => {
    if (!cityState) {
      setSearchCity("");
      localStorage.removeItem("city");
    } else {
      setSearchCity(cityState);
      localStorage.setItem("city", cityState);
    }
    document.getElementById("header-city-input").style.width = cityState
      ? cityState.length + 2 + "ch"
      : "12ch";
  }, [cityState]);

  const handleSearchCityFocus = () => {
    setSearchCity("");
    // localStorage.removeItem("city");
    // dispatch(setCity(""));
    // document.getElementById("header-city-input").style.width = "12ch";
    // !displayCitySelect && setDisplayCitySelect(true);
  };

  const handleCitySelectOnBlur = () => {
    // setTimeout(() => {
    //   setDisplayCitySelect(false);
    // }, 250);
  };

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "-");
    setSearchCity(city);
    // if (city === "") {
    //   setSelectedCity("");
    //   dispatch(setCity(""))
    // }
    focusedCityRef.current = document.getElementById("city-list");
  };

  const handelCityNameClick = (city) => {

    // localStorage.setItem("city", city);
    // setSearchCity(city);
    // setSelectedCity(city);
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
    document.getElementById("header-city-input").blur();
    localStorage.setItem("city", city);
    router.asPath === "/" && router.push(`/${city.replaceAll(" ","-").toLowerCase()}`)
  };

  // Case When User Input Anything Into Search City Bar and them click outside
  useEffect(() => {
    if (
      // selectedCity === ""&&
      // searchCity !== "" &&
      document.activeElement !== document.getElementById("header-city-input")
    ) {
      setSearchCity(cityState);
      document.getElementById("header-city-input").style.width = cityState
        ? cityState.length + 2 + "ch"
        : "12ch";
    }
  }, [displayCitySelect]);

  const handleCityFocus = (e) => {
    if (
      focusedCityRef.current === document.getElementById("city-list") &&
      e.keyCode === 40
    ) {
      focusedCityRef.current = document.getElementById(
        "city-list"
      ).firstElementChild;
      focusedCityRef.current.style.backgroundColor = "#f0f0f0";
      return;
    }
    let focusedCity = focusedCityRef.current;
    if (e.keyCode === 13) {
      focusedCity.click();
      return;
    }
    focusedCity.style.backgroundColor = "#fff";
    if (e.keyCode === 40 || e.keyCode === 38) {

      if (e.keyCode === 40 && focusedCity.nextElementSibling) {
        focusedCity = focusedCity.nextElementSibling;
      } else if (e.keyCode === 38 && focusedCity.previousElementSibling) {
        focusedCity = focusedCity.previousElementSibling;
      }
      focusedCity.style.backgroundColor = "#f0f0f0";
      focusedCityRef.current = focusedCity;
    }
  };

  const cityNameMouseOver = (e) => {
    let focusedCity = focusedCityRef.current;
    focusedCity.style.backgroundColor = "#fff";
    focusedCity = e.target;
    focusedCity.style.backgroundColor = "#f0f0f0";
    focusedCityRef.current = focusedCity;
  };



  const getTextDecoration = () => {
    return document?.activeElement ===
      document?.getElementById("header-city-input")
      ? "none"
      : cityState === ""
        ? "none"
        : "underline";
  };

  useEffect(() => {
    document.getElementById(
      "header-city-input"
    ).style.textDecoration = getTextDecoration();
  });

  return (
    <>
      <div
        className={`${cityStyles.citySelectHome}`}
        onBlur={handleCitySelectOnBlur}
        id="city-div"
        onClick={() => {
          setSearchCity("");
          openCityDrawer();
        }}
      >
        <input
          type="text"
          id="header-city-input"
          style={
            {
              // width: "12ch"
              // textDecoration: getTextDecoration()
            }
          }
          className={`${cityStyles.cityNameInput} cur_pointer`}
          value={cityState.replace("_", " ")}
          onFocus={(e) => {
            handleSearchCityFocus(e);
          }}
          onChange={(e) => handleSearchCityChange(e)}
          placeholder="Search City"
          onKeyDown={handleCityFocus}
          spellCheck="false"
          autoComplete="off"
          disabled="disabled"
        />
        <span
          className={cityStyles.dropDownSvgSpan}
          // onBlur={handleCitySelectOnBlur}
          onClick={() => {
            document.getElementById("header-city-input").focus();
          }}
        >
          <BsChevronDown
            className={cityStyles.dropDownSvg}
            style={{ fontSize: "1.2rem" }}
          />
        </span>
        {displayCitySelect ? (
          <div className={cityStyles.divCity}>
            {/* <span
            onClick={openCityDrawer}
            ref={focusedCityRef}
            onMouseOver={cityNameMouseOver}
            className={cityStyles.cityName}
          >
            Select City
          </span> */}

            {/* {getFilteredCities(searchCity, cities)
            .map((filteredCity, index) => {
              return (
                <span
                  onClick={() => handelCityNameClick(filteredCity)}
                  key={index}
                  onMouseOver={cityNameMouseOver}
                  className={cityStyles.cityName}
                >
                  {filteredCity.replaceAll("_", " ")}
                </span>
              );
            })} */}
          </div>
        ) : null}
      </div>
      <SwipeableDrawer
        className="citySlider"
        overlayClassName="couponSliderOverlay"
        anchor="right"
        open={cityDrawer}
        onClose={() => setCityDrawer(false)}
      >
        <div className={cityStyles.selCityContainer}>
          <div className={cityStyles.head_container}>
            <div className={cityStyles.header_city}>
              <FiChevronLeft
                onClick={() => closeCityDrawer()}
                style={{ cursor: "pointer", fontSize: "2.5rem" }}
              />
              <span onClick={closeCityDrawer}>SELECT CITY</span>
            </div>
          </div>
          {cityState ? (
            <>
              <div style={{ border: "none", boxShadow: "none" }} className={cityStyles.current_city_div}>
                <span>{cityState.replace("_", " ")}</span>
                {/* <AiFillCloseCircle
                  onClick={() => {
                    localStorage.removeItem("city");
                    dispatch(setCity(""));
                  }}
                /> */}
              </div>
            </>
          ) : null}

          <div className={cityStyles.searchDivCity}>
            <FaSearch style={{ marginLeft: "0.5rem", color: "#E5184E" }} />
            <input
              type="text"
              className={cityStyles.inputSearchCity}
              placeholder="Search City"
              value={searchCity.replace("_", " ")}
              onChange={(e) => handleSearchCityChange(e)}
              autoComplete="off"
            />
            {searchCity ? (
              <AiFillCloseCircle
                onClick={() => {
                  setSearchCity("");
                }}
                style={{ marginRight: "0.5rem", cursor: "pointer" }}
              />
            ) : null}
          </div>

          <div className={cityStyles.cityListDiv}>
            {getFilteredCities(searchCity, cities).length !== 0 ? (
              getFilteredCities(searchCity, cities).map(
                (filteredCity, index) => {
                  return (
                    <>
                      <div className={cityStyles.cityBorder}>
                        <span
                          onClick={() => {
                            handelCityNameClick(filteredCity);
                            closeCityDrawer();
                          }}
                          key={index}
                          className={cityStyles.citysss}
                        >
                          {filteredCity.replaceAll("_", " ")}
                        </span>
                      </div>
                    </>
                  );
                }
              )
            ) : (
              <div>
                <span className={cityStyles.noCitysss}>No city found</span>
              </div>
            )}
          </div>
        </div>
      </SwipeableDrawer>
    </>
  );
};

export default CitySelect;