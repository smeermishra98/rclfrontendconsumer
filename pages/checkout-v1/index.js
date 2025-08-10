import React, { useState, useEffect } from "react";
import Header from "../../components/Header";
import { useRouter } from "next/router";
import Image from "next/legacy/image";
import Loader from "../../assets/Loader/Loader.gif";
import styles from "./checkout.module.css";
// import BotttomLogin from "../../components/BottomLogin/BottomLogin";
import { IoChevronBack } from "react-icons/io5";
import {
  PackageDetailsCard,
  AddMore,
  UserAddressDetails,
} from "../../components/checkout";

import {
  setloginSliderstate,
  selectloginSlider,
  selectOnCloseDisableLoginSlider,
  selectVerifySlider,
} from "../../src/slice/LoginPageSlice";
import { getCustomerDashboard } from "../../src/slice/customerDashboardSlice";
import ToggleComponents, {
  AddressForm,
  SlotComponent,
  PaymentMethod,
  OfferDiv,
  PackageDetailsDrawer,
  CoupnDrawer,
} from "../../components/checkout/ToggleComponents";
import ExistingAddressForm from "../../components/checkout/AddressForm";
import { toogleDivs } from "../../components/checkout/data";
import { useDispatch, useSelector } from "react-redux";
import {
  getLocalCart,
  setCart,
  setBookingDetails,
  getBookingProcess,
  setIsDisableLocality,
} from "../../src/slice/localcartSlice";
import { BillSummary } from "../../components/BillSummary";
import {
  getRedCash,
  getFamilyCartData,
} from "../../src/slice/CartPageSlice";
import {
  getCart,
  getMembers,
  getAddresses,
} from "../../src/slice/BookingSlice";
import Drawer from "@mui/material/Drawer";
import AlertModal from "../../components/alertModal/alertModal";
import { setCity } from "../../src/slice/citySlice";
import {
  selectSelectedAddress,
  setSelectedAddress,
} from "../../src/slice/userSlice";

// ---------------------FOR VIP MEMBERSHIP----------------------
import IsVIPMember from "../../components/homepage/membership/isVIPMember";
import MembershipSaving from "../../components/homepage/membership/MembershipSaving";
// ---------------------FOR VIP MEMBERSHIP----------------------

// let addressChangeTimeoutId = "";
// let userAddressInitialized = false;

