import Axios from "axios";
import moment from "moment";
import { useRouter } from "next/router";
import { React, useEffect, useState } from "react";
import useRazorpay from "react-razorpay";
import { useDispatch, useSelector } from "react-redux";
import PlaneCrown from "../../assets/svg/PlaneCrown.svg";
import LoaderIcon from "../../assets/svg/rolling-1s-25px.svg";
import { clearCartData } from "../../src/slice/BookingSlice";
import {
  clearFamilyCartData, paymentUpadte
} from "../../src/slice/CartPageSlice";
import {
  getBookingProcess, setBookingDetails, setCart, setSelectedTime
} from "../../src/slice/localcartSlice";
import {
  setloginSliderstate
} from "../../src/slice/LoginPageSlice";
import { PrefixApi, razorKeyNumber } from "../../src/slice/PrefixApi";
import AlertModal from "../alertModal/alertModal";
import * as styles from "./BillSummary.module.css";
import { getCumulativePrice } from "./FinalAmount";

// ---------------------FOR VIP MEMBERSHIP----------------------
import { flattenItems } from "../../shared/utils/moenage";
import { getVIP_Discount, getVIP_DiscountType, getVIP_Status } from "../../src/slice/userSlice";
// ---------------------END FOR VIP MEMBERSHIP----------------------

