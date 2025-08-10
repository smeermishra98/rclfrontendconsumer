import { React, useState, useEffect, useRef } from "react";
import Image from "next/legacy/image";
import * as styles from "../BestHealthPacks/BestHealthPacks.module.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../src/slice/BookingSlice";
import { setloginSliderstate } from "../../src/slice/LoginPageSlice";
import { useRouter } from "next/router";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { getFilteredCities } from "../../shared/utils";
import * as cityStyles from "../../components/Header/DesktopHeaderComponents/City/City.module.css";
import * as mobileCitySelectStyles from "../../components/Header/MobileHeaderComponents/MobileCitySelect/MobileCitySelect.module.css";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { getCityList } from "../../src/slice/citySlice";
import { AiFillCloseCircle } from "react-icons/ai";
import { setCity } from "../../src/slice/citySlice";

function Card({
  values,
  cardid,
  city,
  setBookingPackId,
  setBookingPackName,
  setBookingPackPrice,
  setOpendrawer,
  setIsBookNow,
  setOpenCheckoutModal,
  setCityModal,
  package_or_tests
}) {
  const dispatch = useDispatch();
  const {
    id,
    name,
    offer_price,
    parameter,
    package_price,
    slug,
    package_city_prices,
    is_premium,
  } = values;

  const router = useRouter();
  const focusedCityRef = useRef(null);

  const mapToCart = (id) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      body: {
        package: id,
      },
    };
    dispatch(addToCart(data));
  };
  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const { citySelect } = useSelector((state) => state.city);

  const handleClick = () => {
    router.push( city && city != "" ? `/${city.toLowerCase()}/${package_or_tests}/${slug}` : `/${slug}`
    );
  };

   

  // for the drawer
  const [navCityLst, setNavCityLst] = useState("");
  const [cityDrawer, setCityDrawer] = useState(false);
  const openCityDrawer = () => setCityDrawer(true);
  const closeCityDrawer = () => setCityDrawer(false);

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  const cityState = useSelector((state) => state.city.citySelect);
  const [searchCity, setSearchCity] = useState("");
  const [displayCitySelect, setDisplayCitySelect] = useState(false);

  useEffect(() => {
    let city = localStorage.getItem("city");
    if (city) {
      dispatch(setCity(city));
      setSearchCity(city);
    } else {
    }
    !cities?.length && dispatch(getCityList());
  }, []);

  useEffect(() => {

    setNavCityLst(
      citiesObj?.cities?.map((val) => {
        return { name: val.replace("_", " "), value: val };
      })
    );
  }, [cities]);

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

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "_");
    setSearchCity(city);
    focusedCityRef.current = document.getElementById("city-list");
  };

  useEffect(() => {
    if (
      document.activeElement !== document.getElementById("header-city-input")
    ) {
      setSearchCity(cityState);
      document.getElementById("header-city-input").style.width = cityState
        ? cityState.length + 2 + "ch"
        : "12ch";
    }
  }, [displayCitySelect]);

  const handelCityNameClick = (city) => {

    // localStorage.setItem("city", city);
    // setSearchCity(city);
    // setSelectedCity(city);
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
    document.getElementById("header-city-input").blur();
  };

  const [screenWidth, setScreenWidth] = useState();
  useEffect(() => {
    if (window !== undefined) {
      setScreenWidth(window.screen.width);
    }
  }, [screenWidth]);

  return (
    <>
      <div
        className={
          is_premium
            ? `${styles.cardPremium} ${styles.card3}`
            : ` ${styles.card3} ${styles.card}`
        }
      >
        <div
          className={
            is_premium
              ? `${styles.premiumBg} ${styles.cardHeading}`
              : styles.cardHeading
          }
          onClick={handleClick}
        >
          {name.length > 40 ? `${name.substring(0, 40)}...` : name}
        </div>
        <div onClick={handleClick} className={styles.cardMiddle}>
          <ul>
            <li>
              {" "}
              <Image
                width={20}
                height={20}
                className={styles.checkIcon}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                alt=""
              />{" "}
              <span className={styles.checkpointsTxt}>
                Total no.of Tests - {parameter}{" "}
              </span>
            </li>
            <li>
              {" "}
              <Image
                width={20}
                height={20}
                className={styles.checkIcon}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                alt=""
              />{" "}
              <span className={styles.checkpointsTxt}>
                Quick Turn Around Time{" "}
              </span>
            </li>
            <li>
              {" "}
              <Image
                width={20}
                height={20}
                className={styles.checkIcon}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d216596-4708-4fe9-99bd-a51667e929ac.svg"
                alt=""
              />{" "}
              <span className={styles.checkpointsTxt}>
                Reporting as per NABL ISO guidelines{" "}
              </span>
            </li>
          </ul>
        </div>
        <hr style={{ width: "100%", opacity: "0.5" }} />
        <div className={styles.cardBottom}>
          <div
            className={
              is_premium
                ? "text_white font_bold font_14px"
                : `${styles.offerPriceTxt}`
            }
          >
            Offer Price:
          </div>
          <div className={`${styles.offerPriceValue}`}>
            <span
              className={
                is_premium
                  ? "text_secondary font_3ren font_bold"
                  : styles.offerPricenew
              }
            >
              {" "}
              ₹{" "}
              {package_city_prices?.offer_price
                ? package_city_prices?.offer_price
                : offer_price}
            </span>
            &nbsp; &nbsp;
            <span
              className={`${styles.oldPrice} ${
                is_premium ? "text_white" : ""
              } `}
            >
              ₹{" "}
              {package_city_prices?.package_price
                ? package_city_prices?.package_price
                : package_price}
            </span>
          </div>
          <div className={styles.addSection}>
            <button
              onClick={() => {
                if (localStorage.getItem("user")) {
                  if (citySelect == "") {
                    openCityDrawer();
                    return;
                  }
                  if (
                    familyCartData &&
                    familyCartData?.length > 0 &&
                    localStorage?.getItem("BookingAddress") &&
                    citySelect.toLowerCase().replace(" ", "-") !=
                      JSON.parse(localStorage?.getItem("BookingAddress"))
                        .areapincode?.city?.display_name?.toLowerCase()
                        .replace(" ", "-")
                  ) {
                    setOpenCheckoutModal(true);
                  } else {
                    setBookingPackId(id);
                    setBookingPackName(name);
                    setBookingPackPrice(
                      package_city_prices?.offer_price
                        ? package_city_prices?.offer_price
                        : offer_price
                    );
                    setOpendrawer(true);
                    setIsBookNow(true);
                    mapToCart(id);
                  }
                } else {
                  dispatch(setloginSliderstate(true));
                }
              }}
            >
              Book Now
            </button>
            <div
              onClick={() => {
                if (localStorage.getItem("user")) {
                  if (citySelect == "") {
                    openCityDrawer();
                    return;
                  }
                  if (
                    familyCartData &&
                    familyCartData?.length > 0 &&
                    localStorage?.getItem("BookingAddress") &&
                    citySelect.toLowerCase().replace(" ", "-") !=
                      JSON.parse(localStorage?.getItem("BookingAddress"))
                        .areapincode?.city?.display_name?.toLowerCase()
                        .replace(" ", "-")
                  ) {
                    setOpenCheckoutModal(true);
                  } else {
                    setBookingPackId(id);
                    setBookingPackName(name);
                    setBookingPackPrice(
                      package_city_prices?.offer_price
                        ? package_city_prices?.offer_price
                        : offer_price
                    );
                    setOpendrawer(true);
                    setIsBookNow(true);
                    mapToCart(id);
                  }
                } else {
                  dispatch(setloginSliderstate(true));
                }
              }}
              className={styles.hover}
            >
              {cardid?.includes(id) ? (
                <Image
                  width={50}
                  height={50}
                  className={styles.cartImg}
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b6578829-e177-4cbf-953d-837b4b23349d.svg"
                  alt=""
                />
              ) : (
                <Image
                  width={50}
                  height={50}
                  className={styles.cartImg}
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5bb9daa5-5ee2-489c-810d-d7a4dbc9f9aa.svg"
                  alt="emptycart"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {screenWidth > 720 ? (
        <>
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
                  <div className={cityStyles.current_city_div}>
                    <span>{cityState.replace("_", " ")}</span>
                    <AiFillCloseCircle
                      onClick={() => {
                        localStorage.removeItem("city");
                        dispatch(setCity(""));
                      }}
                    />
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
      ) : (
        <>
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
                  <div className={mobileCitySelectStyles.current_city_div}>
                    <span>{cityState.replace("_", " ")}</span>
                    <AiFillCloseCircle
                      onClick={() => {
                        localStorage.removeItem("city");
                        dispatch(setCity(""));
                      }}
                    />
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
                      localStorage.removeItem("city");
                      dispatch(setCity(""));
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
        </>
      )}
    </>
  );
}

export default Card;
