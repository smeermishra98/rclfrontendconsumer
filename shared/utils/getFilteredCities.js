// import React from "react"
// import { getCityList } from "../src/slice/citySlice";
// import { setCity } from "../src/slice/citySlice";
// import { useDispatch, useSelector } from "react-redux";

export const getFilteredCities = (searchCity = "", citiesArr = []) => {
  // const dispatch = useDispatch();

  // let citiesObj = useSelector((state) => state.city.navCities);

  // let cities = [];
  // if (citiesArr.length !== 0) {
  //   cities = citiesArr;
  // } else {
  //   if (citiesObj?.cities) {
  //     cities = citiesObj?.cities;
  //   } else {
  //     dispatch(getCity());
  //   }
  // }

  searchCity = searchCity.replaceAll('_', ' ').replaceAll('-', ' ');
  let filteredCities = citiesArr.filter((city) => {
    let res;
    // FOR PARTIAL CITY NAME
    city.split("_").forEach((partialName, index) => {
      if (res === true)
        return;
      if (partialName.length < searchCity.length) {
        res = false;
        return;
      }
      res = true;
      for (let i = 0; i < searchCity.length; i++) {
        if (partialName[i].toLowerCase() !== searchCity[i].toLowerCase()) {
          res = false;
          break;
        }
      }
    });

    if (res)
      return res;
    // END PARTIAL CITY NAME

    // FOR FULL CITY NAME
    res = true;
    let standardCityName = city.replaceAll('_', ' ');
    if (standardCityName.length < searchCity.length) {
      res = false;
    }
    else {
      for (let i = 0; i < searchCity.length; i++) {
        if (standardCityName[i].toLowerCase() !== searchCity[i].toLowerCase()) {
          res = false;
          break;
        }
      }
    }

    return res;
    // END FULL CITY NAME
  })
  return filteredCities;
}

export default getFilteredCities;