export const BillSummary = ({ details, setShowLogin, memberDiscountPercentage, setSavingWithMembership, savingWithMembership, userData }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const Razorpay = useRazorpay();

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );
  const cartData = useSelector((state) => state.BookingSlice.cartData);

  // const customerDetails = useSelector((state) => state.loginPageSlice);
  const [login, setLogin] = useState(false);
  const [cumulativeOfferPrice, setCumulativeOfferPrice] = useState(0);
  const [cumulativePackagePrice, setCumulativePackagePrice] = useState(0);
  // const [displayCumulativeOfferPrice, setDisplayCumulativeOfferPrice] = useState(0)
  const [membersToPackages, setMembersToPackages] = useState([]);
  const [itemsInCart, setItemsInCart] = useState(0);
  const [sampleCollectionChares, setSampleCollectionCharges] = useState(0);
  const [bookingInitiated, setBookingInitiated] = useState(false);
  const [razorPayLoading, setRazorPayLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const BookingProcess = useSelector(getBookingProcess);
  const localCart = useSelector((state) => state.LocalCartSlice.localCart);
  const addressDetails = useSelector(
    (state) => state.LocalCartSlice?.BookingDetails?.selectedAddress
  );
  const selectedTimeSlot = useSelector(
    (state) => state.LocalCartSlice?.selectedTime
  );
  let offerSelected = useSelector(
    (state) => state.LocalCartSlice?.BookingDetails?.offers
  );
  if (!offerSelected) {
    offerSelected = {};
  }
  const customerDashBoard = useSelector(
    (state) => state.customerDashboard?.profileDetails?.profile
  );

  const citySel = useSelector((state) => state.city.citySelect);
  const minPhleboAmount = useSelector(
    (state) =>
      state?.LocalCartSlice?.localCart[0]?.package
        ?.min_booking_amount_for_phlebo
  );

  // --------------------FOR VIP MEMBERSHIP--------------------
  const VIP_Status = useSelector(getVIP_Status);
  const VIP_Discount = useSelector(getVIP_Discount);
  const VIP_DiscountType = useSelector(getVIP_DiscountType);
  // --------------------FOR VIP MEMBERSHIP--------------------

  // useEffect(() => {
  //   let localCart = JSON.parse(localStorage.getItem("localCart"));
  //   localCart && localCart?.length && dispatch(setCart(localCart));
  // }, [])

  useEffect(() => {
    try {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      // var citySelect = "";
      if (token) {
        !login && setLogin(true);
      } else if (userDetails?.user?.username) {
        !login && setLogin(true);
      } else {
      }
    } catch {

    }
  }, [userDetails]);

  let initialCartPrice;

  useEffect(() => {
    // GETTING PACKAGES FROM LOCAL CART SLICE

    if (localCart?.length && (!familyCartData || !familyCartData?.length)) {
      let tmpCumulativeOfferPrice = 0;
      let tmpCumulativePackagePrice = 0;

      if (localCart && localCart?.length) {
        localCart.forEach((pack) => {
          tmpCumulativeOfferPrice +=
            pack.package?.package_city_prices?.offer_price ??
            pack.package?.offer_price;
          tmpCumulativePackagePrice +=
            pack.package?.package_city_prices?.package_price ??
            pack.package?.package_price;
        });
        setItemsInCart(localCart.length);
        if (
          tmpCumulativeOfferPrice <
          (localCart[0].package?.package_city_prices
            ?.min_booking_amount_for_phlebo ??
            localCart[0]?.package?.min_booking_amount_for_phlebo)
        ) {
          setSampleCollectionCharges(
            localCart[0].package?.package_city_prices?.phlebo_cost ??
            localCart[0]?.package?.phlebo_cost
          );
        } else {
          setSampleCollectionCharges(0);
        }

      // ----------------FOR MEMBERSHIP SAVINGS---------------------
      // if((!familyCartData || !familyCartData?.length)){
      let memberShipSavings = 0
        if(VIP_DiscountType === "percentage"){
          memberShipSavings = Math.ceil(tmpCumulativeOfferPrice * (VIP_Discount/100))
        }
        else{
          memberShipSavings = VIP_Discount
        }
        if(VIP_Status)
          tmpCumulativeOfferPrice -= memberShipSavings
      setSavingWithMembership(memberShipSavings)
      // ----------------END FOR MEMBERSHIP SAVINGS---------------------
      // }
    }
      
      setCumulativeOfferPrice(tmpCumulativeOfferPrice);
      setCumulativePackagePrice(tmpCumulativePackagePrice);
      initialCartPrice = tmpCumulativeOfferPrice;

      dispatch(
        setBookingDetails({
          ...BookingProcess,
          cumulativeOfferPrice: tmpCumulativeOfferPrice,
          cumulativePackagePrice: tmpCumulativePackagePrice,
          offers: {},
        })
      );
    }
  }, [localCart, VIP_Status]);

  const getAge = (dob) => {
    let currDate = new Date();
    let birthDate = new Date(dob);
    let age = currDate.getFullYear() - birthDate.getFullYear();
    let m = currDate.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && currDate.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const mapMembersToPackages = () => {
    let idx = 0;
    let membersIdToIdx = {};
    let membersToPackagesArr = [];

    const getIdx = (id) => {
      if (membersIdToIdx[id] !== undefined) {
        return membersIdToIdx[id];
      } else {
        membersIdToIdx[id] = idx;
        idx++;
        return idx - 1;
      }
    };

    familyCartData.map((pack) => {
      pack.members.map((member) => {
        let tmpIdx = getIdx(member.id);
        if (membersToPackagesArr.length !== tmpIdx) {
          membersToPackagesArr[tmpIdx]?.packages.push(pack.product.package.id);
        } else {
          let newMemberObj = {
            id: member.id,
            collection_slot: selectedTimeSlot?.id,
            customer_name: member.first_name,
            designation: member.designation,
            first_name: member?.first_name ?? "",
            customer_gender: member.customer_gender,
            packages: [pack.product.package.id],
            customer_latitude: null,
            customer_longitude: null,
            customer_aadhar: null,
            passport_number: null,
            relation: member.relation,
            dob: member.dob || null,
            customer_age: member.customer_age ?? getAge(member.dob),
          };
          membersToPackagesArr.push(newMemberObj);
        }
      });
    });

    setMembersToPackages([...membersToPackagesArr]);
  };

  useEffect(() => {
    if (familyCartData && familyCartData?.length) {
      const cumulativePrices = getCumulativePrice(familyCartData);
      let tmpCumulativeOfferPrice = cumulativePrices.cumulativeOfferPrice;
      let tmpCumulativePackagePrice = cumulativePrices.cumulativePackagePrice;
      let tmpItemsInCart = cumulativePrices.itemsInCart;

      // IF PACKAGE IS IN CART BUT NOT IN FAMILY CART
      if (cartData && cartData?.length) {
        cartData[0].product.forEach((packInCart) => {
          let isPackageInFamilyCart = false;
          let len = familyCartData.length;
          for (let i = 0; i < len; i++) {
            if (
              familyCartData[i].product.package.id === packInCart.package.id
            ) {
              isPackageInFamilyCart = true;
              if (familyCartData[i].members.length === 0) {
                tmpCumulativeOfferPrice +=
                  familyCartData[i].product.package?.package_city_prices
                    ?.offer_price ??
                  familyCartData[i].product.package?.offer_price;
                tmpCumulativePackagePrice +=
                  familyCartData[i].product.package?.package_city_prices
                    ?.package_price ??
                  familyCartData[i].product.package?.package_price;
                tmpItemsInCart++;
              }
              break;
            }
          }
          if (isPackageInFamilyCart === false) {
            tmpCumulativeOfferPrice +=
              packInCart.package?.package_city_prices?.offer_price ??
              packInCart.package?.offer_price;
            tmpCumulativePackagePrice +=
              packInCart.package?.package_city_prices?.package_price ??
              packInCart.package?.package_price;
            tmpItemsInCart++;
          }
        });
        let firstPackage =
          (cartData[0]?.product?.length && cartData[0]?.product[0]?.package) ??
          {};
        if (
          tmpCumulativeOfferPrice <
          (firstPackage?.package_city_prices?.min_booking_amount_for_phlebo ??
            firstPackage?.min_booking_amount_for_phlebo)
        ) {
          setSampleCollectionCharges(
            firstPackage?.package_city_prices?.phlebo_cost ??
              firstPackage?.phlebo_cost ??
              0
          );
        } else {
          setSampleCollectionCharges(0);
        }
      }
      // -------------------------END-------------------------

      // ----------------FOR MEMBERSHIP SAVINGS---------------------
      let memberShipSavings = 0
        if(VIP_DiscountType === "percentage"){
          memberShipSavings = Math.ceil(tmpCumulativeOfferPrice * (VIP_Discount/100))
        }
        else{
          memberShipSavings = VIP_Discount
        }
        if(VIP_Status)
          tmpCumulativeOfferPrice -= memberShipSavings
      setSavingWithMembership(memberShipSavings)
      // ----------------END FOR MEMBERSHIP SAVINGS---------------------

      setCumulativeOfferPrice(tmpCumulativeOfferPrice);
      initialCartPrice = tmpCumulativeOfferPrice;
      setCumulativePackagePrice(tmpCumulativePackagePrice);
      setItemsInCart(tmpItemsInCart);
      dispatch(
        setBookingDetails({
          ...BookingProcess,
          cumulativeOfferPrice: tmpCumulativeOfferPrice,
          cumulativePackagePrice: tmpCumulativePackagePrice,
          offers: offerSelected,
        })
      );
      mapMembersToPackages();
    }
  }, [familyCartData, cartData, VIP_Status]);

  const resetCartAndBookingDetails = () => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      city: citySel,
    };
    dispatch(clearFamilyCartData());
    dispatch(clearCartData());
    dispatch(setCart([]));
    dispatch(setBookingDetails({}));
    dispatch(setSelectedTime({}));
    localStorage.removeItem("localCart");
  };

  const BookingApiPromise = async () => {
    let mainMember = membersToPackages[0];
    const body = {
      booking_date: moment(new Date()).format("YYYY-MM-DD"),
      collection_slot: selectedTimeSlot?.id,
      collection_date: BookingProcess?.collectionSlot?.selDate.date,
      customer_name: mainMember.first_name,
      dob: mainMember.dob,
      customer_age: mainMember.customer_age,
      designation: mainMember?.designation ?? "Mr",
      customer_gender: mainMember.customer_gender?.toLowerCase(),
      customerid: mainMember.id,
      customer_phonenumber: customerDashBoard.phonenumber,
      customer_altphonenumber: customerDashBoard.phonenumber,
      customer_whatsapppnumber: customerDashBoard.phonenumber,

      is_redcash_applied:
        offerSelected.type == "clubbed" && offerSelected?.redcash > 0
          ? "true"
          : "",

      coupon_applied:
        offerSelected.type == "coupn" ? offerSelected.method.id : null,
      gift_card_code:
        offerSelected.type == "giftCard" ? offerSelected.method.code : "",

      customer_longitude: BookingProcess?.selectedAddress.longitude,
      customer_latitude: BookingProcess?.selectedAddress.latitude,
      customer_zone: BookingProcess?.selectedAddress.city.customer_zone,

      customer_landmark: BookingProcess?.selectedAddress?.address_line1,
      customer_address: BookingProcess?.selectedAddress?.house_number,
      address_line2: BookingProcess?.selectedAddress?.address_line2,
      landmark: BookingProcess?.selectedAddress.street_name,
      customer_email: BookingProcess?.selectedAddress?.email,
      customer_pincode: BookingProcess?.selectedAddress?.customer_pincode,

      packages: mainMember.packages,
      add_family_members: membersToPackages.slice(1).map(x => ({...x, customerid: x.id})),

      is_referral_applied:
        offerSelected.type == "clubbed" && offerSelected?.referral > 0
          ? "true"
          : "",
      app: "consumer_website",
    };

    // if (BookingProcess?.offers?.type == "redcash") {
    //   delete body["coupon_applied"];
    // } else {
    //   delete body["is_redcash_applied"];
    // }

    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const config = {
      headers: {
        Authorization: `Token ${token}`,
      },
    };

    try {
      const response = await Axios.post(
        `${PrefixApi}booking/customer/create/?app=web_consumer`,
        body,
        config
      );
      return response.data;
    } catch (error) {
      const errRes = error?.response;
      let errMsg = "";

      if (Array.isArray(errRes.data.errors)) {
        errMsg = errRes.data.errors.toString();
      } else {
        for (const err in errRes.data.errors) {
          errMsg += errRes.data.errors[err];
        }
      }

      setAlertMessage("Booking Failed. " + errMsg);
      setBookingInitiated(false);
      return error.response.data;
    }
  };

  const handleRazorpay = async () => {
    setBookingInitiated(true);
    let response = await BookingApiPromise();
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    if (response?.pk) {
      if (response?.orderid) {
        var options = {
          // key: razorKey,
          key: razorKeyNumber,
          order_id: response?.orderid,
          image:
          "https://staticcdn.redcliffelabs.com/media/gallary-file/None/965cb1f6-bbce-435f-bd1f-b665e0116e91.webp",
          currency: "INR",
          amount: `${response.amount.receivable_amount * 100}`,
          currency: "INR",
          name: "Redcliffe Labs",
          description: `Credit Towards ${response?.customer_name}`,
          prefill: {
            name: response?.customer_name,
            email: response?.customer_email,
            contact: response?.customer_phonenumber,
          },
          notes: {
            bookingid: response?.pk,
            link_type: "web",
          },
          theme: {
            color: "#0a406b",
          },
          handler: function (res) {
            // Track moengage event
            window.Moengage?.track_event("rcl_cart_razorpay_successful", {
              version: "v5",
              booking_id: response?.pk,
            });
            const data = {
              token: token,
              body: {
                paymentid: res?.razorpay_payment_id,
                bookingid: response?.pk,
              },
              city: citySel,
            };
            dispatch(paymentUpadte(data));
            resetCartAndBookingDetails();
            // setTimeout(() => {
            // window.location.replace(process.env.BASE_URL);
            // window.history.replaceState(null, '', process.env.BASE_URL)
            setBookingInitiated(false);
            router.replace({
              pathname: `/confirmed`,
              query: {
                bookingId: response?.pk,
                paymentStatus: "success",
              },
            });
            // }, 2000);
          },
          modal: {
            ondismiss: function () {
              // Track moengage event
              window.Moengage?.track_event("rcl_cart_razorpay_failed", {
                version: "v5",
                booking_id: response?.pk,
                status: "dismissed",
              });
              resetCartAndBookingDetails();
              // setTimeout(() => {
              // window.location.replace(process.env.BASE_URL);
              // window.history.replaceState(null, '', process.env.BASE_URL)
              setBookingInitiated(false);
              router.replace({
                pathname: `/confirmed`,
                query: {
                  bookingId: response?.pk,
                  paymentStatus: "failed",
                },
              });
              // }, 2000)
            },
          },
        };
        var rzp1 = new Razorpay(options);
        // rzp1.on("payment.failed", function (res) {

        //   resetCartAndBookingDetails();
        //   setTimeout(() => {
        //     // window.location.replace(process.env.BASE_URL);
        //     // window.history.replaceState(null, '', process.env.BASE_URL)
        //     setBookingInitiated(false);
        //     router.replace({
        //       pathname: `/confirmed`,
        //       query: {
        //         bookingId: response?.pk,
        //         paymentStatus: "failed",
        //       },
        //     });
        //   }, 2000)
        // });
        rzp1.open();
      } else {
        // Track moengage event
        window.Moengage?.track_event("rcl_cart_razorpay_failed", {
          version: "v5",
          booking_id: response?.pk,
          status: "no_order_id",
        });
        resetCartAndBookingDetails();
        // setTimeout(() => {
        // window.location.replace(process.env.BASE_URL);
        // window.history.replaceState(null, '', process.env.BASE_URL)
        setBookingInitiated(false);
        router.replace({
          pathname: `/confirmed`,
          query: {
            bookingId: response?.pk,
            paymentStatus: "failed",
          },
        });
        // }, 2000)
      }
    } else {
      // Track moengage event
      window.Moengage?.track_event("rcl_cart_create_booking_failed", {
      version: "v5",});
      setBookingInitiated(false);
    }
  };

  const checkBookingProcessState = (showErrorMessage) => {
    let res = true;
    if (
      Array.isArray(familyCartData) &&
      Array.isArray(cartData) &&
      cartData?.length
    ) {
      if (familyCartData.length !== cartData[0]?.product?.length) {
        showErrorMessage &&
          setAlertMessage("Add patient(s) for all package(s)");
        return false;
      }
    }
    Array.isArray(familyCartData) &&
      familyCartData.forEach((pack) => {
        if (pack.members.length === 0) {
          showErrorMessage &&
            setAlertMessage("Add patient(s) for all package(s)");
          res = false;
        }
      });
    if (res === false) {
      return false;
    }
    if (!BookingProcess?.selectedAddress) {
      showErrorMessage && setAlertMessage("Add Address");
      return false;
    }
    if (
      !BookingProcess?.collectionSlot?.selDate.date ||
      !selectedTimeSlot?.id
    ) {
      showErrorMessage && setAlertMessage("Select Slot");
      return false;
    }
    return true;
  };

  const handleCartClick = async (mode, amount) => {
    if (!login) {
      // setShowLogin && setShowLogin(true);
      dispatch(setloginSliderstate(true));
    } else {
      if (checkBookingProcessState(true)) {
        if (mode == "Pay Online" && amount !== 0) {
          handleRazorpay();
        } else {
          setBookingInitiated(true);
          let response = await BookingApiPromise();

          if (response?.pk) {
            resetCartAndBookingDetails();
            // setTimeout(() => {
            // window.location.replace(process.env.BASE_URL);
            // window.history.replaceState(null, '', process.env.BASE_URL)
            setBookingInitiated(false);
            router.replace({
              pathname: "/confirmed",
              query: {
                bookingId: response?.pk,
                paymentStatus: amount === 0 ? "success" : "pending",
              },
            });
            // }, 2000)
          } else {
            // alert("Booking Failed")
            setBookingInitiated(false);
          }
        }
      }
    }
  };

  // const [finalMount, setFinalAmount] = useState({});

  // useEffect(() => {
  //   let array = [];

  //   details.map((values) => {
  //     array.push(values.package);
  //   });
  //   setBillarray(array);
  // }, [login, details]);

  // useEffect(() => {
  //   if (billArray.length > 0) {
  //     setFinalAmount(FinalAmount(billArray, BookingProcess?.AdditionalMem));
  //   }
  // }, [billArray, BookingProcess?.AdditionalMem]);

  // useEffect(() => {
  //   dispatch(
  //     setBookingDetails({
  //       ...BookingProcess,
  //       finalMount,
  //       cumulativeOfferPrice,
  //       cumulativePackagePrice,
  //     })
  //   );
  // }, [finalMount, cumulativeOfferPrice]);

  // const { offer_price, package_price, phlebo_cost, final_totalPrice } =
  //   finalMount;

  // //handelcop
  // const [AmountShow, setAmountShow] = useState(0);

  // useEffect(() => {
  //   setAmountShow(returnFinalAmount(cumulativeOfferPrice, offerSelected));

  // }, [BookingProcess, offerSelected, cumulativeOfferPrice, familyCartData]);

  // useEffect(() => {
  //   if (offerSelected && AmountShow <= 0) {
  //     dispatch(
  //       setBookingDetails({
  //         ...BookingProcess,
  //         paymentMode: "Cash/Card on Sample Pickup",
  //         AmountShow,
  //       })
  //     );
  //   } else {
  //     dispatch(
  //       setBookingDetails({
  //         ...BookingProcess,
  //         paymentMode: undefined,
  //         AmountShow: null,
  //       })
  //     );
  //   }
  // }, [AmountShow, offerSelected]);

  // const returnFinalAmount = (cumulativeOfferPrice, offerSelected) => {
  //   let discountRemoved = 0;
  //   if (offerSelected) {
  //     if (offerSelected?.type == "coupn") {
  //       if (offerSelected?.method?.discount_type == "percentage") {
  //         return (discountRemoved =
  //           cumulativeOfferPrice -
  //           Math.round(
  //             (cumulativeOfferPrice / 100) * offerSelected?.method?.discount
  //           ));
  //       } else {
  //         return (discountRemoved =
  //           cumulativeOfferPrice - offerSelected?.method?.discount);
  //       }
  //     } else if (
  //       offerSelected?.type == "giftCard" &&
  //       offerSelected?.method?.length > 0
  //     ) {
  //       return (discountRemoved =
  //         cumulativeOfferPrice - offerSelected?.method[0]?.amount);
  //     } else if (offerSelected?.type == "redcash") {
  //       return (discountRemoved =
  //         cumulativeOfferPrice - (offerSelected?.method?.amount / 100) * 25);
  //     } else {
  //       return cumulativeOfferPrice - discountRemoved;
  //     }
  //   } else {
  //     return cumulativeOfferPrice - discountRemoved;
  //   }
  // };

  const getSampleCollectionCharges =()=>{
    if((selectedTimeSlot?.minimum_amount_phlebo_cost ?? 0 ) > (cumulativeOfferPrice + savingWithMembership))
      return selectedTimeSlot?.phlebo_cost 
    else 
       return 0
  }

  const getSelectedOfferDiscount=()=>{
    return (
      (offerSelected?.amount ?? 0)
      + (offerSelected?.redcash ?? 0)
      + (offerSelected?.referral ?? 0)
    )
  }

