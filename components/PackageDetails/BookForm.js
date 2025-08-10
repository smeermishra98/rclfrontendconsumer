import React, { useEffect, useState, useRef } from "react";
import BookingSlide from "../../components/BookingSlide";
import { useDispatch, useSelector } from "react-redux";
import Modal from "react-responsive-modal";
import { getCityData } from "../../src/slice/BookingSlice";
import { getFamilyCartData } from "../../src/slice/CartPageSlice";
import { setCity } from "../../src/slice/citySlice";
import styles1 from "../../components/BestHealthPacks/BestHealthPacks.module.css";
import { addToCart } from "../../src/slice/BookingSlice";
import { useRouter } from "next/router";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { getFilteredCities } from "../../shared/utils";
import * as cityStyles from "../../components/Header/DesktopHeaderComponents/City/City.module.css";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { getCityList } from "../../src/slice/citySlice";
import { AiFillCloseCircle } from "react-icons/ai";
import styles from "./Bookform.module.css";
import { useCart } from "../../src/providers/cart";

const BookForm = (props) => {
  const focusedCityRef = useRef(null);
  const { items, setItemInCart } = props;
  const { cart, addPackageToCart } = useCart()

  const router = useRouter();
  const dispatch = useDispatch();
  const { citySelect } = useSelector((state) => state.city);
  const [hide, setHide] = useState(false);
  const [offerPrice, setOfferPrice] = useState(
    props.details?.package_city_prices
      ? props.details?.package_city_prices.offer_price
      : props.details?.offer_price
  );
  const [packagePrice, setPackagePrice] = useState(
    props.details?.package_city_prices
      ? props.details?.package_city_prices.package_price
      : props.details?.package_price
  );

  const getDiscount = () => {
    const discount = 100 - (offerPrice / packagePrice) * 100;
    return Math.floor(discount);
  };

  // const [calDiscount] = useState(getDiscount());

  const [PhelboCharges, setPhelboCharges] = useState(0);

  const [opendrawer, setOpendrawer] = useState(false);
  const [navCityLst, setNavCityLst] = useState("");
  const [cityModal, setCityModal] = useState(false);
  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);

  useEffect(() => {
    let cartItemsId = cart.map((cartItem) => cartItem?.product?.package?.id);
    setItemInCart([...cartItemsId]);
  }, [cart])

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
  }, []);

  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  //GETTING LOCAL CART DATA

  const [cityToSet, setCityToSet] = useState("");
  useEffect(() => {
    if (cityToSet != "") {
      localStorage.setItem("city", cityToSet);
      dispatch(setCity(cityToSet));
      setCityModal(false);
    }
  }, [cityToSet]);

  useEffect(() => {
    const offerAmt = props.details?.package_city_prices
      ? props.details?.package_city_prices.offer_price
      : props.details?.offer_price;
    setOfferPrice(offerAmt);
    setPackagePrice(
      props.details?.package_city_prices
        ? props.details?.package_city_prices.package_price
        : props.details?.package_price
    );
    if (offerAmt < props?.details?.min_booking_amount_for_phlebo) {
      setPhelboCharges(props?.details?.phlebo_cost);
    } else {
      setPhelboCharges(0);
    }
  }, [
    props.details?.id,
    props.details?.package_city_prices?.offer_price,
    props.details?.offer_price,
  ]);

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

  // useEffect(() => {
  //   if (!cityState) {
  //     setSearchCity("");
  //     localStorage.removeItem("city");
  //   } else {
  //     setSearchCity(cityState);
  //     localStorage.setItem("city", cityState);
  //   }
  //   document.getElementById("header-city-input").style.width = cityState
  //     ? cityState.length + 2 + "ch"
  //     : "12ch";
  // }, [cityState]);

  const handleSearchCityChange = (e) => {
    const city = e.target.value.replace(" ", "_");
    setSearchCity(city);
    focusedCityRef.current = document.getElementById("city-list");
  };
  //commented to resolve bug======{{{need to uncomment if needed}}}
  // useEffect(() => {
  //   if (
  //     document.activeElement !== document.getElementById("header-city-input")
  //   ) {
  //     setSearchCity(cityState);
  //     document.getElementById("header-city-input").style.width = cityState
  //       ? cityState.length + 2 + "ch"
  //       : "12ch";
  //   }
  // }, [displayCitySelect]);

  const handelCityNameClick = (city) => {
    dispatch(setCity(city != "" ? city : ""));
    setDisplayCitySelect(false);
    document.getElementById("header-city-input").blur();
  };

  useEffect(() => {
    setNavCityLst(
      citiesObj?.cities?.map((val) => {
        return { name: val.replace("_", " "), value: val };
      })
    );
  }, [cities]);

  const handelBtnClick = (card) => {
    if (items.includes(card?.id)) {
      router.push("/checkout");
    } else {
      addPackageToCart(card)

      // const userDetails = JSON.parse(localStorage.getItem("user"));
      // const token = userDetails && userDetails?.token;
      // window.Moengage?.track_event("add_to_cart", {
      //   item_id: card?.id,
      //   item_name: card?.name,
      //   affiliation: "Redcliffe labs",
      //   currency: "INR",
      //   item_brand: "Redcliffe labs",
      //   item_category: card?.package_or_test,
      //   price: card?.package_city_prices?.offer_price ?? card?.offer_price,
      // });
      // if (token) {
      //   const Cart_Body_data = {
      //     token: token,
      //     body: {
      //       package: card?.id,
      //     },
      //   };
      //   dispatch(SingleAddtocart(Cart_Body_data));
      // }

      // if (localCart.length === 0) {
      //   const body = {
      //     id: card?.id,
      //     package: card,
      //   };
      //   dispatch(setCart([body]));
      //   setItemInCart([body?.id]);
      // } else {
      //   let filterArray =
      //     Array.isArray(localCart) &&
      //     localCart.filter((values) => {
      //       return values?.id !== card.id;
      //     });
      //   const body = {
      //     id: card?.id,
      //     package: card,
      //   };
      //   if (!filterArray) filterArray = [];
      //   const finalCartArray = [...filterArray, body];
      //   let newArray = [];

      //   finalCartArray.map((item) => {
      //     newArray.push(item?.id);
      //   });
      //   setItemInCart(newArray);
      //   dispatch(setCart(finalCartArray));
      // }
    }
  };

  return (
    <>
      <div className={`${styles1.stick_bookform} bookform`}>
        <div className={`bookForm w_100 toggle ${styles.bookform_box}`}>
          <div className={styles.bookform_innerDiv}>
            <div className="form_price  d_AIC d_flex d_JSB">
              <div className={`d_flex ${styles.bookform_priceDiv}`}>
                <span className={`font_3ren font_bold ${styles.offerPrice}`}>
                  ₹{offerPrice}{" "}
                </span>
                {getDiscount() === 0 ? null : (
                  <span
                    className={styles.packagePrice}
                    style={{ textDecoration: "line-through" }}
                  >
                    ₹{packagePrice}
                  </span>
                )}
              </div>
              {getDiscount() === 0 ? null : (
                <div className={styles.discount_div}>
                  <p className={styles.discount}>
                    <span>{getDiscount()}%</span>
                    <br /> OFF
                  </p>
                </div>
              )}
            </div>
            <div className={hide ? "hide " : "show toggle"}>
              {/* <div className="border_botom" /> */}

              {/* <div
                className={`d_flex d_JSB normal_text ${styles.sampleCollectionCharges_div}`}
              >
                <p>Sample Collection Charges</p>
                {offerPrice > props?.details?.min_booking_amount_for_phlebo ? (
                  <span className={styles.phelboChargesFree}>FREE</span>
                ) : (
                  <span className={styles.phelboCharges}>₹{PhelboCharges}</span>
                )}
              </div> */}
              <div className="border_botom" />
              <div
                className={`d_flex d_JSB font_bold normal_text ${styles.sampleCollectionCharges_div}`}
              >
                <p>Offer Price </p>
                <p className={styles.aquaColor}>₹{offerPrice}</p>
              </div>
            </div>
          </div>
          <div
            className={`${styles.finalAmount} ${styles.cardSubFooterHighlight}`}
          >
            <div className="d_flex d_JSB font_bold font_2ren">
              <span>Amount to be paid </span>
              <span>₹{offerPrice} </span>
            </div>
          </div>
          {/* Price Breakup Hide or Show */}
          {/* <div
            onClick={() => setHide(!hide)}
            className="bg_light px-1 text_secondary py-1 normal_text d_flex d_JSB d_AIC"
          >
            <p>{hide ? "Show" : "Hide"} Price Breakup</p>
            <span className="d_flex">
              <BsChevronDown />
            </span>
          </div> */}
          <div className={styles.buttonBox}>
            {/* {packagePrice - (offerPrice + PhelboCharges) > 0 ? (
            <p className="normal_text text_secondary font_bold">
              YOU SAVED ₹{packagePrice - offerPrice} ON THIS BOOKING!
            </p>
          ) : null} */}
            <span className={styles.noted}>
              *inclusive of all the taxes, fees and subject to availability
            </span>

            <button
              onClick={() => handelBtnClick(props?.details)}
              className="btn w-100 text_white font_2ren btn-primary"
            >
              {items.includes(props?.details?.id) ? "GO TO CART" : "ADD"}
            </button>
          </div>
        </div>
        {/* <div className="box my-1">
          {packagePrice - (offerPrice + PhelboCharges) > 0 ? (
            <p className="normal_text text_secondary font_bold">
              YOU SAVED ₹
              {packagePrice - offerPrice - props?.details?.phlebo_cost} ON THIS
              BOOKING!
            </p>
          ) : null}

          <button
            onClick={() => handelBtnClick(props?.details)}
            className="btn w-100 text_white font_2ren my-1 btn-primary"
          >
            {items.includes(props?.details?.id) ? "Go to Cart" : "Add to cart"}
          </button>
        </div> */}
      </div>

      <BookingSlide
        open={opendrawer}
        bookingPackName={props.details?.name}
        bookingPackPrice={offerPrice}
        bookingPackId={props.details?.id}
        close={() => {
          setOpendrawer(false);
        }}
        position={"left"}
      />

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

      <Modal
        closeOnEsc={true}
        classNames={{ modal: `${styles1.modal}` }}
        open={openCheckoutModal}
        onClose={() => setOpenCheckoutModal(false)}
        center
      >
        <div className={styles1.modalContent}>
          <h2 className={styles1.modalHead}>Cart Not Empty?</h2>

          <span className={styles1.cnfMsg}>
            You have pending items in your cart for different location?
          </span>

          <div className={styles1.modalBtn}>
            <button
              className={styles1.modalBtnConf}
              onClick={() => {
                router.push("/cart");
              }}
              style={{ width: "150px" }}
            >
              Checkout My Cart
            </button>
            <button
              className={styles1.modalBtnNo}
              onClick={() => {
                setOpenCheckoutModal(false);

              }}
            >
              Keep Browsing
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default BookForm;
