import React, { useState, useEffect, useRef } from "react";
import Image from "next/legacy/image";
import * as styles from "./BestHealthPacks.module.css";
import { AiOutlineRight } from "react-icons/ai";
import { getCityData } from "../../src/slice/BookingSlice";
import { useSelector, useDispatch } from "react-redux";
import { Modal } from "react-responsive-modal";
import Link from "next/link";

import { useRouter } from "next/router";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import { setCity } from "../../src/slice/citySlice";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { getFilteredCities } from "../../shared/utils";
import * as cityStyles from "../../components/Header/DesktopHeaderComponents/City/City.module.css";
import * as mobileCitySelectStyles from "../../components/Header/MobileHeaderComponents/MobileCitySelect/MobileCitySelect.module.css";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { getCityList, setCitySliderState } from "../../src/slice/citySlice";
import { AiFillCloseCircle } from "react-icons/ai";
import { useCart } from "../../src/providers/cart";

const BestHealthPacks = (props) => {
  const router = useRouter();
  const { cart, addPackageToCart } = useCart()
  const [focusedCards, setFocusedcards] = useState(false);
  const [showRighbtn, setShowRightbtn] = useState(false);
  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);
  const closeCheckoutModal = () => {
    setOpenCheckoutModal(false);
  };
  const [itemInCart, setItemInCart] = useState([]);

  const focusedCityRef = useRef(null);
  const dispatch = useDispatch();
  const { citySelect } = useSelector((state) => state.city);

  useEffect(() => {
    let tmpItemsInCart = cart.map((cartItem)=>cartItem?.product?.package?.id);
    setItemInCart([...tmpItemsInCart]);
  }, [cart])

  const scrollLeft = () => {
    const element = window.document.querySelector("#cards");
    element.scrollLeft += 330;
  };

  const scrollRight = () => {
    const element = window.document.querySelector("#cards");
    element.scrollLeft -= 330;
  };

  const handleScroll = () => {
    const element = window.document.querySelector("#cards");
    element.addEventListener(
      "scroll",
      (event) => {
        if (element.scrollLeft < 50) {
          setShowRightbtn(false);
        } else {
          setShowRightbtn(true);
        }
        if (element.scrollLeft > 100) {
          setFocusedcards(true);
        } else {
          setFocusedcards(false);
        }
      },
      { passive: true }
    );
  };

  const [navCityLst, setNavCityLst] = useState("");
  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      city: citySelect == undefined ? "" : citySelect,
    };

    dispatch(getCityData());
    if (user?.token) {
      dispatch(getFamilyCartData(data));
    }
  }, [citySelect]);

  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  let hideSearch = false;
  useEffect(() => {
    hideSearch = true;
  }, []);

  // for the drawer
  const [cityDrawer, setCityDrawer] = useState(false);
  const openCityDrawer = () => setCityDrawer(true);
  const closeCityDrawer = () => setCityDrawer(false);

  useEffect(() => {
    if (cityDrawer === true) {
      dispatch(setCitySliderState(true))
    } else {
      dispatch(setCitySliderState(false))
    }
  }, [cityDrawer])

  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  const cityState = useSelector((state) => state.city.citySelect);
  const [searchCity, setSearchCity] = useState("");
  const [displayCitySelect, setDisplayCitySelect] = useState(false);
  const [localCart, setLocalCart] = useState([]);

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

  // useEffect(() => {
  //   if (!cityState) {
  //     setSearchCity("");
  //     localStorage.removeItem("city");
  //   } else {
  //     setSearchCity(cityState);
  //     localStorage.setItem("city", cityState);
  //   }
  //   document.getElementById("header-city-input")?.style.width = cityState
  //     ? cityState.length + 2 + "ch"
  //     : "12ch";
  // }, [cityState]);

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "_");
    setSearchCity(city);
    focusedCityRef.current = document.getElementById("city-list");
  };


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
      <div className={styles.arrows}>
        {showRighbtn ? (
          <button onClick={scrollRight}>
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 1024 1024"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M724 218.3V141c0-6.7-7.7-10.4-12.9-6.3L260.3 486.8a31.86 31.86 0 0 0 0 50.3l450.8 352.1c5.3 4.1 12.9.4 12.9-6.3v-77.3c0-4.9-2.3-9.6-6.1-12.6l-360-281 360-281.1c3.8-3 6.1-7.7 6.1-12.6z"></path>
            </svg>
          </button>
        ) : null}
        <button style={{ float: "right" }} onClick={scrollLeft}>
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 1024 1024"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M765.7 486.8L314.9 134.7A7.97 7.97 0 0 0 302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 0 0 0-50.4z"></path>
          </svg>
        </button>
      </div>
      <div
        className={
          focusedCards
            ? `${styles.container} ${styles.blueBg}`
            : styles.container
        }
      >
        {!focusedCards ? (
          <div className={styles.title}>
            <div className={styles.starryTxt}>
              {" "}
              <Image
                width={28}
                height={28}
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/516ee914-9798-4d7e-b438-cdeaac91e30d.svg"
                alt=""
              ></Image>{" "}
              India&apos;s Trusted Lab Network
            </div>
            {props.title ?? <p>Best Health <br /> Packages in India</p>}

          </div>
        ) : null}
        <div className={styles.titleMobile}>
          <div className="trustedLabDiv">
            <Image
              width={20}
              height={20}
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/516ee914-9798-4d7e-b438-cdeaac91e30d.svg"
              alt=""
            />
            &nbsp; India &apos;s Trusted Lab Network
          </div>
          <div className={styles.bestHealthTxt}>
            Best Health Packages in India
          </div>
        </div>
        <div
          id="cards"
          onScroll={handleScroll}
          className={styles.cardContainer}
        >


          {props?.props?.map((card, i) => {
            // const cardData = {
            //   id: 12,
            //   name: "Smart Full Body Checkup",
            //   package_price: 1499,
            //   offer_price: 699,
            //   package_city_prices: null,
            //   parameter: 82,
            //   description:
            //     "Complete Hemogram (27 tests), Thyroid Tests (3 tests), Urine Routine & Microscopy (23 tests), Liver Function Tests (12 tests), Kidney Function Tests (10 tests), Lipid Profile Tests (9 tests), Blood Sugar Fasting",
            //   is_addon: false,
            //   addon_price: null,
            //   org_type: "homedx",
            //   package_center_prices: null,
            //   package_center_address_prices: null,
            //   available: null,
            //   min_booking_amount_for_phlebo: 99,
            // };
            return (
              // <CityCard data={cardData} />
              <div key={i} className={styles.card}>

                <div
                  onClick={() => {
                    router.push(`/${citySelect.toLowerCase()}/package/${card?.slug}`)
                  }}
                  className={`${styles.cardHeading} text_dark `}

                >
                  <Link
                    className="text_dark"
                    href={
                      `/${citySelect.toLowerCase()}/package/${card?.slug}`
                    }
                  >
                    {card?.name}
                  </Link>
                </div>
                <div
                  onClick={() => {
                    router.push(`/${citySelect.toLowerCase()}/package/${card?.slug}`)
                  }}
                  className={styles.cardMiddle}
                >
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
                        Total no.of Tests - {card?.parameter}{" "}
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
                  <div className={styles.flxGrp}>
                    <div className={styles.offerPriceTxt}>Offer Price:</div>
                    <div className={styles.offerPriceValue}>
                      <span className={styles.offerPricenew}>
                        {" "}
                        ₹
                        {card?.package_city_prices
                          ? (card?.package_city_prices?.offer_price)
                          : (card?.offer_price)}
                      </span>
                      <span className={styles.oldPrice}>
                        ₹
                        {card?.package_city_prices
                          ? (card?.package_city_prices?.package_price)
                          : (card?.package_price)}
                      </span>
                    </div>
                  </div>

                  <div className={styles.addBtn} >
                    <button style={itemInCart.length > 0 && itemInCart.includes(card?.id) ? { background: "#31ccb0" } : null} onClick={() => addPackageToCart(card)} > {itemInCart.length > 0 && itemInCart.includes(card?.id) ? "Added" : "Add"}</button>
                  </div>
                </div>
              </div>
            );
          })}
          <div
            onClick={() => {
              router.push(`/health-checkup-packages/${citySelect}`);
            }}
            className={`${styles.card} ${styles.card1} ${styles.viewAll}`}
          >
            <span
              style={{
                zIndex: "3",
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              {" "}
              View All <AiOutlineRight />
            </span>
          </div>
        </div>
        <div
          onClick={() => {
            router.push(`/health-checkup-packages/${citySelect}`);
          }}
          className={styles.viewAllmob}
        >
          <button>View All</button>
        </div>
        {/* <BookingSlide
          open={opendrawer}
          close={() => {
            setOpendrawer(false);
          }}
          position={"left"}
          bookingPackName={bookingPackName}
          bookingPackPrice={bookingPackPrice}
          bookingPackId={bookingPackId}
          isBookNow={isBookNow}
        /> */}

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
                  <FaSearch
                    style={{ marginLeft: "0.5rem", color: "#E5184E" }}
                  />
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
                      <span className={cityStyles.noCitysss}>
                        No city found
                      </span>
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
      </div>
      <Modal
        closeOnEsc={true}
        classNames={{ modal: `${styles.modal}` }}
        open={openCheckoutModal}
        onClose={closeCheckoutModal}
        center
      >
        <div className={styles.modalContent}>
          <h2 className={styles.modalHead}>Cart Not Empty?</h2>

          <span className={styles.cnfMsg}>
            You have pending items in your cart for different location?
          </span>

          <div className={styles.modalBtn}>
            <button
              className={styles.modalBtnConf}
              onClick={() => {
                router.push("/cart");
              }}
            >
              Checkout My Cart
            </button>
            <button className={styles.modalBtnNo} onClick={closeCheckoutModal}>
              Keep Browsing
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default BestHealthPacks;