//-------- ga4 ecommerce ---------

  const fireViewCartGtmFunction = () => {
    let cartItems = []
    if(localCart) {
      localCart.forEach((item, i) => {
        cartItems.push({
          item_id: item.id,
          item_name: item.package.name,
          affiliation: "Redcliffe labs",
          index: i,
          item_brand: "Redcliffe labs",
          currency: "INR",
          item_category: item?.package?.package_or_test,
          price: item?.package?.package_city_prices?.offer_price ?? item?.package?.offer_price
        })
      })
    }

    window.dataLayer = window.dataLayer || [];
   
    window.gtag("event", "view_cart", {
        currency: "INR",
        value: initialCartPrice,
        items: cartItems
    });
    if(window.Moengage){
      Moengage.track_event("view_cart", {
        currency: "INR",
        value: initialCartPrice,
        ...flattenItems(cartItems)
      });
    }
}

  useEffect(() => {
    if(window && window !== undefined) {
      if (initialCartPrice > 0) fireViewCartGtmFunction()
    }
  }, [])

//-------- ga4 ecommerce end---------
return (
    <>
      <div
        style={login ? { marginBottom: "0rem" } : { marginBottom: "11rem" }}
        className={`${styles.billSummaryParent} activeClass d_flex flex_colmn d_AIE`}
      >
        <div className={styles.box}>
          <div className={styles.heading}>Bill Summary</div>
          <div className={styles.subHead}>
            Your bill will be sent to your registered email ID
          </div>
          <div className={styles.items}>
            <div className={styles.itemCount}>
              {itemsInCart === 1 ? `1 item` : `${itemsInCart} items`}
            </div>
            <div className={styles.price}>
              <div className={styles.packagePrice}>
                ₹{cumulativePackagePrice || 0}
              </div>
              <div className={styles.offerPrice}>
                ₹{(cumulativeOfferPrice + (VIP_Status ? savingWithMembership : 0))|| 0}
              </div>
            </div>
          </div>
          <div className={styles.line} />

          <div className={styles.homeCollection}>
            <div>Sample collection charges</div>
            <div className={styles.price}>
              {getSampleCollectionCharges() ? (
                <div className={styles.hcPackagePrice}>
                  ₹{selectedTimeSlot?.phlebo_cost}
                </div>
              ) : (
                <div className={styles.hcFree}>FREE</div>
              )}
            </div>
          </div>

          {VIP_Status ? <div className={styles.line} /> : null}

          {VIP_Status ? <div className={styles.homeCollection}>
            <div className={styles.coupon}>VIP Discount </div>
            <div className={styles.price}>
              <div className={styles.hcFree}>
                - ₹{savingWithMembership + getSampleCollectionCharges()}
              </div>
            </div>
          </div> : null}

          <div className={styles.line} />
          {offerSelected && offerSelected?.type && (
            <div className={styles.homeCollection}>
              {offerSelected?.type == "coupn" && (
                <>
                  <div className={styles.coupon}>
                    {" "}
                    Coupon ({offerSelected?.method.name}) Applied
                  </div>
                  <div className={styles.coupon}>
                    {offerSelected?.method.is_red_cash &&
                      !offerSelected?.method?.additional_discount
                      ? "₹0"
                      : `- ₹${offerSelected?.amount}`}
                  </div>
                </>
              )}

              {offerSelected && offerSelected?.type == "giftCard" && (
                <>
                  <div className={styles.coupon}> Gift Card Applied</div>
                  <div className={styles.coupon}>
                    - ₹{offerSelected?.amount}
                  </div>
                </>
              )}

              {offerSelected && offerSelected?.type === "clubbed" && (
                <div className={styles.referralRedCashApplied}>
                  {offerSelected?.referral > 0 && (
                    <div>
                      <div className={styles.coupon}> Referral Applied</div>
                      <div className={styles.coupon}>
                        - ₹{offerSelected?.referral}
                      </div>
                    </div>
                  )}

                  {offerSelected?.redcash > 0 && (
                    <div>
                      <div className={styles.coupon}> Redcash Applied</div>
                      <div className={styles.coupon}>
                        - ₹{offerSelected?.redcash}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className={styles.tnc}>
            *inclusive of all the taxes, fees and subject to availability
          </div>
        </div>
        <div className={`${styles.confirm_buttondiv}  d_flex d_JSB  `}>
          <div className={`${styles.total}   boxShadow  w-100 my-2`}>

            {/* ------ Premium membership start ----- */}
            {VIP_Status ? <div className={styles.membershipmain} >
              <PlaneCrown style={{ fontSize: "3.5rem" }} />
              <div className={styles.rightSideDiv}>
                <span className={styles.boldtext}> 
                  {/* {(!userData?.booking_count || userData?.booking_count <= 10) ? `₹${savingWithMembership + (selectedTimeSlot?.phlebo_cost ?? 0)} total Savings on this booking` : "You can make only 10 bookings in a month" }  */}
                  ₹{savingWithMembership + (getSampleCollectionCharges() + getSelectedOfferDiscount())} total Savings on this booking
                </span>
                {/* <span className={styles.normaltext}>with your Membership benefits</span> */}
              </div>
            </div> : null}
            {/* ------ Premium membership end ----- */}

            <div className={styles.totalDiv} >
              <div className="normal_text text_blue font_bold">
                <span className="font_2ren text_blue">
                  ₹
                  {(offerSelected.referral === undefined ||
                  offerSelected.referral === 0) &&
                (offerSelected.redcash === undefined ||
                  offerSelected.redcash === 0)
                  ? cumulativeOfferPrice +
                      (cumulativeOfferPrice <
                      selectedTimeSlot?.minimum_amount_phlebo_cost && !VIP_Status
                        ? selectedTimeSlot?.phlebo_cost ?? 0
                        : 0)-
                        // (isMember ? savingWithMembership : 0) -
                      (offerSelected?.amount ?? 0) ?? 0
                  : offerSelected?.type === "clubbed" &&
                    cumulativeOfferPrice -
                      (offerSelected?.referral + offerSelected?.redcash) +
                      (cumulativeOfferPrice <
                      selectedTimeSlot?.minimum_amount_phlebo_cost && !VIP_Status
                        ? selectedTimeSlot?.phlebo_cost ?? 0
                        : 0)
                        //  - ( isMember ? savingWithMembership : 0)
                        }
                </span>
                <p> Amount to be paid</p>
              </div>
              <button
                onClick={() => {
                  !bookingInitiated &&
                    handleCartClick(
                      BookingProcess?.paymentMode,
                      (offerSelected.referral === undefined ||
                        offerSelected.referral === 0) &&
                        (offerSelected.redcash === undefined ||
                          offerSelected.redcash === 0)
                        ? cumulativeOfferPrice +
                        (cumulativeOfferPrice <
                          selectedTimeSlot?.minimum_amount_phlebo_cost && !VIP_Status
                          ? selectedTimeSlot?.phlebo_cost ?? 0
                          : 0)
                          //  - ( isMember ? savingWithMembership : 0)
                            -
                        (offerSelected?.amount ?? 0) ?? 0
                        : offerSelected?.type === "clubbed" &&
                        cumulativeOfferPrice -
                        (offerSelected?.referral + offerSelected?.redcash) +
                        (cumulativeOfferPrice <
                          selectedTimeSlot?.minimum_amount_phlebo_cost && !VIP_Status
                          ? selectedTimeSlot?.phlebo_cost ?? 0
                          : 0) 
                          // - ( isMember ? savingWithMembership : 0) 
                    );
                }}
                className={
                  checkBookingProcessState(false)
                    ? "btn btn-primary p-1 text_white"
                    : `${styles.confirm_button}`
                }
                style={{
                  height: "45px",
                  width: "17rem",
                  fontSize: "1.8rem",
                }}
              >
                {!bookingInitiated ? "Confirm Order" : <LoaderIcon />}
              </button>
            </div>
          </div>
        </div>
      </div>
      <AlertModal
        alertMessage={alertMessage}
        setAlertMessage={setAlertMessage}
      />
    </>
  );
};
