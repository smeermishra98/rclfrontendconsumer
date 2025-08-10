import React, { useEffect, useState } from "react";
import { getCityList, setCity } from "../../src/slice/citySlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import {
  getFilteredCities,
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
} from "../../shared/utils";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { FiChevronLeft } from "react-icons/fi";
import * as styles from "./citySelectionDrawer.module.css";
import Search from "../../assets/svg/search_icon.svg";
import { RxCross2 } from "react-icons/rx";

const CitySelectionList = ({ setOpen, customCitySelectFun }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];

  const city = useSelector((state) => state.city.citySelect);

  const [searchCity, setSearchCity] = useState("");

  useEffect(() => {
    !cities?.length && dispatch(getCityList());
  }, []);

  const handleSearchCityChange = (e) => {
    let newSearchCity = e.target.value;
    const regex = /^([A-Za-z]+[ ]?)+$/;
    if (newSearchCity.match(regex) || newSearchCity === "")
      setSearchCity(newSearchCity);
    else e.target.value = searchCity;
  };

  const handelCityNameClick = (city) => {
    if (customCitySelectFun) {
      customCitySelectFun();
    } else {
      document.cookie = `city=${city};max-age=31536000;path=/`;
      dispatch(setCity(city));
      localStorage.setItem("city", city);
      router.asPath === "/" &&
        router.push(`/${city.replaceAll(" ", "-").toLowerCase()}`);
      setOpen(false);
    }
  };

  return (
    <div className={styles.selCityContainer}>
      <div className={styles.head_container}>
        <div className={styles.topBar}>
          <FiChevronLeft
            onClick={() => setOpen(false)}
            className={styles.backArrow}
          />
          <span className={styles.select_city}>Select City</span>
          {/* <span className={styles.current_city}>
            <RxCross2
              onClick={() => setOpen(false)}
              className={styles.crossIcon}
            />
          </span> */}
          <span className={styles.current_city}>
            {city?.replaceAll(/[-_]/g, " ")}
          </span>
        </div>

        <div className={styles.searchDivCity}>
          {searchCity ? null : (
            <div className={styles.searchIcon}>
              <Search />
            </div>
          )}
          <input
            type="text"
            className={styles.inputSearchCity}
            placeholder="Search City"
            value={searchCity?.replaceAll(/[-_]/g, " ")}
            onChange={(e) => handleSearchCityChange(e)}
            autoComplete="do-not-autofill"
          />
          {searchCity ? (
            <RxCross2
              onClick={() => setSearchCity("")}
              className={styles.crossIcon}
            />
          ) : null}
        </div>
      </div>

      <div className={styles.cityListDiv}>
        {getFilteredCities(searchCity, cities).length !== 0 ? (
          getFilteredCities(searchCity, cities).map((filteredCity, index) => {
            return (
              <span
                onClick={() =>
                  handelCityNameClick(filteredCity.replaceAll("_", "-"))
                }
                className={styles.cityName}
                key={filteredCity}
              >
                {filteredCity.replaceAll("_", " ").replaceAll("-", " ")}
              </span>
            );
          })
        ) : (
          <div className={styles.noCity}>No City Found</div>
        )}
      </div>
    </div>
  );
};

const CitySelectionDrawer = ({ open, setOpen, customCitySelectFun }) => {
  return (
    <SwipeableDrawer
      // className={styles.cityListDrawer}
      // overlayClassName="couponSliderOverlay"
      anchor={getDrawerAnchor()}
      open={open}
      onClose={() => setOpen(false)}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight(),
          borderRadius: getDrawerBorderRadius(),
        },
      }}
    >
      <CitySelectionList
        setOpen={setOpen}
        customCitySelectFun={customCitySelectFun}
      />
    </SwipeableDrawer>
  );
};

export { CitySelectionDrawer as default, CitySelectionList };