function Index({ props }) {
  const [login, setLogin] = useState(false);
  const userDetails = useSelector((state) => state.loginPageSlice);
  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const { giftCardDetails } = useSelector((state) => state.BookingSlice);
  const couponData = useSelector((state) => state.CartPageSlice.couponCode);
  const [alertMessage, setAlertMessage] = useState("");
  const [offerDetails, setOfferDetails] = useState({
    type: "",
    method: {},
  });
  const redCash = useSelector((state) =>
  state.CartPageSlice?.redCash?.length && state.CartPageSlice?.redCash[0]?.coins
      ? state.CartPageSlice?.redCash[0]?.coins
      : 0
  );

  const referral = useSelector(
    (state) =>
      state.referralSlice?.total_balance && state.referralSlice?.total_balance
  );

  const cumulativePrice = useSelector(
    (state) => state?.LocalCartSlice?.BookingDetails?.cumulativeOfferPrice
  );

  // -----------FOR USER ADDRESSES-----------------
  const [activeAddress, setActiveAddress] = useState("");
  const userAddresses = useSelector((state) => state.BookingSlice.addresses);
  const BookingProcess = useSelector(getBookingProcess);
  const [filteredAddresses, setFilteredAddresses] = useState([]);
  // const [initialized, setInitialized] = useState(false);

  const selectedAddress = useSelector(selectSelectedAddress);

  useEffect(() => {
    // if(!initialized){
    if (Array.isArray(userAddresses)) {
      const newFilteredAddresses = userAddresses.filter((address) =>
        address?.latitude ? true : false
      );

      if (selectedAddress) {
        setActiveAddress(selectedAddress);
        dispatch(
          setBookingDetails({
            ...BookingProcess,
            selectedAddress: selectedAddress,
          })
        );
      } else if (newFilteredAddresses.length) {
        const newAddress = newFilteredAddresses[0];
        const newCity =
          newAddress?.city?.display_name.replaceAll(" ", "_") ?? "Delhi";
        localStorage.setItem("city", newCity);
        setActiveAddress(newAddress);
        dispatch(
          setBookingDetails({ ...BookingProcess, selectedAddress: newAddress })
        );
        dispatch(setCity(newCity));
        dispatch(setSelectedAddress(newAddress));
        // setInitialized(true);
        // userAddressInitialized = true;
        // addressChangeTimeoutId && clearTimeout(addressChangeTimeoutId);
        // addressChangeTimeoutId = setTimeout(()=>{
        //   dispatch(setBookingDetails({...BookingProcess,selectedAddress : newAddress }))
        //   // setInitialized(false);
        // },[10000])
      } else {
        setActiveAddress(null);
        dispatch(
          setBookingDetails({ ...BookingProcess, selectedAddress: null })
        );
        dispatch(setSelectedAddress(null));
      }

      setFilteredAddresses(newFilteredAddresses);
    } else {
      setFilteredAddresses([]);
      setActiveAddress(null);
      dispatch(setBookingDetails({ ...BookingProcess, selectedAddress: null }));
    }
    // }
  }, [userAddresses]);

  // ----------- END FOR USER ADDRESSES-----------------

  const [ArrayState, setArrayState] = useState([]);

  /// PROCESS VALIDATE STATES
  const [patientAndpackageValidate, setPatientAndPackageValidate] =
    useState(false);
  const [slotValidate, setslotAddressValidate] = useState(false);
  const [AddressValidate, setAddressValidate] = useState(false);
  //getting screen width
  const [windowWidth, setWidth] = useState(480);

  const [showLogin, setShowLogin] = useState(false);

  const router = useRouter();

  useEffect(() => {
    if (window.screen) {
      setWidth(window.screen.width);
    }
    if (screen?.width) {
      setWidth(screen?.width);
    }
  }, []);

  useEffect(() => {
    setArrayState(toogleDivs);
    // }
  }, [login]);

  //getting screen width///
  const [openDrawer, setDrawer] = useState({ type: "newAdd", drawer: false });
  const [packageDetailsDrawer, setPackageDetailDrawer] = useState(false);
  const [activeToggle, setActiveToggle] = useState("");
  const [cartLength, setCartLength] = useState([]);
  const { citySelect } = useSelector((state) => state.city);
  const [coupnDrawer, setCoupnDrawer] = useState(false);
  const [coupnArray, setCoupnArray] = useState([]);
  const [toggle, setToggle] = useState(2);
  const [packsId, setPacksid] = useState([]);
  useEffect(() => {
    let packageArray = [];
    if (cartLength && cartLength.length > 0) {
      cartLength.map((x) => {
        packageArray.push(x.package?.id);
      });
      setPacksid(packageArray);
    }
  }, [cartLength]);
  useEffect(() => {
    if (couponData && couponData.results) {
      const filteredOnType = couponData.results.filter((coupns) => {
        return coupns.org_type === "homedx" && coupns.is_active === true;
      });
      setCoupnArray(filteredOnType);
    }
  }, [couponData]);

  const packageParmasDetails = useSelector((state) => state.packageSlice);
  const onCloseLoginSliderDeactive = useSelector(
    selectOnCloseDisableLoginSlider
  );

  const { packageParams } = packageParmasDetails;

  const [packageDetails, setPackageDetail] = useState("");

  const cartDataApi = useSelector((state) => state.BookingSlice);
  const { cartLoading, cartData, members } = cartDataApi;
  const [localCart, setLocalCart] = useState([]);
  const selectedCity = citySelect ?? "delhi";
  const reduxCart = useSelector(getLocalCart);
  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  // ---------------------FOR VIP MEMBERSHIP----------------------
  const VIP_Status = useSelector((state)=>state.user.VIP_Status)
  const [savingWithMembership, setSavingWithMembership] = useState(0);
  // ---------------------END FOR VIP MEMBERSHIP----------------------

  const dispatch = useDispatch();

  // useEffect(()=>{
  //   dispatch(
  //     setBookingDetails({ ...BookingProcess, selectedAddress: {} })
  //   );
  // },[])

  useEffect(() => {
    const localHostcart = undefined; // JSON.parse(localStorage.getItem("localCart"));
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    try {
      // var citySelect = "";
      if (token) {
        setLogin(true);
        const data = {
          token: token,
          city: selectedCity == undefined ? "" : selectedCity,
        };

        dispatch(setCart((cartData && cartData?.length && cartData[0]?.product) ?? []));
        // dispatch(getCouponCode(data));
      } else {
      }
    } catch {
      //console.log("User Details Not Found")
    }
  }, [login, userDetails, cartLoading]);
  const [Loading, setLoading] = useState(true);

  // -----------------USED IN CRITEO TRACKING-------------

  const getQuantity = (packageId) => {
    let quantity = 1;

    if (Array.isArray(familyCartData)) {
      let len = familyCartData.length;
      for (let i = 0; i < len; i++) {
        if (familyCartData[i]?.product?.package.id === packageId) {
          quantity = familyCartData[i]?.members.length;
          break;
        }
      }
    }
    return Math.max(1, quantity);
  };

  const getCartItemsData = () => {
    let criteoArrayLocal = [];
    Array.isArray(reduxCart) &&
      reduxCart.forEach((item) => {
        // console.log({ id : item?.package?.id, price: item?.package?.package_price , quantity: item?.members?.length },">>>>>")
        let id = item?.package?.id,
          price =
            item?.package?.package_city_prices?.offer_price ??
            item?.package?.offer_price,
          quantity = getQuantity(item?.package?.id);

        criteoArrayLocal.push(`i=${id}&pr=${price}&q=${quantity}`);
      });
    // console.log(criteoArrayLocal, ">>>>>")
    return criteoArrayLocal;
  };

  const compArray = (array1, array2) => {
    let res =
      array1.length === array2.length &&
      array1.every((value, index) => value === array2[index]);
    // array1.every((value, index) => {
    //   if (
    //     value.id === array2[index].id &&
    //     value.price === array2[index].price &&
    //     value.quantity === array2[index].quantity
    //   )
    //     return true;
    //   return false;
    // });
    // console.log("res", !!res);
    return !!res;
  };

  const criteoCartTracking = () => {
    let newCartItemsData = getCartItemsData();
    if (
      window &&
      newCartItemsData?.length &&
      (!window.cartItemsData ||
        !compArray(window.cartItemsData, newCartItemsData))
    ) {
      // --------------------CRITEO SCRIPT---------------------

      window.criteo_q = window.criteo_q || [];
      var deviceType = /iPad/.test(navigator.userAgent)
        ? "t"
        : /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(
            navigator.userAgent
          )
        ? "m"
        : "d";
      window.criteo_q.push(
        { event: "setAccount", account: 95815 },
        { event: "setSiteType", type: deviceType },
        { event: "viewBasket", item: newCartItemsData }
      );
      // ---------------END CRITEO SCRIPT-------------------

      window.cartItemsData = newCartItemsData;
    }
  };

  useEffect(() => {
    criteoCartTracking();
  }, [reduxCart, familyCartData]);
  // ---------------END-----------------------

  useEffect(() => {
    if (login) {
      if (
        cartDataApi &&
        cartDataApi?.cartData[0] &&
        cartDataApi?.cartData[0].product &&
        cartDataApi?.cartData[0].product.length > 0
      ) {
        setCartLength(cartDataApi?.cartData[0]?.product);
        setLoading(false);
      } else {
        setCartLength([]);
        setLoading(false);
      }
    } else {
      if (reduxCart.length > 0) {
        setCartLength(reduxCart);
      } else {
        setCartLength([]);
      }

      setLoading(false);
    }
  }, [cartDataApi, reduxCart]);

  // useEffect(() => {
  //   const localHostcart = JSON.parse(localStorage.getItem("localCart"));

  //   const userDetails = JSON.parse(localStorage.getItem("user"));
  //   const token = userDetails && userDetails?.token;

  //   if (login) {
  //     setCartLength(cartData[0]?.product);
  //   } else {
  //     if (reduxCart.length > 0) {
  //       setCartLength(reduxCart);
  //       setLoading(false)
  //     } else {
  //       setCartLength(localHostcart);
  //       setLoading(false);
  //     }
  //   }
  // }, [login, reduxCart]);

  useEffect(() => {
    const localHostcart = undefined; //JSON.parse(localStorage.getItem("localCart"));

    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    if (login) {
      const data = {
        token: token,
        city: selectedCity == undefined ? "" : selectedCity,
      };
      dispatch(getFamilyCartData(data));
      dispatch(getCustomerDashboard(data));
      dispatch(getCart(data));
      dispatch(getMembers(data));
      dispatch(getRedCash(data));
      dispatch(getAddresses(data));
      // dispatch(setCart(cartData[0]?.product)) 
    }
  }, [login]);

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    if (token) {
      const data = {
        token: token,
        city: selectedCity == undefined ? "" : selectedCity,
      };
      dispatch(getFamilyCartData(data));
      dispatch(getCart(data));
    }
  }, [selectedCity]);

  const [editableAddress, setEditableAdreess] = useState({});

  const [checkOldAddress, setCheckOldAddress] = useState(true);
  // console.log("checkOldAddress", checkOldAddress);

  const checkValidAddr = [];

  return (
    <div className="checkout__parent__container">
      {windowWidth > 700 && <Header />}

      {Loading ? (
        <div className="loaderParent">
          <img src={Loader.src} />
        </div>
      ) : cartLength?.length > 0 ? (
        <div className="checkout__sub__parent_container">
          {/* <div className=""> */}
          <div className={`${styles.checkoutDiv}`}>
            <div className={`${styles.leftSide}`}>
              {/* <LoginStatus /> */}

              {windowWidth < 700 && (
                <div className="checkout__header">
                  <IoChevronBack
                    onClick={() => {
                      if (router?.back?.length) {
                        router.back();
                      } else {
                        router.push("/");
                      }
                      // router.push(
                      //   `/${selectedCity
                      //     .replace(" ", "_")
                      //     .toLowerCase()}/package`
                      // )
                    }}
                  />
                  <span> Cart </span>
                </div>
              )}

              {cartLength && cartLength.length > 0 ? (
                cartLength.map((cartData, index) => {
                  return (
                    <div className="package__deatils__card__parent" key={index}>
                      <PackageDetailsCard
                        setShowLogin={setShowLogin}
                        res={cartData.package}
                        alertMessage={alertMessage}
                        setAlertMessage={setAlertMessage}
                        cartArray={cartLength}
                        main={cartData}
                        cartIdLogin={cartData?.id}
                        statusCheck={setPatientAndPackageValidate}
                        remove={setCart}
                        members={members}
                        setPackageDetailDrawer={setPackageDetailDrawer}
                        setSelectedPacakge={setPackageDetail}
                      />
                      {/* <ImportantMessage res={cartData} /> */}
                      <AlertModal
                        alertMessage={alertMessage}
                        setAlertMessage={setAlertMessage}
                      />
                    </div>
                  );
                })
              ) : (
                <p>No items added to cart</p>
              )}
              <AddMore />

              {login ? (
                <>
                  <div className="address__form__wrapper">
                    <div className="address__form__wrapper_tag">
                      <h4>Add address</h4>
                      <p>Your sample will be collected as per details</p>
                    </div>
                    {filteredAddresses.length > 0 ? (
                      filteredAddresses.map((address) => {
                        if (address?.latitude !== address?.longitude) {
                          return (
                            <UserAddressDetails
                              key={address.id}
                              addressDetails={address}
                              activeAddress={activeAddress}
                              setActiveAddress={setActiveAddress}
                              arrayEditStateFunc={setEditableAdreess}
                              editFun={setDrawer}
                              // eloc={eloc !== "" && eloc}
                            />
                          );
                        }
                      })
                    ) : (
                      <ExistingAddressForm
                        windowWidth={windowWidth}
                        title={"Address"}
                        setDrawer={setDrawer}
                        desc={"Your sample will be collected as per detailss"}
                        citySelected={selectedCity}
                        checkOldAddress={checkOldAddress}
                      />
                    )}

                    {filteredAddresses.length ? (
                      <p
                        onClick={() => {
                          setDrawer({ drawer: true, type: "addNew" });
                          setEditableAdreess("");
                          dispatch(setIsDisableLocality(false));
                        }}
                        className="checkout__add__address__btn cur_pointer"
                      >
                        + Add Address
                      </p>
                    ) : null}
                  </div>
                  <div className="my-1">
                    <SlotComponent
                      title="Slot"
                      desc="Choose the slot of your preference"
                      activeAddress={activeAddress}
                    />
                  </div>

                  <OfferDiv
                    title="Offers"
                    desc="Get the most out of our offers"
                    events={{ coupnDrawer, setCoupnDrawer }}
                    redcash={redCash}
                    referral={referral}
                    cumulativePrice={cumulativePrice}
                    cartLength={cartLength}
                  />
                </>
              ) : (
                toogleDivs.map((togler, index) => {
                  return (
                    <div
                      key={index}
                      onClick={() => dispatch(setloginSliderstate(true))}
                      className="w_90 mx_auto"
                    >
                      <ToggleComponents
                        title={togler.title}
                        desc={togler.desc}
                        toggleFun={setActiveToggle}
                        activeToggle={activeToggle}
                        openDrawer={openDrawer}
                        drawerFun={setDrawer}
                      />
                    </div>
                  );
                })
              )}

              <Drawer
                anchor={windowWidth > 780 ? "right" : "bottom"}
                open={openDrawer.drawer}
                onClose={() => {
                  setDrawer({ drawer: false, type: "addNew" }),
                    setEditableAdreess("");
                }}
              >
                <div className={styles.navLine} />
                {/* {activeToggle === "Address" ? ( */}
                <AddressForm
                  windowWidth={windowWidth}
                  title={"ADD ADDRESS"}
                  setDrawer={setDrawer}
                  openDrawer={openDrawer}
                  editableAddress={editableAddress}
                  desc={"Your sample will be collected as per details"}
                  citySelected={selectedCity}
                />
              </Drawer>
            </div>

            <div className="checkout__right__side__panel__container">
              <div className="checkout__bill__summary__wrapper">
                 {!VIP_Status ? <MembershipSaving savingWithMembership={savingWithMembership} /> : null}
                <BillSummary
                  setShowLogin={setShowLogin}
                  details={cartLength}
                  offerDetails={offerDetails}
                  setSavingWithMembership={setSavingWithMembership}
                  savingWithMembership={savingWithMembership}
                />
              </div>
              {login ? (
                <PaymentMethod title="Payment" desc="Select Payment options" />
              ) : (
                ""
              )}
            </div>
          </div>
          {/* </div> */}
          {/* <div className=''>

                        <div className={`${styles.mobileDetails}  boxShadow   d_AIC d_JSB normal_text p-2`}>
                            <div>
                                <p className='font_bold text_dark'>₹600.0</p>
                                <p className='text_secondary '>VIEW DETAILED BILL <BsChevronUp /></p>
                            </div>
                            <button className=' border p-1 normal_text clickAfter text_white   bg_disable'>Confirm Order</button>
                        </div>
                    </div> */}

          {/** ADD THIS COMPONENT WHERE U WANT TO ADD CART REDIRECTION*  outside this div*/}
          {/* <CartRedirect /> */}
        </div>
      ) : (
        <div className="w-100 d_flex d_JCC d_AIC flex_colmn">
          <div className={styles.cartImg}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/dc2c4338-9b68-4b36-9c43-2969dca2665a.svg"
              width={320}
              height={320}
              alt="cart image"
              layout="responsive"
            />
          </div>
          <div className="normal_text text_dark ">
            <h2 className="font_bold d_flex d_JCC">Your Cart is Empty! {}</h2>
            {/* <p className={`${styles.font_2rem} ${styles.cartmsg} my-2`}>
              There are no items in your cart. Explore and add packages!
            </p> */}
            <span
              className="btn btn-primary  w_80 mx_auto d_flex d_AIC d_JCC text_white"
              onClick={() => {
                window.screen.width < 480
                  ? router.push(`/search`)
                  : router.push(`/${citySelect.toLowerCase()}/package`);
              }}
              style={{
                width: "250px",
                marginTop: "1rem",
              }}
            >
              EXPLORE PACKAGES
            </span>
          </div>
        </div>
      )}

      {/*COUPN DETAILS DRAWER */}
      <Drawer
        anchor={windowWidth > 780 ? "right" : "bottom"}
        open={coupnDrawer}
        onClose={() => setCoupnDrawer(false)}
      >
        <div className={styles.navLine} />
        <div>
          <CoupnDrawer
            coupnResult={coupnArray}
            packsId={packsId}
            events={{ coupnDrawer, setCoupnDrawer }}
          />
        </div>
      </Drawer>
      {/*PACKAGES DETAILS DRAWER */}
      <Drawer
        anchor={windowWidth > 780 ? "right" : "bottom"}
        open={packageDetailsDrawer}
        onClose={() => setPackageDetailDrawer(false)}
      >
        {" "}
        <div className={styles.navLine} />
        <div>
          <PackageDetailsDrawer
            paramDetails={packageParams}
            packageDetails={packageDetails}
            setPackageDetailDrawer={setPackageDetailDrawer}
          />
        </div>
      </Drawer>
      <IsVIPMember />
      {/* {showLogin && dispatch(setloginSliderstate(true))} */}
      {/* {showLogin && (
        <>
          {windowWidth < 780 && (
            <>
              <Drawer
                anchor={windowWidth > 780 ? "right" : "bottom"}
                open={loginSlider}
                PaperProps={{ style: { height: "calc(100vh - 60% )" } }}
                onClose={() => {
                  if (onCloseLoginSliderDeactive) {
                    console.log("Cannot close slider");
                  } else {
                    dispatch(setloginSliderstate(false));
                  }
                }}
              >
                <Login />
              </Drawer>

              <Drawer
                anchor={windowWidth > 780 ? "right" : "bottom"}
                open={verifySlider}
                onClose={() => dispatch(setVerifyOtpSliderstate(false))}
              >
                <VerifyOtp />
              </Drawer>
            </>
          )}
        </>
      )} */}
    </div>
  );
}

export default Index;
