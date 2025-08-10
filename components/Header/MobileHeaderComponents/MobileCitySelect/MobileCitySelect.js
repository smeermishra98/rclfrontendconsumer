import React, { useEffect, useState } from "react";
import { getCityList, setCity } from "../../../../src/slice/citySlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { getFilteredCities } from "../../../../shared/utils";
import * as mobileCitySelectStyles from "./MobileCitySelect.module.css";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { FaSearch } from "react-icons/fa";
import { AiFillCloseCircle } from "react-icons/ai";
import { FiChevronLeft } from "react-icons/fi";
// import * as cityStyles from "../../DesktopHeaderComponents/City/City.module.css"

const MobileCitySelect = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [displayCitySelect, setDisplayCitySelect] = useState("Search city");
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
  }, [cityState]);

  const handleSearchCityClick = () => {
    setSearchCity("");
    // localStorage.removeItem("city");
    // dispatch(setCity(""));
    !displayCitySelect && setDisplayCitySelect(true);
  };

  const handleCitySelectOnBlur = () => {
    setTimeout(() => {
      setDisplayCitySelect(false);
    }, 250);
  };

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "_");
    setSearchCity(city);
  };

  const handelCityNameClick = (city) => {

    // localStorage.setItem("city", city);
    // setSearchCity(city);
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
    // document.getElementById("mobile-header-city-input").blur();
    localStorage.setItem("city", city);
    router.asPath === "/" && router.push(`/${city.replaceAll(" ","-").toLowerCase()}`)
  };

  // Case When User Input Anything Into Search City Bar and them click outside
  // useEffect(() => {
  //   if (
  //     // selectedCity === ""&&
  //     // searchCity !== "" &&
  //     document.activeElement !==
  //     document.getElementById("mobile-header-city-input")

  //   ) {
  //     setSearchCity(cityState);
  //   }
  // }, [displayCitySelect]);

  return (
    <div className={mobileCitySelectStyles.cityDrop}>
      Location :
      <div
        className={mobileCitySelectStyles.citySelectHome}
        onBlur={handleCitySelectOnBlur}
        onClick={() => {
          setSearchCity("");
          openCityDrawer();
        }}
      >
        <input
          type="text"
          id="mobile-header-city-input"
          onClick={handleSearchCityClick}
          style={{ width: "auto" }}
          className={mobileCitySelectStyles.cityDrop_model}
          value={cityState.replace("_", " ")}
          onChange={handleSearchCityChange}
          placeholder="Search city"
          spellCheck="false"
          autoComplete="off"
          disabled="disabled"
        />
        {/* {displayCitySelect ? (
          <div className={mobileCitySelectStyles.divCity}>
            <span onClick={() => handelCityNameClick("")}>Select City</span>
            {getFilteredCities(searchCity, cities).map(
              (filteredCity, index) => {
                return (
                  <span
                    onClick={() => handelCityNameClick(filteredCity)}
                    key={index}
                    // selected={ele == citySelected.citySelect}
                    // value={ele}
                  >
                    {filteredCity.replace("_", " ")}
                  </span>
                );
              }
            )}
          </div>
        ) : null} */}
      </div>
      <SwipeableDrawer
        className="citySliderMobile"
        overlayClassName="couponSliderOverlay"
        anchor="bottom"
        open={cityDrawer}
        onClose={() => setCityDrawer(false)}
      >
        <div className={mobileCitySelectStyles.hidePanel}>
          <div className={mobileCitySelectStyles.sliderPill}></div>
        </div>

        <div className={mobileCitySelectStyles.selCityContainer}>
          <div className={mobileCitySelectStyles.head_container}>
            <div className={mobileCitySelectStyles.header_city}>
              <FiChevronLeft
                onClick={() => closeCityDrawer()}
                style={{ cursor: "pointer", fontSize: "2.5rem" }}
              />
              <span onClick={closeCityDrawer}>SELECT CITY</span>
            </div>
          </div>

          {cityState ? (
            <>
              <div
                style={{
                  border: "none",
                  boxShadow: "none",
                  fontSize: "18px",
                  marginBottom: "1rem",
                }}
                className={mobileCitySelectStyles.current_city_div}
              >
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

          <div className={mobileCitySelectStyles.searchDivCity}>
            <FaSearch style={{ color: "#E5184E", width: "5rem" }} />
            <input
              type="text"
              className={mobileCitySelectStyles.inputSearchCity}
              placeholder="Search City here"
              value={searchCity.replace("_", " ")}
              onChange={(e) => handleSearchCityChange(e)}
              autoComplete="off"
              style={{ cursor: "none" }}
            />
            {searchCity ? (
              <AiFillCloseCircle
                onClick={() => {
                  setSearchCity("");
                  // localStorage.removeItem("city");
                  // dispatch(setCity(""));
                }}
                style={{ width: "5rem", cursor: "pointer" }}
              />
            ) : null}
          </div>

          <div className={mobileCitySelectStyles.cityListDiv}>
            {getFilteredCities(searchCity, cities).length !== 0 ? (
              getFilteredCities(searchCity, cities).map(
                (filteredCity, index) => {
                  return (
                    <>
                      <div className={mobileCitySelectStyles.cityBorder}>
                        <span
                          onClick={() => {
                            handelCityNameClick(filteredCity);
                            closeCityDrawer();
                          }}
                          key={index}
                          className={mobileCitySelectStyles.citysss}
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
                <span className={mobileCitySelectStyles.noCitysss}>
                  No city found
                </span>
              </div>
            )}
          </div>
        </div>
      </SwipeableDrawer>
    </div>
  );
};

export default MobileCitySelect;
