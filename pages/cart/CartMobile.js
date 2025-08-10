import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as styles from "./cartMobile.module.css";
import { getGiftCardDetails } from "../../src/slice/BookingSlice";
import * as styles3 from "./cartDesktop.module.css";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi";
import { RiDeleteBinLine } from "react-icons/ri";
import { RiCoupon3Fill } from "react-icons/ri";
import { BiChevronLeft } from "react-icons/bi";
import { RiArrowUpSLine, RiArrowDownSLine } from "react-icons/ri";
import { razorKeyNumber } from "../../src/slice/PrefixApi";
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdArrowRightAlt,
} from "react-icons/md";
import { useRouter } from "next/router";
import moment from "moment";
import {
  AiOutlineCloseCircle,
} from "react-icons/ai";
styles;
import { BsChevronDown, BsArrowLeftShort } from "react-icons/bs";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { Modal } from "react-responsive-modal";
// import Modal from '@mui/material/Modal';
import { Tooltip as ReactTooltip } from "react-tooltip";
import {
  deleteMulitItemsFromCart,
  getAppointmentSlot,
  getFamilyCartData,
  removeMemberFromCart,
  getCouponCode,
  paymentUpadte,
  getFamilyMemberDetails,
} from "../../src/slice/CartPageSlice";
import Image from "next/legacy/image";
import useRazorpay from "react-razorpay";
import Axios from "axios";
import { PrefixApi } from "../../src/slice/PrefixApi";
import styles2 from "../../components/BestHealthPacks/BestHealthPacks.module.css";
import { getCityData } from "../../src/slice/HomePageSlice";
import BookingSlide from "../../components/BookingSlide";
import { getPackParameters } from "../../src/slice/packageSlice";
import { unwrapResult } from "@reduxjs/toolkit";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CartMobile = () => {
  const [toDelItems, setToDelItems] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const [appliedCoupnData, setAppliedCoupnData] = useState("");
  const [activeCpn, setActiveCpn] = useState("");
  const [cashback, setCashback] = useState(0);
  const [redBalance, setRedBalance] = useState("");
  const [showPaymentPage, setShwoPaymentPage] = useState(false);
  const [memList, setMemList] = useState([]);
  const [cpnDiscount, setCpnDiscount] = useState(0);
  const [editAddrId, setEditAddrId] = useState("");
  const [state2, setState2] = useState({
    isPaneOpen: false,
    isPaneOpenLeft: false,
  });
  const [showSlot, setShowSlot] = useState(false);
  const [timeSlot, setTimeSlot] = useState("");
  const [calenderDates, setCalenderDates] = useState([]);
  const [dateIndex, setDateIndex] = useState(0);
  const [citySelect, setCitySelect] = useState("");
  const dispatch = useDispatch();
  const [pacCardBs, setPackCardBs] = useState("");
  const [delvChrg, setDelvChrg] = useState(0);
  const [totalPrice, setTotalPrice] = useState("");
  const [isRedcash, setIsRedcash] = useState(false);
  const [selDate, setSelDate] = useState({
    formattedDate: moment(new Date()).format("DD MMM"),
    date: moment(new Date()).format("YYYY-MM-DD"),
  });
  const [toPay, setToPay] = useState(false);
  const [state, setState] = useState({
    isPannerOpenBillDetails: false,
    isAddressOpen: false,
    isPaneOpen: false,
    isEditMember: false,
  });
  const [bookSliderForm, setBookSliderForm] = useState(true);
  const [redcashApplied, SetRedcashApplied] = useState("");
  const [coupnRedModal, setCoupnRedModal] = useState(false);
  const onOpenCoupnRedModal = () => setCoupnRedModal(true);
  const onCloseCoupnRedModal = () => setCoupnRedModal(false);
  const [selAddr, setSelAddr] = useState(false);
  const [opendrawer, setOpendrawer] = useState(false);
  const [changeMem, setChangeMem] = useState(false);
  const [giftcardCoupon, setGiftcardCoupon] = useState("");
  const [prodDetails, setProdDetails] = useState({});
  const [isGiftcard, setIsgiftcard] = useState(false);

  const citySelected = useSelector((state) => state.city.citySelect);


  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    dispatch(getGiftCardDetails(data));
  }, []);
  const { giftCardDetails } = useSelector((state) => state.BookingSlice);

  const setCalender = () => {
    let tempCaldrDates = [];
    for (let index = 0; index < 7; index++) {
      let tempObj = {
        formattedDate: moment()
          .add(index, "day")
          .format("DD MMM")
          .toUpperCase(),
        date: moment().add(index, "day").format("YYYY-MM-DD"),
      };
      tempCaldrDates.push(tempObj);
    }
    setCalenderDates(tempCaldrDates);
  };
  useEffect(() => setCalender(), []);

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    const data = {
      token: token,
      city: citySel == undefined ? "" : citySel,
    };
    if (token) {
      dispatch(getFamilyCartData(data));
    }
  }, []);

  const familyCartData = useSelector(
    (state) => state.CartPageSlice.familyCartData
  );

  // -----------------USED IN CRITEO TRACKING-------------
  const getCartItemsData = () => {
    let criteoArrayLocal = [];
    familyCartData?.forEach((item) => {

      let id = item?.product?.package?.id,
        price =
          item?.product?.package?.package_city_prices?.offer_price ??
          item?.product?.package?.offer_price,
        quantity = item?.members?.length;

      criteoArrayLocal.push(`i=${id}&pr=${price}&q=${quantity}`);
    });

    return criteoArrayLocal;
  };

  const compArray = (array1, array2) => {
    let res =
      array1.length === array2.length &&
      array1.every((value, index) => value === array2[index]);
    // {
    //   if (
    //     value.id === array2[index].id &&
    //     value.price === array2[index].price &&
    //     value.quantity === array2[index].quantity
    //   )
    //     return true;
    //   return false;
    // }

    return !!res;
  };

  const criteoCartTracking = () => {
    let newCartItemsData = getCartItemsData();
    if (
      window &&
      /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(
        navigator.userAgent
      ) &&
      familyCartData?.length &&
      (!window.cartItemsData ||
        !compArray(window.cartItemsData, newCartItemsData))
    ) {
      // --------------------CRITEO SCRIPT---------------------
      console.log(
        "Mobile Cart window.criteo_q",
        window.criteo_q,
        newCartItemsData
      );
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
        { event: "viewBasket", item: JSON.stringify(newCartItemsData) }
      );
      // ---------------END CRITEO SCRIPT-------------------

      window.cartItemsData = newCartItemsData;
    }
  };

  const criteoPaymentTracking = (transId) => {
    if (window) {
      console.log(
        "Mobile Payment criteo_q",
        criteo_q,
        transId,
        getCartItemsData()
      );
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
        {
          event: "trackTransaction",
          id: transId,
          item: JSON.stringify(getCartItemsData()),
        }
      );
    }
  };

  useEffect(() => {
    criteoCartTracking();
  }, [familyCartData]);
  // ---------------END-----------------------



  const router = useRouter();
  useEffect(() => {
    try {
      setCitySelect(localStorage.getItem("city"));
    } catch (error) {

    }
  }, []);

  let bookingAdd =
    typeof window !== "undefined" &&
    JSON.parse(localStorage?.getItem("BookingAddress"));

  const handleEdit = () => {
    setMemNumber(JSON.parse(localStorage?.getItem("BookingAddress"))?.mobile);
    setEmail(JSON.parse(localStorage?.getItem("BookingAddress"))?.email);
    setState({ isAddressOpen: true });
    setBookSliderForm(false);
    setBookSliderAddressForm(true);
    setEditAddrId(JSON.parse(localStorage?.getItem("BookingAddress"))?.id);

  };

  const [timeSlots, setTimeSlots] = useState([]);
  const [timeNow, setTimeNow] = useState(new Date().getHours());
  const [PhelboCharge, setPhelboCharge] = useState(0);
  const { appointmentSlots } = useSelector((state) => state.CartPageSlice);

  useEffect(() => setCalender(), []);

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    let bookingArea = JSON.parse(localStorage?.getItem("BookingAddress"));
    if (selDate) {
      const data = {
        body: {
          date: selDate.date,
          zoneId: bookingArea?.areapincode.zone,
        },
        token: user?.token,
      };
      dispatch(getAppointmentSlot(data));
    }
  }, [selDate]);

  useEffect(() => {
    const slots = appointmentSlots && appointmentSlots?.results;
    if (
      selDate &&
      selDate.formattedDate &&
      parseInt((selDate?.formattedDate?.split(" "))[0]) == new Date().getDate()
    ) {
      const availableTimeSlots =
        slots &&
        slots[0].zone_data &&
        slots[0].zone_data.time_slots?.filter((timeSlots) => {
          return (
            parseInt((timeSlots?.start_time?.split(":"))[0]) > timeNow + 1 &&
            timeSlots?.available_slots > 0
          );
        });
      setTimeSlots(availableTimeSlots);
    } else {
      setTimeSlots(
        slots && slots[0].zone_data && slots[0].zone_data.time_slots
      );
    }
  }, [appointmentSlots, selDate, timeNow]);

  useEffect(() => {
    if (dateIndex == 0) {
      setSelDate(calenderDates[0]);
    }
  }, [selDate, timeSlot]);

  const [coupCode, setCoupCode] = useState("");
  const [coupError, setCoupError] = useState("");

  const handleCoupCode = (e) => {
    setCoupCode(e.target.value);
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    if (e.target.value.length == 0) {
      const data = {
        token: token,
        coupCode: "",
      };
      dispatch(getCouponCode(data));
    } else {
      const data = {
        token: token,
        coupCode: coupCode,
      };
      dispatch(getCouponCode(data));
    }
    if (couponData.results.length == 0) {
      setCoupError("Invalid Coupon Code");
    } else {
      setCoupError("");
    }
  };

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
    };
    dispatch(getCouponCode(data));
  }, [dispatch]);

  const couponData = useSelector((state) => state.CartPageSlice.couponCode);
  const couponLoading = useSelector(
    (state) => state.CartPageSlice.couponLoading
  );



  const handleApplyCoupon = () => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      coupCode: coupCode,
    };
    dispatch(getCouponCode(data));
    if (couponData.results.length == 0) {
      setCoupError("Invalid Coupon Code");
    } else {
      setCoupError("");
    }
  };

  const getAge = (dt) => {
    const dtNow = new Date();
    const dob = new Date(dt);
    return Math.floor((dtNow - dob) / 31536000000);
  };

  const handleRedcashChange = (e) => {

    if (!isRedcash) {
      if (redBalance > 0) {
        setCashback(0);
        setIsRedcash(true);
        removeCoupn();
        // removeCoupn();

        handleRemoveGiftcard();
        setCpnDiscount(
          Math.min(
            Math.floor((totalPrice + delvChrg) * 0.25)
            // props.Redcash?.redcash[0]["coins"]
          )
        );
        SetRedcashApplied(
          Math.min(
            Math.floor((totalPrice + delvChrg) * 0.25)
            // props.Redcash?.redcash[0]["coins"]
          )
        );
        localStorage.setItem("is_redcash_applied", "true");
        onOpenCoupnRedModal();
        console.warn("open modal");
      } else {
        alert("You don't have any available RedCash");
        // toast.error("You don't have any available RedCash", {
        //   position: "top-center",
        //   autoClose: 5000,
        //   hideProgressBar: false,
        //   closeOnClick: true,
        //   pauseOnHover: true,
        //   draggable: true,
        //   progress: undefined,
        //   });
      }
    } else {
      setIsRedcash(false);
      setCpnDiscount(0);
      localStorage.setItem("is_redcash_applied", "false");
    }
  };
  const removeCoupn = () => {
    setCpnDiscount(0);
    setActiveCpn("");
  };

  useEffect(() => {
    removeCoupn();
    setIsRedcash(false);
  }, [totalPrice]);

  const handleClickOpenSlider = () => {
    if (!isRedcash) {
      setState({ isApplyCouponBottom: true });
    } else {
      // alert("You can either use redcash or apply coupon");
      toast.info("You can either use redcash or apply coupon", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  const [addonEligLst, setAddonEligLst] = useState("");

  const [navCityLst, setNavCityLst] = useState("");
  const cities = useSelector((state) => state.BookingSlice.cities);
  const [bookingPackId, setBookingPackId] = useState("");
  const [bookingPackName, setBookingPackName] = useState("");
  const [bookingPackPrice, setBookingPackPrice] = useState("");
  useEffect(() => {
    setNavCityLst(
      cities?.cities?.map((val) => {
        return { name: val.replace("_", " "), value: val };
      })
    );
  }, [cities]);
  const [cityToSet, setCityToSet] = useState("");
  useEffect(() => {
    if (cityToSet != "") {
      localStorage.setItem("city", cityToSet);
      dispatch(setCity(cityToSet));
      setCityModal(false);
    }
  }, [cityToSet]);

  const getAddonEligibleLst = () => {
    let memToProd = [];
    let addonEligibleLst = [];
    let cnt = 0;
    familyCartData &&
      familyCartData.length > 0 &&
      familyCartData.forEach((element) => {
        element.members.forEach((mem) => {
          if (memToProd.length != 0 && memToProd.some((x) => x.id == mem.id)) {
            let idx = memToProd.findIndex((x) => {
              return x.id == mem.id;
            });
            memToProd[idx]["packages"].push(element.product.package.id);

          } else {

            memToProd.push({
              id: mem.id,
              collection_slot: timeSlot.id,
              customer_name: mem.first_name,
              designation: "Mr/Mrs",
              customer_gender: mem.customer_gender,
              packages: [element.product.package.id],
              customer_latitude: null,
              customer_longitude: null,
              customer_aadhar: null,
              dob: mem.dob,
              passport_number: null,
              relation: mem.relation,
              customer_age: getAge(mem.dob),
            });
            // setBookingAreaId(mem.customer_areapincode.id);
            // setBookingNumber(mem.mobile);
            // setBookingMail(mem.email);
            // setBookingAddress(mem.address);
          }
          if (!element.product.package.is_addon) {
            if (!(mem.id in addonEligibleLst)) {
              addonEligibleLst.push(mem.id);
            }
          }
          cnt += 1;
        });
      });
    setItemCount(cnt);
    setMemList(memToProd);
    return new Promise((resolve, reject) => {
      resolve(addonEligibleLst);
    });
    0;
  };

  const BookingApiPromise = () => {
    const bookingArea = JSON.parse(localStorage.getItem("BookingAddress"));
    setRazorpayLoading(true);
    let nameForBooking = memList.find(
      (x) =>
        x?.relation?.toLowerCase() == "me" ||
        x?.relation?.toLowerCase() == "self"
    );

    const user = JSON.parse(localStorage.getItem("user"));

    const gift_card_code = giftcardCoupon;
    const body = {
      booking_date: moment(new Date()).format("YYYY-MM-DD"),
      collection_slot: timeSlot.id,
      collection_date: selDate.date,
      customer_name: nameForBooking
        ? nameForBooking.customer_name
        : memList[0].customer_name,
      customer_email: bookingArea?.email,
      customer_gender: nameForBooking
        ? nameForBooking.customer_gender
        : memList[0].customer_gender,
      dob: nameForBooking ? nameForBooking.dob : memList[0].dob,
      customer_phonenumber: bookingArea?.mobile,
      customer_altphonenumber: bookingArea?.mobile,
      customer_whatsapppnumber: bookingArea?.mobile,
      customer_age: nameForBooking
        ? getAge(nameForBooking.dob)
        : getAge(memList[0].dob),
      landmark: null,
      customer_areapincode: bookingArea?.areapincode?.id,

      add_family_members: nameForBooking
        ? memList.filter((x) => nameForBooking.id != x.id)
        : memList.slice(1),
      coupon_applied: appliedCoupnData.id ?? null,
      is_redcash_applied: isRedcash?.toString(),
      packages: nameForBooking ? nameForBooking.packages : memList[0].packages,
      customer_address: bookingArea?.house_number,
      address_line2: bookingArea?.address_line2,
      customer_landmark: bookingArea?.street_name,
      gift_card_code: isGiftcard ? gift_card_code : "",
    };
    if (localStorage.getItem("is_redcash_applied") == "true") {
      delete body["coupon_applied"];
    } else {
      delete body["is_redcash_applied"];
    }

    const config = {
      headers: {
        Authorization: `Token ${user.token}`,
      },
    };

    return new Promise((resolve, reject) => {
      Axios.post(`${PrefixApi}booking/customer/create/`, body, config)
        .then((response) => {
          criteoPaymentTracking(response.data.pk);
          resolve(response.data);
        })
        .catch((error) => {
          alert(JSON.stringify(error.response.data.errors.toString()));
          setRazorpayLoading(false);
          // window.alert("A booking is already done with this number for same collection date.")
        });
    });
  };

  const [cityModal, setCityModal] = useState(false);

  const getPrices = async () => {
    let total = 0;
    let fakeTotal = 0;
    let addonEligibleLst = await getAddonEligibleLst();
    setAddonEligLst(addonEligibleLst);
    familyCartData?.length > 0 &&
      familyCartData?.forEach((element) => {
        element.members.forEach((mem) => {
          if (
            addonEligibleLst.includes(mem.id) &&
            element?.product?.package?.is_addon == true
          ) {
            element.product?.package?.package_city_prices?.addon_price
              ? (total +=
                  element.product?.package?.package_city_prices?.addon_price)
              : element.product?.package?.addon_price
              ? (total += element.product?.package?.addon_price)
              : element.product?.package?.package_city_prices?.offer_price
              ? (total +=
                  element.product?.package?.package_city_prices?.offer_price)
              : (total += element.product?.package?.offer_price);
          } else {
            element?.product?.package?.package_city_prices?.offer_price
              ? (total +=
                  element?.product?.package?.package_city_prices?.offer_price)
              : (total += element?.product?.package?.offer_price);
          }
          fakeTotal += element?.product?.package?.package_price;
        });
      });
    setTotalPrice(total);
    setDiscount(fakeTotal - total);
    total < familyCartData[0]?.product?.package?.min_booking_amount_for_phlebo
      ? setDelvChrg(familyCartData[0]?.product?.package?.phlebo_cost)
      : setDelvChrg(0);
  };



  // const getPackParam = () => {
  //   familyCartData.forEach((element) => {
  //     const id = element.product.package.id;
  //     dispatch(getPackParam(id));

  //   });

  // };

  useEffect(() => {
    if (timeSlot != null) {
      getPrices();
    }
  }, [timeSlot, familyCartData, citySelect, activeCpn]);

  const Razorpay = useRazorpay();

  const [razorPayLoading, setRazorpayLoading] = useState(false);
  const [zeroprice, setZeroprice] = useState("");
  const [giftcard, setGiftcard] = useState("");

  const handleRazorpay = async () => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    setRazorpayLoading(true);
    let response = await BookingApiPromise();

    setRazorpayLoading(false);
    var options = {
      // key: razorKey,
      key: razorKeyNumber,
      // key: "rzp_test_kBEHIT9OH5OYyo",
      amount: parseInt(response?.amount?.receivable_amount) * 100,
      // amount: parseInt(response?.discounted_price?.final_total_price) * 100,
      currency: "INR",
      name: "Redcliffe Labs",
      description: `Credit Towards ${response?.customer_name}`,
      handler: function (response) {
        const data = {
          token: token,
          body: {
            paymentid: response?.razorpay_payment_id,
            bookingid: response?.pk,
          },
          city: citySel ?? "",
        };
        dispatch(paymentUpadte(data));

        getFamilyCartData(data);
        setTimeout(() => {
          router.push({
            pathname: `/confirmend`,
            state: response,
          });
        }, 200);
      },
      prefill: {
        name: response?.customer_name,
        email: response?.customer_email,
        contact: response?.customer_phonenumber,
      },
      notes: {
        bookingid: response?.pk,
      },
      theme: {
        color: "#0a406b",
      },
    };

    const data = {
      token: token,
      city: citySel == undefined ? "" : citySel,
    };

    var rzp1 = new Razorpay(options);
    rzp1.on("payment.failed", function (response) {
      alert(response.error.code);
      alert(response.error.description);
      alert(response.error.source);
      alert(response.error.step);
      alert(response.error.reason);
      alert(response.error.metadata.order_id);
      alert(response.error.metadata.payment_id);
      getFamilyCartData(data);
      router.push("/confirmend");
    });

    rzp1.open();

    localStorage.setItem("bookingid", response?.pk);
  };

  const handlePayLater = async () => {
    let response = await BookingApiPromise();
    try {

      localStorage.setItem("bookingid", response?.pk);
      router.push("/confirmend");
    } catch (error) {

      router.push("/");
    }
  };

  const isAlreayAppliedPromise = (coupon_id) => {
    const datekey = JSON.parse(localStorage.getItem("user"));
    const config = {
      headers: {
        Authorization: `Token ${datekey.token}`,
      },
    };
    return new Promise((resolve, reject) => {
      Axios.get(`${PrefixApi}coupon/red_validate/${coupon_id}/`, config)
        .then((response) => {
          resolve(response.data);
        })
        .catch((error) => {
          alert(JSON.stringify(error.response.data.errors.toString()));

          // window.alert("A booking is already done with this number for same collection date.")
        });
    });
  };

  const applyCoupn = (val) => {
    if (isRedcash === true) {
      setIsRedcash(false);
    }
    setState({ isApplyCouponBottom: false });
    isAlreayAppliedPromise(val.id)
      .then((res) => {
        if (val.is_red_cash && res.already_applied) {
          alert(
            "Coupon Already Used:\nThis coupon is only valid once per user"
          );
        } else {
          if (val.is_red_cash) {
            setCpnDiscount(0);
            if (val.discount_type == "percentage") {
              setCashback(
                Math.floor(((totalPrice + delvChrg) * val.discount) / 100)
              );
            } else {
              setCashback(val.discount);
            }
          } else {
            if (val?.packages && val.packages?.length > 0) {
              let specialDis = 0;
              val.packages?.map((i) => {
                let item = ItemInCart?.find((x) => x.id == i.id);
                if (item) {
                  item?.pack?.package_city_prices?.offer_price
                    ? (specialDis +=
                        item?.pack?.package_city_prices?.offer_price *
                        item?.mem)
                    : item?.pack?.package_city_prices?.package_price
                    ? (specialDis +=
                        item?.pack?.package_city_prices?.package_price *
                        item?.mem)
                    : item?.pack?.offer_price
                    ? (specialDis += item?.pack?.offer_price * item?.mem)
                    : (specialDis += item?.pack?.package_price * item?.mem);
                }

              });
              if (val.discount_type == "percentage") {
                setCpnDiscount(Math.floor((specialDis * val.discount) / 100));
              } else {
                setCpnDiscount(Math.min(val.discount, specialDis));
              }

            } else if (val.name == "HEALTH") {
              setCpnDiscount(Math.floor(((totalPrice + delvChrg) * 25) / 100));
              setCashback(Math.floor(totalPrice + delvChrg));
            }
            if (val.discount_type == "percentage") {
              setCpnDiscount(
                Math.floor(((totalPrice + delvChrg) * val.discount) / 100)
              );
            } else {
              setCpnDiscount(val.discount);
            }
            setCashback(0);
          }
          setAppliedCoupnData(val);
          setActiveCpn(val.name);
          setCoupError("");

          onOpenCoupnRedModal();
          if (activeCpn == val.name) {
          } else {
          }
        }
      })
      .catch((error) => {

      });
  };

  const redCash = useSelector(
    (state) =>
      state.CartPageSlice?.redCash && state.CartPageSlice?.redCash[0]?.coins
  );

  useEffect(() => {
    setRedBalance(redCash);
  }, [redCash]);

  const checkGiftcardPromise = () => {
    const datekey = JSON.parse(localStorage.getItem("user"));
    const config = {
      headers: {
        Authorization: `Token ${datekey.token}`,
      },
    };
    return new Promise((resolve, reject) => {
      Axios.get(`${PrefixApi}coupon/gift_card/?code=${giftcardCoupon}`, config)
        .then((response) => {
          resolve(response.data);
        })
        .catch((error) => {
          alert(JSON.stringify(error.response.data.errors.toString()));
          // window.alert("A booking is already done with this number for same collection date.")
        });
    });
  };

  const handleApplyGiftcard = async (data) => {
    if (!isGiftcard) {
      removeCoupn();
      const response = await checkGiftcardPromise();
      if (data && data?.length > 0 && data[0]?.is_active) {
        setGiftcardCoupon(data[0]?.code);
        setIsgiftcard(true);
        setCpnDiscount(
          Math.min(Math.floor(totalPrice + delvChrg), data[0]?.amount)
        );
        if (data[0]?.amount >= totalPrice + delvChrg) {
          setZeroprice(true);
        } else {
          setZeroprice(false);
        }
        setGiftcard(true);
        // onOpenModal2();
      } else {
        //   window.alert("Invalid Code !");
        setGiftcardCoupon("");
      }
    }
  };

  useEffect(() => {
    if (giftCardDetails?.results && giftCardDetails?.results.length > 0) {
      handleApplyGiftcard(
        giftCardDetails?.results.filter((values) => {
          return values.amount > 0;
        })
      );
    }
  }, [giftCardDetails]);

  const handleRemoveGiftcard = () => {
    setIsgiftcard(false);
    setCpnDiscount(0);
    setGiftcardCoupon("");
    setGiftcard("");
    setZeroprice(false);
  };

  // SHOW NOTIFI
  const [showNotif, setShowNotif] = useState(false);
  const [showNotif2, setShowNotif2] = useState(false);
  const [showNotif3, setShowNotif3] = useState(false);
  const [cartPacks, setCartPacks] = useState("");
  const [notifPricePacks, setNotifPricePacks] = useState([]);
  const [notifPacks, setNotifPacks] = useState([]);
  const [ItemidInCart, setItemidInCart] = useState([]);
  const [ItemInCart, setItemInCart] = useState([]);
  const [packDetails, setPackDetails] = useState([]);

  // const getPackData = async (id) => {
  //   let data = await dispatch(getPackParams(id));
  //   let dataUW = unwrapResult(data);
  //   setPackDetails([...packDetails, dataUW.results]);

  // };
  useEffect(() => {
    setItemidInCart(familyCartData.map((x) => x?.product?.package?.id));
    setItemInCart(
      familyCartData.map((x) => {
        return { pack: x?.product?.package, mem: x?.members?.length };
      })
    );

    // familyCartData?.map((x) => {
    //   getPackData(x.product?.package?.id);
    // });
  }, [familyCartData]);

  const citySel = useSelector((state) => state.city.citySelect);

  useEffect(() => {
    if (
      localStorage?.getItem("cartPacks") &&
      localStorage?.getItem("cartPacks") != "undefined" &&
      localStorage?.getItem("cartPacks") != "[]" &&
      localStorage?.getItem("cartPacks") != ""
    ) {
      let lst = JSON.parse(localStorage?.getItem("cartPacks"));
      for (let i in cartPacks) {
        let tmp = [...lst].find(
          (x) => Object.keys(x)[0] == Object.keys(cartPacks[i])[0]
        );
        if (
          tmp != null &&
          tmp != undefined &&
          Object.values(tmp)[0] != Object.values(cartPacks[i])[0] &&
          !notifPricePacks.includes([
            Object.keys(tmp)[0],
            Object.values(tmp)[0],
            Object.values(cartPacks[i])[0],
          ])
        ) {
          setShowNotif(true);
          setNotifPricePacks([
            ...notifPricePacks,
            [
              Object.keys(tmp)[0],
              Object.values(tmp)[0],
              Object.values(cartPacks[i])[0],
            ],
          ]);
        }
      }
      setTimeout(() => {
        localStorage?.setItem("cartPacks", JSON.stringify(cartPacks));
      }, 1000);

      // setNotifPricePacks(nlst);
    } else {
      setShowNotif(false);
      cartPacks?.length > 0 &&
        localStorage?.setItem("cartPacks", JSON.stringify(cartPacks));
    }
  }, [cartPacks]);
  useEffect(() => {

    console.log(
      showNotif3,
      JSON.parse(localStorage?.getItem("BookingAddress"))
        ?.areapincode?.city?.display_name?.toString()
        ?.toLowerCase()
        .replace("_", " "),
      citySelected?.toLowerCase().replace("_", " "),
      "sn3"
    );
    if (
      JSON.parse(localStorage?.getItem("BookingAddress"))
        ?.areapincode?.city?.display_name?.toString()
        ?.toLowerCase()
        .replace("_", " ") != citySel?.toLowerCase().replace("_", " ")
    ) {
      setShowNotif3(true);
    } else {
      setShowNotif3(false);
    }

  }, [
    citySel,
    typeof window !== "undefined" && localStorage?.getItem("BookingAddress"),
  ]);
  useEffect(() => {
    setNotifPricePacks([]);
    setCartPacks(
      familyCartData?.map((x) => {
        {
          return {
            [x?.product?.package?.name]: x?.product?.package
              ?.package_city_prices
              ? x?.product?.package?.package_city_prices?.offer_price
              : x?.product.package?.offer_price,
          };
        }
      })
    );
    const packLst = familyCartData?.filter(
      (x) => x?.product?.package?.available == false
    );
    setNotifPacks(packLst?.map((x) => x.product.package.name));
    if (packLst?.length > 0) {
      setShowNotif2(true);
    } else {
      setShowNotif2(false);
    }
  }, [familyCartData]);

  const [cartLength, setCartLength] = useState(0);
  useEffect(() => {

    let len = 0;
    if (familyCartData && Array.isArray(familyCartData)) {
      familyCartData.forEach((pack) => {
        len += pack?.members?.length;
      });
    }
    setCartLength(len);
  }, [familyCartData]);

  return (
    <>
      {cartLength > 0 ? (
        <>
          {!showSlot ? (
            <>
              {/* screen 1 */}
              <div className={styles.topNavCart}>
                <Link
                  href={`/${
                    citySelect && citySelect !== "Delhi" ? citySelect : ""
                  }`}
                  passHref
                  style={{ display: "flex" }}
                >
                  <HiArrowLeft style={{ color: "black" }} />
                </Link>
                <div className={styles.activeClassNav}>
                  <span>Cart</span>
                  <span className={styles.itemCount}>
                    {cartLength} {cartLength > 1 ? "item's" : "item"}
                  </span>
                </div>
                <hr style={{ width: "50px", background: "black" }} />
                <span style={{ color: "#A7A7A7" }}>Pickup</span>
                <hr style={{ width: "50px", background: "black" }} />
                <span style={{ color: "#A7A7A7" }}>Payment</span>
              </div>

              <div className={styles.minHightNewBokingFlow}>
                {showNotif2 || showNotif3 ? (
                  <div className={styles.notify_div}>
                    {showNotif2 ? (
                      <div className={styles.upadateIncartTxt}>
                        Updates in your cart:
                      </div>
                    ) : null}
                    <div className={styles.notify_block}>
                      {/* {showNotif && setNotifPricePacks?.length > 0
                        ? notifPricePacks?.map((i, index) => {
                          return (
                            <p key={index}>
                              The price for {i[0]} has been updated from ₹{" "}
                              {parseInt(i[1])} to ₹{i[2]}
                            </p>
                          );
                        })
                        : null} */}
                      {showNotif2
                        ? notifPacks &&
                          notifPacks?.length > 0 &&
                          notifPacks?.map((name, index) => {
                            return (
                              <p key={index}>
                                The {name} is not available in your location,
                                please try searching for a different location
                              </p>
                            );
                          })
                        : null}
                      {/* {showNotif3 ? (
                        <p>
                          Please Select{" "}
                          {citySelected == ""
                            ? "City"
                            : "Address for " + citySelected}{" "}
                          to Continue.
                        </p>
                      ) : null} */}
                    </div>
                  </div>
                ) : null}
              </div>

              {}

              <RightSideCartPage
                showSlot={showSlot}
                familyCartData={familyCartData}
                citySelect={citySelect}
                setPackCardBs={setPackCardBs}
                totalPrice={totalPrice}
                delvChrg={delvChrg}
                setShowSlot={setShowSlot}
                cpnDiscount={cpnDiscount}
                cityModal={cityModal}
                setSelAddr={setSelAddr}
                setChangeMem={setChangeMem}
                setBookingPackName={setBookingPackName}
                setBookingPackPrice={setBookingPackPrice}
                setBookingPackId={setBookingPackId}
                setOpendrawer={setOpendrawer}
                setState2={setState2}
                giftcardCoupon={giftcardCoupon}
                setGiftcardCoupon={setGiftcardCoupon}
                notifPacks={notifPacks}
                ItemidInCart={ItemidInCart}
                setItemidInCart={setItemidInCart}
                ItemInCart={ItemInCart}
                setItemInCart={setItemInCart}
                isGiftcard={isGiftcard}
                isRedcash={isRedcash}
                setIsgiftcard={setIsgiftcard}
                addonEligLst={addonEligLst}
                opendrawer={opendrawer}
              />
            </>
          ) : (
            <>
              {!showPaymentPage ? (
                <>
                  {/* screen 2 */}
                  <div className={styles.topNavCart}>
                    <HiArrowLeft onClick={() => setShowSlot(false)} />

                    <div className={styles.activeClassNav}>
                      <span
                        onClick={() => {
                          setShowSlot(false);
                        }}
                      >
                        Cart
                      </span>
                      <span className={styles.itemCount}>
                        {cartLength} {cartLength > 1 ? "item's" : "item"}
                      </span>
                    </div>

                    <hr
                      style={{
                        width: "50px",
                        background: "#47CACC",
                        border: "none",
                        height: "1px",
                      }}
                    />

                    <span>Pickup</span>

                    <hr style={{ width: "50px", background: "black" }} />
                    <span style={{ color: "#A7A7A7" }}>Payment</span>
                  </div>

                  <div className={styles.grayBack}>
                    <div className={styles.package_in_cart_div_mob}>
                      <div className={styles.upper_add_in_cart}>
                        <span>Address</span>
                        {/* <span style={{ color: "#FF763E" }} onClick={handleEdit}>
                        Edit
                      </span> */}
                      </div>
                      <div className={styles.lower_add_in_cart}>
                        <span className={styles.addCart}>
                          {bookingAdd?.address_line2}
                        </span>
                        <span
                          className={styles.changeAdd}
                          style={{ color: "#31CCB0" }}
                          onClick={() => {
                            if (citySelected == "") {
                              setCityModal(true);
                            } else {
                              setSelAddr(true);
                              setOpendrawer(true);
                              setChangeMem(false);
                            }
                          }}
                        >
                          Change Address
                        </span>
                      </div>
                    </div>
                    <SwipeableDrawer>
                      {bookSliderForm ? (
                        <>
                          <div className={styles.sel_add_cart_mob}>
                            <div
                              className={`${styles.bookSliderSelAddr} ${styles.bookSliderSelAddr2}`}
                            >
                              <div className={styles.bookSliderSelAddrTxt}>
                                Select Address
                              </div>
                              <div
                                className={styles.crossbtn}
                                onClick={() =>
                                  setState({ isAddressOpen: false })
                                }
                              >
                                <AiOutlineCloseCircle />
                              </div>
                            </div>
                            <div className={styles.bookSliderAddressesTxt}>
                              Your sample will be picked for this address
                            </div>
                          </div>
                        </>
                      ) : null}
                    </SwipeableDrawer>

                    <div className={styles.select_slot_mob}>
                      <div className={styles.slotBox1}>
                        <p>Select Appointment Date</p>
                      </div>
                      <div className={styles.slotBox2}>
                        {calenderDates.slice(0, 4).map((obj, index) => (
                          <span
                            className={`${
                              obj == selDate
                                ? styles.slotDates
                                : styles.slotDates2
                            }`}
                            onClick={() => {
                              setSelDate(obj);
                              setDateIndex(index);
                            }}
                            key={index}
                          >
                            {" "}
                            {obj.formattedDate}{" "}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className={styles.select_slot_mob}>
                      <div className={styles.slotBox1}>
                        <p>Select Appointment Time</p>
                      </div>
                      <form
                        className={`${styles.slotBox} ${styles.slotBoxNewBooking}`}
                      >
                        {timeSlots && timeSlots.length > 0 ? (
                          timeSlots.map((item, index) => {
                            return (
                              <div key={index} className={styles.slotBox3}>
                                <div
                                  className={
                                    timeSlot == item
                                      ? `${styles.appoinTime}`
                                      : `${styles.apoinTimeSel}`
                                  }
                                  onClick={() => {
                                    setTimeSlot(item);
                                  }}
                                >
                                  {timeSlots == item ? (
                                    <p>
                                      {item.start_time1hr} - {item.end_time1hr}
                                    </p>
                                  ) : (
                                    <p>
                                      {item.start_time1hr} - {item.end_time1hr}
                                    </p>
                                  )}{" "}
                                  <input
                                    name="slot"
                                    type="radio"
                                    style={{
                                      width: "2rem",
                                      height: "2rem",
                                      color: "#47cacc",
                                    }}
                                    checked={timeSlot == item}
                                  />
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <h2 style={{ fontWeight: "400" }}>
                            No Slot Available
                          </h2>
                        )}
                      </form>
                    </div>
                  </div>
                  <div className={styles.packageDivSlot}>
                    <span className={styles.packageDivSlot_head}>
                      Test Details
                    </span>
                    {familyCartData &&
                      familyCartData.length > 0 &&
                      familyCartData.map((product, index) => {
                        return (
                          <MapProtoUser
                            product={product}
                            key={index}
                            hideDelete={true}
                            showSlot={showSlot}
                            setSelAddr={setSelAddr}
                            setChangeMem={setChangeMem}
                            setBookingPackName={setBookingPackName}
                            setBookingPackPrice={setBookingPackPrice}
                            setBookingPackId={setBookingPackId}
                            setOpendrawer={setOpendrawer}
                            opendrawer={opendrawer}
                            setState2={setState2}
                          />
                        );
                      })}
                  </div>

                  <RightSideCartPage
                    showSlot={showSlot}
                    setShowSlot={setShowSlot}
                    citySelected={citySelect}
                    totalPrice={totalPrice}
                    delvChrg={delvChrg}
                    itemCount={itemCount}
                    discount={discount}
                    setDiscount={setDiscount}
                    setAppliedCoupnData={setAppliedCoupnData}
                    cpnDiscount={cpnDiscount}
                    setSelAddr={setSelAddr}
                    setChangeMem={setChangeMem}
                    setBookingPackName={setBookingPackName}
                    setBookingPackPrice={setBookingPackPrice}
                    setBookingPackId={setBookingPackId}
                    setOpendrawer={setOpendrawer}
                    setState2={setState2}
                    giftcardCoupon={giftcardCoupon}
                    setGiftcardCoupon={setGiftcardCoupon}
                    notifPacks={notifPacks}
                    ItemidInCart={ItemidInCart}
                    setItemidInCart={setItemidInCart}
                    ItemInCart={ItemInCart}
                    setItemInCart={setItemInCart}
                    isGiftcard={isGiftcard}
                    setIsgiftcard={setIsgiftcard}
                    addonEligLst={addonEligLst}
                    opendrawer={opendrawer}
                  />
                  <div
                    className={styles.sticky_section_div}
                    style={{ background: "#fff" }}
                  >
                    {/* <div className={styles.to_pay_group_div}>
                      <div className={styles.to_pay_div}>
                        <span>To Pay</span>
                        <span>₹{totalPrice + delvChrg - cpnDiscount}</span>
                      </div>
                      <span>
                        *inclusive of all the taxes, fees and subject to
                        availability
                      </span>
                    </div> */}
                    <div
                      style={{ background: "#fff" }}
                      className={`${styles.to_pay_group_dov_mov} ${styles.to_pay_group_dov_mov2} normal_text`}
                    >
                      <span
                        className={`${styles.totalMobile} text_dark font_bold font_2ren`}
                      >
                        ₹{" "}
                        {totalPrice + delvChrg - cpnDiscount < 0
                          ? 0
                          : totalPrice + delvChrg - cpnDiscount}
                      </span>
                      <span
                        className={styles.text_secondary}
                        id={styles.billDetailMob}
                        onClick={() => {
                          // setViewDetailBill(!viewDetailBill)
                          setState({
                            isPannerOpenBillDetails: true,
                          });
                        }}
                      >
                        {" "}
                        VIEW DETAILED BILL <MdKeyboardArrowUp />{" "}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        if (timeSlot == "") {
                          // window.alert("Please select a time slot");
                          toast.error("Please select appointment time.", {
                            position: "bottom-center",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                          });
                        } else {
                          setShwoPaymentPage(true);
                        }
                      }}
                      className={styles.checkout_btn}
                    >
                      CONTINUE <MdArrowRightAlt />
                    </button>

                    <ToastContainer
                      position="bottom-center"
                      autoClose={5000}
                      hideProgressBar={false}
                      newestOnTop={false}
                      closeOnClick
                      rtl={false}
                      pauseOnFocusLoss
                      draggable
                      pauseOnHover
                    />

                    <SwipeableDrawer
                      // className="detailed_view_slide"
                      // overlayClassName="some-custom-overlay-class"
                      // hideHeader
                      open={state.isPannerOpenBillDetails}
                      anchor="bottom"
                      onClose={() => {
                        // triggered on "<" on left top click or on outside click
                        setState({ isPannerOpenBillDetails: false });
                      }}
                    >
                      <div className={styles.slider_mobile_pack_cart}>
                        <h2>BILL DETAILS</h2>
                        <span
                          onClick={() =>
                            setState({ isPannerOpenBillDetails: false })
                          }
                          style={{ fontSize: "14px", color: "#659AC9" }}
                        >
                          Hide <MdKeyboardArrowDown />
                        </span>
                      </div>

                      <hr
                        style={{
                          width: "100%",
                          height: "2px",
                          background: "gray",
                        }}
                      />

                      <div className={styles.receipt_mobile}>
                        <div className={styles.mob_slide_receipt}>
                          {/* <div className="itemTotalMob">
                                    <span>Items Total </span>{" "}
                                    <span>₹{totalPrice}</span>
                                  </div> */}
                          <div className={styles.upper_receipt}>
                            <span>Sample collection charges </span>
                            {delvChrg == 0 ? (
                              <span>
                                <span
                                  style={{
                                    textDecoration: "line-through",
                                  }}
                                >
                                  ₹{delvChrg}
                                </span>{" "}
                                <storng
                                  style={{
                                    color: "#47CACC",
                                    fontWeight: "600",
                                  }}
                                >
                                  FREE
                                </storng>
                              </span>
                            ) : (
                              <span>₹{delvChrg}</span>
                            )}
                          </div>
                          <div className={styles.toCenter}>
                            <hr
                              style={{
                                width: "90%",
                                height: "2px",
                                color: "#A2A2A2",
                                marginTop: "5px",
                              }}
                            />
                          </div>

                          <div className={styles.mrp_total}>
                            <span>Offer Price</span> <span>₹{totalPrice}</span>
                          </div>
                          <div className={styles.mrp_total}>
                            <span>Sample Collection Charges</span>{" "}
                            <span>₹{delvChrg}</span>
                          </div>
                          {/* <div className="mrp_total">
                                  <span>Discount is:</span>
                                  <span>{packageDiscount}</span>
                                </div> */}
                          {/* <div className={styles.mrp_total}>
                            <span>Discount</span> <span>₹{discount}</span>
                          </div> */}
                          {cpnDiscount > 0 ? (
                            <div className={styles.mrp_total}>
                              <span
                                style={{
                                  color: "#31CCB0",
                                  fontWeight: "600",
                                }}
                              >
                                {isRedcash
                                  ? "Redcash"
                                  : isGiftcard
                                  ? "Giftcard"
                                  : "Coupon"}{" "}
                                Applied
                              </span>
                              -<span>-₹{cpnDiscount}</span>
                            </div>
                          ) : null}

                          <div className={styles.toCenter}>
                            <hr
                              style={{
                                width: "90%",
                                height: "2px",
                                color: "#A2A2A2",
                                marginTop: "5px",
                              }}
                            />
                          </div>

                          <div
                            className={styles.mrp_total}
                            style={{ fontWeight: "600" }}
                          >
                            <span>Total Amount</span>{" "}
                            <span>
                              ₹{totalPrice + delvChrg - cpnDiscount}.0
                            </span>
                          </div>
                          <div className={styles.tandc}>
                            <span>
                              *inclusive of all the taxes, fees and subject to
                              availability
                            </span>
                          </div>
                          {showNotif ? (
                            <>
                              <div className={styles.priceUpdateDiv}>
                                <span>
                                  Price has been updated as per city selection
                                </span>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </SwipeableDrawer>
                  </div>
                </>
              ) : (
                <>
                  {!toPay ? (
                    <>
                      <div className={styles.payBackground}>
                        {/* screen 3 */}
                        <div className={styles.topNavCart}>
                          <HiArrowLeft onClick={() => setShowSlot(false)} />
                          <div className={styles.activeClassNav}>
                            <span
                              onClick={() => {
                                setShowSlot(false);
                              }}
                            >
                              Cart
                            </span>
                            <span className={styles.itemCount}>
                              {cartLength} {cartLength > 1 ? "item's" : "item"}
                            </span>
                          </div>

                          <hr
                            style={{
                              width: "50px",
                              background: "#47CACC",
                              border: "none",
                              height: "1px",
                            }}
                          />

                          <div className={styles.activeClassPickup}>
                            <span onClick={() => setShwoPaymentPage(false)}>
                              Pickup
                            </span>
                          </div>

                          <hr
                            style={{
                              width: "50px",
                              background: "#47CACC",
                              border: "none",
                              height: "1px",
                            }}
                          />
                          <span>Payment</span>
                        </div>

                        <div className={styles.receipt_mobile}>
                          <div className={styles.mob_slide_receipt_payment}>
                            <h1>Payment Details </h1>
                            {/* <div className={styles.upper_receipt}>
                              <span>Sample collection charges</span>
                              {delvChrg == 0 ? (
                                <span>
                                  <span
                                    style={{ textDecoration: "line-through" }}
                                  >
                                    ₹{delvChrg}
                                  </span>{" "}
                                  <storng
                                    style={{
                                      color: "#47CACC",
                                      fontWeight: "600",
                                    }}
                                  >
                                    FREE
                                  </storng>
                                </span>
                              ) : (
                                <span>₹{delvChrg}</span>
                              )}
                            </div> */}
                            <div className={styles.toCenter}>
                              <hr
                                style={{
                                  width: "90%",
                                  height: "2px",
                                  color: "#A2A2A2",
                                  marginTop: "5px",
                                }}
                              />
                            </div>
                            <div className={styles.mrp_total}>
                              <span>Offer Price</span>{" "}
                              <span>₹{totalPrice}</span>
                            </div>
                            <div className={styles.mrp_total}>
                              <span>Sample collection charges</span>
                              {delvChrg == 0 ? (
                                <span>
                                  {/* <span
                                    style={{ textDecoration: "line-through" }}
                                  >
                                    ₹{delvChrg}
                                  </span>{" "} */}
                                  <storng
                                    style={{
                                      color: "#47CACC",
                                      fontWeight: "600",
                                    }}
                                  >
                                    FREE
                                  </storng>
                                </span>
                              ) : (
                                <span>₹{delvChrg}</span>
                              )}
                            </div>
                            {/* <div className={styles.mrp_total}>
                            <span>Discount</span> <span>₹{discount}</span>
                          </div> */}
                            {cpnDiscount > 0 ? (
                              <div className={styles.mrp_total}>
                                <span
                                  style={{
                                    color: "#31CCB0",
                                    fontWeight: "600",
                                  }}
                                >
                                  {localStorage?.getItem(
                                    "is_redcash_applied"
                                  ) == "true"
                                    ? "Redcash"
                                    : giftcardCoupon
                                    ? "Gift card"
                                    : "Coupon"}{" "}
                                  Applied
                                </span>
                                <span>-₹{cpnDiscount}</span>
                              </div>
                            ) : null}
                            <div className={styles.toCenter}>
                              <hr
                                style={{
                                  width: "90%",
                                  height: "2px",
                                  color: "#A2A2A2",
                                  marginTop: "5px",
                                }}
                              />
                            </div>
                            <div
                              className={styles.mrp_total}
                              style={{
                                fontWeight: "600",
                                color: "black",
                                fontSize: "16px",
                              }}
                            />
                            <div
                              className={styles.mrp_total}
                              style={{
                                fontWeight: "600",
                                color: "black",
                                fontSize: "16px",
                              }}
                            >
                              <span> Total Amount </span>{" "}
                              <span>
                                ₹
                                {totalPrice + delvChrg - cpnDiscount < 0
                                  ? 0
                                  : totalPrice + delvChrg - cpnDiscount}
                                .0
                              </span>
                            </div>
                            <div className={styles.tandc}>
                              <span>
                                *inclusive of all the taxes, fees and subject to
                                availability
                              </span>
                            </div>
                            {showNotif ? (
                              <>
                                <div className={styles.priceUpdateDiv}>
                                  <span>
                                    Price has been updated as per city selection
                                  </span>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>
                      </div>
                      {/* need to add coupon code data on 2260 line */}

                      {couponData.results?.some(
                        (val) => val.name == activeCpn
                      ) ? (
                        <div
                          className={`${styles.applyCoupon} ${styles.applyCouponNewBook}`}
                        >
                          <div>
                            <div
                              className={`${styles.couponNameText} ${styles.couponNameTextNewBooking}`}
                            >
                              <Image
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/15358901-0442-4ed8-bdc6-adc9ce04a5c0.svg"
                                alt="coupon icon"
                                width={30}
                                height={30}
                              />
                              <span className={styles.appliedCpn}>
                                Applied {activeCpn}
                              </span>
                            </div>
                            <div className={styles.offerAppliedTextNewBooking}>
                              You saved rs.
                              {cpnDiscount > 0 ? cpnDiscount : cashback} on this
                              booking!
                            </div>
                          </div>
                          <div
                            onClick={removeCoupn}
                            className={`${styles.applyCouponExpand} ${styles.applyCouponEditNewBooking}`}
                          >
                            {/* <img src={metroCross} alt="" /> */}
                            Remove
                          </div>
                        </div>
                      ) : (
                        <div
                          className={
                            isRedcash || isGiftcard
                              ? `${styles.coupon_code_div} ${styles.coupon_code_div_new_cart} ${styles.disableDivNewBooking}`
                              : `${styles.coupon_code_div} ${styles.coupon_code_div_new_cart}`
                          }
                        >
                          <div
                            onClick={handleClickOpenSlider}
                            className={styles.left_coupon}
                          >
                            <Image
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ff469009-00a5-4d8e-a087-9fd5d0e2967b.svg"
                              alt="coupon icon"
                              width={30}
                              height={30}
                            />
                            <span>Select Coupon Code</span>
                          </div>
                          <span onClick={handleClickOpenSlider}>Apply</span>
                        </div>
                      )}

                      <SwipeableDrawer
                        className="couponSliderMob"
                        overlayClassName=" couponSliderOverlay"
                        open={state.isApplyCouponBottom}
                        // hideHeader
                        anchor="bottom"
                        onClose={() => {
                          // triggered on "<" on left top click or on outside click
                          setState({ isApplyCouponBottom: false });
                        }}
                        // width="100%"
                      >
                        <div className={styles.sliderBoxMob}>
                          <div
                            className={`${styles.bookSliderSelAddr} ${styles.bookFromSelAddr}`}
                          >
                            <div className={styles.bookSliderSelAddrArrow}>
                              <BsArrowLeftShort
                                onClick={() => {
                                  setState({ isApplyCouponBottom: false });
                                }}
                              />
                            </div>
                            <div className={styles.bookSliderSelAddrTxt}>
                              Apply Coupon
                            </div>
                          </div>
                          <div className={styles.applyCouponInnerBlockMob}>
                            <div className={styles.modalInputMob}>
                              <input
                                className={styles.modalTextInput}
                                type="text"
                                value={coupCode}
                                onChange={handleCoupCode}
                                placeholder="Enter Coupon Code"
                              />
                              <div
                                onClick={handleApplyCoupon}
                                className={styles.modalApplyButton}
                              >
                                Search
                              </div>
                            </div>
                            {coupError != "" ? (
                              <div className={styles.couponCodeError}>
                                {coupError}
                              </div>
                            ) : null}
                          </div>
                          <div
                            className={`${styles.applyCouponInnerBlock} ${styles.modalSelectCoupon}`}
                          >
                            Select coupons from the list
                          </div>
                          {couponData &&
                            couponData.results &&
                            couponData.results.length > 0 &&
                            couponData?.results?.map((val, index) => {
                              if (
                                val.is_active &&
                                val.org_type !== "imaging" &&
                                val.minimum_price < totalPrice
                              ) {
                                if (val?.packages && val.packages?.length > 0) {
                                  if (
                                    val.packages?.some((x) =>
                                      ItemidInCart?.includes(x.id)
                                    )
                                  ) {
                                    return (
                                      <>
                                        <div key={index}>
                                          <div
                                            className={styles.bookFormCouponBox}
                                            data-tip={
                                              val.tnc != null && val.tnc != ""
                                                ? "Terms and Conditions:<br>" +
                                                  val.tnc
                                                    .split("\r\n")
                                                    .join("<br>")
                                                : null
                                            }
                                          >
                                            <div
                                              className={
                                                styles.modalCouponsList
                                              }
                                            >
                                              <RiCoupon3Fill className="font_2ren text_secondary" />
                                              &emsp;
                                              <div
                                                className={
                                                  styles.modalCouponName
                                                }
                                              >
                                                {val.name}{" "}
                                                <div
                                                  onClick={() =>
                                                    applyCoupn(val)
                                                  }
                                                  // setState({
                                                  //   isApplyCouponBottom: false,
                                                  // });
                                                  // onOpenCoupnRedModal();

                                                  className={
                                                    styles.modalApplyButton
                                                  }
                                                >
                                                  Apply
                                                </div>
                                              </div>
                                            </div>

                                            <div
                                              className={
                                                styles.modalCouponDiscount
                                              }
                                            >
                                              GET{" "}
                                              {val.discount_type ==
                                              "percentage" ? (
                                                <span>{val.discount}%</span>
                                              ) : (
                                                <span>₹{val.discount}</span>
                                              )}{" "}
                                              {val.is_red_cash
                                                ? "Cashback"
                                                : "Off"}
                                            </div>
                                            <ReactTooltip
                                              place="bottom"
                                              html={true}
                                            />
                                          </div>
                                        </div>
                                      </>
                                    );
                                  } else {
                                    return null;
                                  }
                                } else {
                                  return (
                                    <>
                                      <div key={index}>
                                        <div
                                          className={styles.bookFormCouponBox}
                                          data-tip={
                                            val.tnc != null && val.tnc != ""
                                              ? "Terms and Conditions:<br>" +
                                                val.tnc
                                                  .split("\r\n")
                                                  .join("<br>")
                                              : null
                                          }
                                        >
                                          <div
                                            className={styles.modalCouponsList}
                                          >
                                            <RiCoupon3Fill className="font_2ren text_secondary" />
                                            &emsp;
                                            <div
                                              className={styles.modalCouponName}
                                            >
                                              {val.name}{" "}
                                              <div
                                                onClick={() => applyCoupn(val)}
                                                // setState({
                                                //   isApplyCouponBottom: false,
                                                // });
                                                // onOpenCoupnRedModal();

                                                className={
                                                  styles.modalApplyButton
                                                }
                                              >
                                                Apply
                                              </div>
                                            </div>
                                          </div>

                                          <div
                                            className={
                                              styles.modalCouponDiscount
                                            }
                                          >
                                            GET{" "}
                                            {val.discount_type ==
                                            "percentage" ? (
                                              <span>{val.discount}%</span>
                                            ) : (
                                              <span>₹{val.discount}</span>
                                            )}{" "}
                                            {val.is_red_cash
                                              ? "Cashback"
                                              : "Off"}
                                          </div>
                                          <ReactTooltip
                                            place="bottom"
                                            html={true}
                                          />
                                        </div>
                                        {/* modal coupon */}
                                      </div>
                                    </>
                                  );
                                }
                              }
                              //  add a else loading for the loader
                            })}
                        </div>
                      </SwipeableDrawer>

                      <Modal
                        open={coupnRedModal}
                        onClose={onCloseCoupnRedModal}
                        classNames={{
                          modal: "cartModalMob",
                        }}
                        center
                      >
                        {/* <h1>Hello from modal</h1> */}
                        <div className={styles.modal2}>
                          <div className={styles.discountImgModal2}>
                            <Image
                              src={
                                "https://staticcdn.redcliffelabs.com/media/gallary-file/None/64a095ee-c49c-485d-8428-79385800136b.svg"
                              }
                              width={30}
                              height={30}
                              alt=""
                            />
                          </div>
                          <div className={styles.coupnAppliedModal2}>
                            <span className={styles.coupnNameModal2}>
                              {isRedcash ? (
                                "Redcash"
                              ) : isGiftcard ? (
                                "Giftcard"
                              ) : (
                                <span>{activeCpn}</span>
                              )}
                            </span>
                            <span className={styles.modal2appliedText}>
                              &nbsp;applied
                            </span>
                          </div>
                          <div className={styles.modal2Discount}>
                            ₹
                            {isGiftcard
                              ? cpnDiscount
                              : cashback != 0
                              ? cashback
                              : cpnDiscount}
                          </div>
                          <div className={styles.modal2savings}>
                            {isGiftcard
                              ? "paid"
                              : cashback != 0
                              ? cashback != 0 && cpnDiscount != 0
                                ? "cashback and"
                                : "cashback with "
                              : "savings with "}
                            {isGiftcard
                              ? "giftcard"
                              : cashback != 0 && cpnDiscount != 0
                              ? ""
                              : "this coupon"}
                          </div>
                          <div className={styles.modal2Discount}>
                            {cashback != 0 && cpnDiscount != 0
                              ? "₹" + cpnDiscount
                              : null}
                          </div>
                          <div className={styles.modal2savings}>
                            {cashback != 0 && cpnDiscount != 0
                              ? "discount with this coupon"
                              : null}
                          </div>
                          {/* <div className="modal2filler">
                                     {activeCpn} 
                                           and save on your order
                                       </div> */}
                        </div>
                      </Modal>

                      {isRedcash ? (
                        <div className={styles.redcash_div}>
                          <div className={styles.left_redcash}>
                            <Image
                              className="redcashImgNewBooking"
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/37064d63-c9e4-465a-b824-de51689e7eda.svg"
                              alt=""
                              width={30}
                              height={30}
                            />
                            <div className={styles.span_red}>
                              <span style={{ fontSize: "16px" }}>
                                Redcash Applied ₹{redcashApplied}
                              </span>
                              <span
                                style={{
                                  fontSize: "14px",
                                  color: "#FF9100",
                                }}
                              >
                                Available Redcash Balance ₹
                                {redBalance > 0 ? redBalance : "0"}
                              </span>
                            </div>
                          </div>
                          <input
                            checked={isRedcash}
                            onChange={handleRedcashChange}
                            value={isRedcash}
                            type="checkbox"
                            style={{ width: "15px", height: "15px" }}
                          />
                        </div>
                      ) : (
                        <div className={styles.redcash_div}>
                          <div className={styles.left_redcash}>
                            <Image
                              className={styles.redcashImgNewBooking}
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/37064d63-c9e4-465a-b824-de51689e7eda.svg"
                              alt=""
                              width={30}
                              height={30}
                            />
                            <div className={styles.span_red}>
                              <span style={{ fontSize: "16px" }}>
                                Pay Via Redcash
                              </span>
                              <span
                                style={{
                                  fontSize: "14px",
                                  color: "#FF9100",
                                }}
                              >
                                Available Redcash Balance ₹
                                {redBalance ? redBalance : "0"}
                              </span>
                              {}
                            </div>
                          </div>
                          <input
                            checked={isRedcash}
                            onChange={handleRedcashChange}
                            value={isRedcash}
                            type="checkbox"
                            style={{ width: "15px", height: "15px" }}
                          />
                        </div>
                      )}
                      {
                        <div
                          className={
                            !isRedcash
                              ? `${styles.redcash_div}`
                              : `${styles.redcash_div} ${styles.disableDivNewBooking}`
                          }
                        >
                          <div className={styles3.left_redcash}>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="23.339"
                              height="16.593"
                              viewBox="0 0 23.339 16.593"
                            >
                              <g
                                id="gift-card_1_"
                                data-name="gift-card (1)"
                                transform="translate(0 -74)"
                              >
                                <g
                                  id="Group_10984"
                                  data-name="Group 10984"
                                  transform="translate(0 74)"
                                >
                                  <g id="Group_10983" data-name="Group 10983">
                                    <path
                                      id="Path_19546"
                                      data-name="Path 19546"
                                      d="M21.06,74H2.279A2.282,2.282,0,0,0,0,76.279V88.313a2.282,2.282,0,0,0,2.279,2.279H9.345a.456.456,0,1,0,0-.912H2.279A1.369,1.369,0,0,1,.912,88.313V82.752h9.907a1.384,1.384,0,0,0,.62.9,1.4,1.4,0,0,0,.336.155l-.8,1.38a.456.456,0,0,0,.512.669l1.092-.293.292,1.092a.456.456,0,0,0,.835.11l2.078-3.6,2.6,4.629a.456.456,0,0,0,.838-.106l.292-1.092,1.092.293a.456.456,0,0,0,.515-.665l-1.34-2.362c.042,0,.085.006.127.006a1.395,1.395,0,0,0,1.364-1.12h1.155v5.561a1.369,1.369,0,0,1-1.368,1.368H16.5V87.219a.456.456,0,0,0-.912,0v2.462H13.221a.456.456,0,1,0,0,.912H21.06a2.282,2.282,0,0,0,2.279-2.279V76.279A2.282,2.282,0,0,0,21.06,74Zm-9.133,8.885a.472.472,0,0,1-.223-.406V79.286h0a.48.48,0,0,1,.685-.434l2.237,1.055a1.385,1.385,0,0,0-.085.48v.975a1.384,1.384,0,0,0,.091.494l-2.242,1.058A.472.472,0,0,1,11.927,82.885Zm1.537,2.474-.125-.469a.456.456,0,0,0-.558-.322l-.464.125.59-1.014,2.1-.991Zm-.686-7.332a1.392,1.392,0,0,0-1.986,1.259V81.84H.912V76.279a1.369,1.369,0,0,1,1.368-1.368H15.59v3.905a.453.453,0,0,0,.051.209,1.383,1.383,0,0,0-.409.159Zm3.388,3.815h-.234a.481.481,0,0,1-.48-.48v-.975a.481.481,0,0,1,.48-.48h.234a.481.481,0,0,1,.48.48v.975A.481.481,0,0,1,16.166,81.842ZM19.79,85.73l-.48-.129a.456.456,0,0,0-.558.322l-.121.452-2.07-3.68a1.383,1.383,0,0,0,.286-.121l1.574.743Zm.374-2.845a.472.472,0,0,1-.462.029l-2.236-1.055a1.385,1.385,0,0,0,.092-.5v-.975a1.386,1.386,0,0,0-.086-.483L19.7,78.851a.48.48,0,0,1,.685.434v3.194h0A.472.472,0,0,1,20.164,82.885Zm2.263-1.045H21.3V79.286a1.392,1.392,0,0,0-1.986-1.259l-2.45,1.156a1.382,1.382,0,0,0-.412-.159.453.453,0,0,0,.05-.207V74.912H21.06a1.369,1.369,0,0,1,1.368,1.368V81.84Z"
                                      transform="translate(0 -74)"
                                      fill="#2e2e2e"
                                    />
                                  </g>
                                </g>
                                <g
                                  id="Group_10986"
                                  data-name="Group 10986"
                                  transform="translate(10.792 89.681)"
                                >
                                  <g id="Group_10985" data-name="Group 10985">
                                    <path
                                      id="Path_19547"
                                      data-name="Path 19547"
                                      d="M237.528,418.134a.456.456,0,1,0,.134.322A.459.459,0,0,0,237.528,418.134Z"
                                      transform="translate(-236.75 -418)"
                                      fill="#2e2e2e"
                                    />
                                  </g>
                                </g>
                                <g
                                  id="Group_10988"
                                  data-name="Group 10988"
                                  transform="translate(2.462 76.462)"
                                >
                                  <g id="Group_10987" data-name="Group 10987">
                                    <path
                                      id="Path_19548"
                                      data-name="Path 19548"
                                      d="M61.179,128H54.456a.456.456,0,0,0,0,.912h6.724a.456.456,0,0,0,0-.912Z"
                                      transform="translate(-54 -128)"
                                      fill="#2e2e2e"
                                    />
                                  </g>
                                </g>
                                <g
                                  id="Group_10990"
                                  data-name="Group 10990"
                                  transform="translate(2.462 86.763)"
                                >
                                  <g id="Group_10989" data-name="Group 10989">
                                    <path
                                      id="Path_19549"
                                      data-name="Path 19549"
                                      d="M61.179,354H54.456a.456.456,0,0,0,0,.912h6.724a.456.456,0,0,0,0-.912Z"
                                      transform="translate(-54 -354)"
                                      fill="#2e2e2e"
                                    />
                                  </g>
                                </g>
                                <g
                                  id="Group_10992"
                                  data-name="Group 10992"
                                  transform="translate(2.462 78.923)"
                                >
                                  <g id="Group_10991" data-name="Group 10991">
                                    <path
                                      id="Path_19550"
                                      data-name="Path 19550"
                                      d="M57.282,182H54.456a.456.456,0,0,0,0,.912h2.826a.456.456,0,0,0,0-.912Z"
                                      transform="translate(-54 -182)"
                                      fill="#2e2e2e"
                                    />
                                  </g>
                                </g>
                                <g
                                  id="Group_10994"
                                  data-name="Group 10994"
                                  transform="translate(7.051 78.923)"
                                >
                                  <g id="Group_10993" data-name="Group 10993">
                                    <path
                                      id="Path_19551"
                                      data-name="Path 19551"
                                      d="M155.468,182.134a.456.456,0,1,0,.134.322A.459.459,0,0,0,155.468,182.134Z"
                                      transform="translate(-154.69 -182)"
                                      fill="#2e2e2e"
                                    />
                                  </g>
                                </g>
                              </g>
                            </svg>

                            <div className={styles3.span_red}>
                              <span
                                style={{ fontSize: "16px", marginLeft: "8px" }}
                              >
                                Pay Via Gift Card
                              </span>
                              <div className={styles3.applyGiftcard}>
                                <input
                                  className={styles3.giftcardCode}
                                  type="text"
                                  placeholder="Enter gift card code"
                                  onChange={(e) => {
                                    !isGiftcard
                                      ? setGiftcardCoupon(e.target.value)
                                      : null;
                                  }}
                                  style={
                                    isGiftcard
                                      ? { caretColor: "transparent" }
                                      : null
                                  }
                                  value={giftcardCoupon}
                                />
                                {isGiftcard ? (
                                  <span onClick={handleRemoveGiftcard}>
                                    Remove
                                  </span>
                                ) : (
                                  <span
                                    onClick={() => {
                                      giftcardCoupon.trim() != ""
                                        ? handleApplyGiftcard()
                                        : null;
                                    }}
                                  >
                                    Apply
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      }

                      <div className={styles.sticky_section_div}>
                        <div className={styles.to_pay_group_div}>
                          <div className={styles.to_pay_div}>
                            <span>To Pay</span>
                            <span>
                              ₹
                              {totalPrice + delvChrg - cpnDiscount < 0
                                ? 0
                                : totalPrice + delvChrg - cpnDiscount}
                            </span>
                          </div>
                          <span>
                            *inclusive of all the taxes, fees and subject to
                            availability
                          </span>
                        </div>

                        <div className={styles.to_pay_group_dov_mov}>
                          <span
                            className={`${styles.totalMobilePayment}  ${styles.totalMobilePayment2}`}
                          >
                            ₹{" "}
                            {totalPrice + delvChrg - cpnDiscount < 0
                              ? 0
                              : totalPrice + delvChrg - cpnDiscount}
                          </span>
                          {/* <span
                                id="billDetailMob"
                                onClick={() => {
                                  // setViewDetailBill(!viewDetailBill)
                                  setState({
                                    isPannerOpenBillDetails: true,
                                  });
                                }}
                              >
                                {" "}
                                VIEW DETAILED BILL <MdKeyboardArrowUp />{" "}
                               
                              </span> */}
                        </div>

                        <buttons
                          onClick={() => {
                            setShwoPaymentPage(true);
                            setToPay(true);
                          }}
                          className={styles.checkout_btn}
                        >
                          PAY NOW <MdArrowRightAlt />
                        </buttons>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.topNavCart}>
                        <HiArrowLeft onClick={() => setShowSlot(false)} />

                        <div className={styles.activeClassNav}>
                          <span
                            onClick={() => {
                              setShowSlot(false);
                            }}
                          >
                            Cart
                          </span>
                          <span className={styles.itemCount}>
                            {cartLength} {cartLength > 1 ? "item's" : "item"}
                          </span>
                        </div>

                        <hr
                          style={{
                            width: "50px",
                            background: "#47CACC",
                            border: "none",
                            height: "1px",
                          }}
                        />

                        <span
                          className={styles.activeClassPickup}
                          onClick={() => setShwoPaymentPage(false)}
                        >
                          Pickup
                        </span>

                        <hr
                          style={{
                            width: "50px",
                            background: "#47CACC",
                            border: "none",
                            height: "1px",
                          }}
                        />

                        <span
                          onClick={() => {

                            setToPay(false);
                          }}
                        >
                          Payment
                        </span>
                      </div>

                      {!zeroprice ? (
                        <>
                          <div className={styles.payment_div_mo}>
                            <h2>Pay Via</h2>
                            <Image
                              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/824ad9bb-3691-4688-968a-2a4197a624c2.svg"
                              alt="razor pay img"
                              width={120}
                              height={50}
                            />{" "}
                            <br />
                            {razorPayLoading ? (
                              <div className={styles.razorLoader}></div>
                            ) : (
                              <button
                                onClick={handleRazorpay}
                                disabled={
                                  razorPayLoading ||
                                  totalPrice + delvChrg - cpnDiscount <= 0
                                }
                                style={
                                  totalPrice + delvChrg - cpnDiscount <= 0
                                    ? { opacity: "0.5" }
                                    : null
                                }
                              >
                                Pay ₹{" "}
                                {totalPrice + delvChrg - cpnDiscount < 0
                                  ? 0
                                  : totalPrice + delvChrg - cpnDiscount}{" "}
                                securely <MdArrowRightAlt />{" "}
                              </button>
                            )}
                            <hr />
                            <span>Book Now And Pay Later</span>
                            <p>
                              Don&apos;t worry your booking will be executed
                              after confirmation. You can still make the payment
                              from Profile My Order
                            </p>
                            <button
                              className={styles.payLate}
                              onClick={handlePayLater}
                            >
                              {razorPayLoading ? (
                                <div className={styles.razorLoader}></div>
                              ) : (
                                <>
                                  {totalPrice + delvChrg - cpnDiscount <= 0 ? (
                                    <>
                                      Confirm Booking <MdArrowRightAlt />
                                    </>
                                  ) : (
                                    <>
                                      {" "}
                                      I Will Pay Later <MdArrowRightAlt />{" "}
                                    </>
                                  )}
                                </>
                              )}
                              {/* I Will Pay Later <MdArrowRightAlt />{" "} */}
                            </button>
                          </div>

                          {/* <div className={styles.privacyPolicy} >
                            <input type="checkbox" />
                            <p>I accept the <span onClick={() => router.push("/terms-of-use")} style={{ textDecoration: "underline" }}> Terms & Conditions</span>,  <span onClick={() => router.push("/privacy-policy")} style={{ textDecoration: "underline" }} > Privacy Policy </span> before booking.</p>
                        </div> */}
                        </>
                      ) : (
                        <div className={styles.payment_div_mo}>
                          <span>Complete Your Booking</span>
                          <button
                            style={{ marginTop: "2rem" }}
                            className={styles.payLate}
                            onClick={handlePayLater}
                          >
                            {razorPayLoading ? (
                              <div className={styles.razorLoader}></div>
                            ) : (
                              <>
                                CONFIRM <MdArrowRightAlt />
                              </>
                            )}
                            {/* I Will Pay Later <MdArrowRightAlt />{" "} */}
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </>
          )}
        </>
      ) : (
        <>
          <div className={styles.topNavCart}>
            <Link
              href={`/${
                citySelect && citySelect !== "Delhi" ? citySelect : ""
              }`}
              style={{ display: "flex" }}
              passHref
            >
              <HiArrowLeft style={{ color: "black" }} />
            </Link>
            <div className={styles.activeClassPickup}>
              <span>Cart</span>
            </div>
            <hr style={{ width: "50px", background: "black" }} />
            <span style={{ color: "#A7A7A7" }}>Pickup</span>
            <hr style={{ width: "50px", background: "black" }} />
            <span style={{ color: "#A7A7A7" }}>Payment</span>
          </div>
          <div className={styles.cartDiv}>
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/dc2c4338-9b68-4b36-9c43-2969dca2665a.svg"
              alt="cart_img"
              width={350}
              height={300}
            />
            <div className={styles.cartDesc}>
              <h2 className={styles.cartHeading}>Your Cart is Empty! {}</h2>
              <p className={`${styles.font_2rem} ${styles.cartmsg}`}>
                There are no items in your cart. Explore and add packages!
              </p>
              <Link
                href={`/${
                  citySel && citySel != "" ? citySel.toLowerCase() : "delhi"
                }/package`}
                passHref
              >
                <span className={styles.exploreBtn}>EXPLORE PACKAGES</span>
              </Link>
            </div>
          </div>
        </>
      )}
      <Modal
        open={cityModal}
        onClose={() => setCityModal(false)}
        center
        classNames={{
          modal: `${styles2.selectCityModal}`,
        }}
      >
        <div
          style={{
            boxShadow: "0px 3px 6px #00000029",
            overflowX: "hidden",
          }}
          className="selectCityPopUp"
        >
        </div>
      </Modal>
      <BookingSlide
        open={opendrawer}
        selAddr={selAddr}
        changeMem={changeMem}
        bookingPackName={bookingPackName}
        bookingPackPrice={bookingPackPrice}
        bookingPackId={bookingPackId}
        close={() => {
          setOpendrawer(false);
        }}
        position={"left"}
      />
    </>
  );
};

const RightSideCartPage = ({
  showSlot,
  familyCartData,
  setShowSlot,
  citySelect,
  totalPrice,
  delvChrg,
  itemCount,
  discount,
  setDiscount,
  cpnDiscount,
  setCpnDiscount,
  setAppliedCoupnData,
  setPackCardBs,
  setState2,
  cityModal,
  setSelAddr,
  setChangeMem,
  setBookingPackName,
  setBookingPackPrice,
  setBookingPackId,
  setOpendrawer,
  giftcardCoupon,
  setGiftcardCoupon,
  notifPacks,
  isGiftcard,
  isRedcash,
  setIsgiftcard,
  addonEligLst,
  opendrawer,
}) => {
  const router = useRouter();
  const [state, setState] = useState({
    isPaneOpen: false,
    isPaneOpenBottom: false,
    isPannerOpenBillDetails: false,
    isApplyCouponBottom: false,
  });

  const [openCartt, setOpenCartt] = useState(false);
  const [open, setOpen] = useState(false);
  const [viewDetailBill, setViewDetailBill] = useState(false);
  const [navCityLst, setNavCityLst] = useState("");
  const [cityToSet, setCityToSet] = useState("");
  const citySel = useSelector((state) => state.city.citySelect);
  const [showNotif, setShowNotif] = useState(false);
  const [showNotif2, setShowNotif2] = useState(false);
  const [showNotif3, setShowNotif3] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
      city: citySel == undefined ? "" : citySel,
    };
    dispatch(getCityData());
    if (user?.token) {
      dispatch(getFamilyCartData(data));
    }
    setTimeout(() => {
      dispatch(getFamilyMemberDetails(data));
    }, 200);
  }, [citySel, opendrawer]);
  const cities = useSelector((state) => state.BookingSlice.cities);
  useEffect(() => {

    setNavCityLst(
      cities?.cities?.map((val) => {
        return { name: val.replace("_", " "), value: val };
      })
    );
  }, [cities]);

  const dispatch = useDispatch();

  return (
    <>
      {!showSlot ? (
        <>
          <div className={styles.right_cart_details_member}>
            {familyCartData &&
              familyCartData.length > 0 &&
              familyCartData.map((product, index) => {
                return (
                  <MapProtoUser
                    product={product}
                    key={index}
                    hideDelete={false}
                    showSlot={showSlot}
                    setSelAddr={setSelAddr}
                    setChangeMem={setChangeMem}
                    setBookingPackName={setBookingPackName}
                    setBookingPackPrice={setBookingPackPrice}
                    setBookingPackId={setBookingPackId}
                    setOpendrawer={setOpendrawer}
                    opendrawer={opendrawer}
                    setState2={setState2}
                  />
                );
              })}

            <SwipeableDrawer
              // className="detailed_view_slide"
              // overlayClassName="some-custom-overlay-class"
              // hideHeader
              open={state.isPannerOpenBillDetails}
              anchor="bottom"
              classes={styles.vieMore}
              onClose={() => {
                // triggered on "<" on left top click or on outside click
                setState({ isPannerOpenBillDetails: false });
              }}
            >
              <div className={styles.slider_mobile_pack_cart}>
                <h2>BILL DETAILS</h2>
                <span
                  onClick={() => setState({ isPannerOpenBillDetails: false })}
                  style={{ fontSize: "14px", color: "#659AC9" }}
                >
                  Hide <MdKeyboardArrowDown />
                </span>
              </div>

              <hr
                style={{
                  width: "100%",
                  height: "2px",
                  background: "gray",
                }}
              />

              <div className={styles.receipt_mobile}>
                <div className={styles.mob_slide_receipt}>
                  {/* <div className="itemTotalMob">
                                    <span>Items Total </span>{" "}
                                    <span>₹{totalPrice}</span>
                                  </div> */}
                  <div className={styles.upper_receipt}>
                    {/* <span>Sample collection charges </span>
                    {delvChrg == 0 ? (
                      <span>
                        <span
                          style={{
                            textDecoration: "line-through",
                          }}
                        >
                          ₹{delvChrg}
                        </span>{" "}
                        <storng
                          style={{
                            color: "#47CACC",
                            fontWeight: "600",
                          }}
                        >
                          FREE
                        </storng>
                      </span>
                    ) : (
                      <span>₹{delvChrg}</span>
                    )} */}
                  </div>
                  {/* <div className={styles.toCenter}>
                    <hr
                      style={{
                        width: "90%",
                        height: "2px",
                        color: "#A2A2A2",
                        marginTop: "5px",
                      }}
                    />
                  </div> */}

                  <div className={styles.mrp_total}>
                    <span>Offer Price</span> <span>₹{totalPrice}</span>
                  </div>
                  <div className={styles.mrp_total}>
                    {/* <span>Sample Collection Charges</span>{" "}
                    <span>₹{delvChrg}</span> */}
                    <span>Sample collection charges </span>
                    {delvChrg == 0 ? (
                      <span>
                        {/* <span
                          style={{
                            textDecoration: "line-through",
                          }}
                        >
                          ₹{delvChrg}
                        </span>{" "} */}
                        <storng
                          style={{
                            color: "#47CACC",
                            fontWeight: "600",
                          }}
                        >
                          FREE
                        </storng>
                      </span>
                    ) : (
                      <span>₹{delvChrg}</span>
                    )}
                  </div>
                  {/* <div className="mrp_total">
                                  <span>Discount is:</span>
                                  <span>{packageDiscount}</span>
                                </div> */}
                  {/* <div className={styles.mrp_total}>
                    <span>Discount</span> <span>₹{discount}</span>
                  </div> */}
                  {cpnDiscount > 0 ? (
                    <div className={styles.mrp_total}>
                      <span
                        style={{
                          color: "#31CCB0",
                          fontWeight: "600",
                        }}
                      >
                        {isRedcash
                          ? "Redcash"
                          : isGiftcard
                          ? "Gift card"
                          : "Coupon"}{" "}
                        Applied
                      </span>
                      -<span>-₹{cpnDiscount}</span>
                    </div>
                  ) : null}

                  <div className={styles.toCenter}>
                    <hr
                      style={{
                        width: "90%",
                        height: "2px",
                        color: "#A2A2A2",
                        marginTop: "5px",
                      }}
                    />
                  </div>

                  <div
                    className={styles.mrp_total}
                    style={{ fontWeight: "600" }}
                  >
                    <span>Total Amount</span>{" "}
                    <span>
                      ₹
                      {totalPrice + delvChrg - cpnDiscount < 0
                        ? 0
                        : totalPrice + delvChrg - cpnDiscount}
                      .0
                    </span>
                  </div>
                  <div className={styles.tandc}>
                    <span>
                      *inclusive of all the taxes, fees and subject to
                      availability
                    </span>
                  </div>
                  {showNotif ? (
                    <>
                      <div className={styles.priceUpdateDiv}>
                        <span>
                          Price has been updated as per city selection
                        </span>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            </SwipeableDrawer>

            <div
              className={`${viewDetailBill} ? ${styles.bill_detail_mob} : ${styles.bill_detail_mob_hide}`}
            ></div>
          </div>
          <button
            className={styles.addMoreBtnMob}
            onClick={() => {
              router.push(`${citySel.toLowerCase()}/package`);
            }}
          >
            ADD MORE TEST
          </button>
        </>
      ) : (
        <>
          {familyCartData &&
            familyCartData.length > 0 &&
            familyCartData.map((product, index) => {
              return (
                <MapProtoUser
                  product={product}
                  key={index}
                  hideDelete={true}
                  showSlot={showSlot}
                  setSelAddr={setSelAddr}
                  setChangeMem={setChangeMem}
                  setBookingPackName={setBookingPackName}
                  setBookingPackPrice={setBookingPackPrice}
                  setBookingPackId={setBookingPackId}
                  setOpendrawer={setOpendrawer}
                  opendrawer={opendrawer}
                  setState2={setState2}
                />
              );
            })}
        </>
      )}
      <div className={styles.sticky_section_div}>
        {/* 1010 */}
        <SwipeableDrawer
          className="detailed_view_slide"
          hideHeader
          isOpen={state.isPannerOpenBillDetails}
          anchor="bottom"
          onRequestClose={() => {
            // triggered on "<" on left top click or on outside click
            setState({ isPannerOpenBillDetails: false });
          }}
        >
          <div className={styles.slider_mobile_pack_cart}>
            <h2>BILL DETAILS</h2>
            <span
              onClick={() => setState({ isPannerOpenBillDetails: false })}
              style={{ fontSize: "14px", color: "#659AC9" }}
            >
              Hide <MdKeyboardArrowDown />
            </span>
          </div>
          <hr
            style={{
              width: "100%",
              height: "2px",
              background: "gray",
            }}
          />

          <div className={styles.receipt_mobile}>
            <div className={styles.mob_slide_receipt}>
              {/* <div className="itemTotalMob">
                <span>Items Total </span> <span>₹{totalPrice}</span>
              </div> */}
              <div className={styles.upper_receipt}>
                <span>Sample collection charges </span>
                {delvChrg == 0 ? (
                  <span className={styles.freeCorlorMobile}>
                    <span style={{ textDecoration: "line-through" }}>
                      ₹{delvChrg}
                    </span>{" "}
                    <storng style={{ color: "#47CACC", fontWeight: "600" }}>
                      FREE
                    </storng>
                  </span>
                ) : (
                  <span>₹{delvChrg}</span>
                )}
              </div>
              <div className={styles.toCenter}>
                <hr
                  style={{
                    width: "90%",
                    height: "2px",
                    color: "#A2A2A2",
                    marginTop: "5px",
                  }}
                />
              </div>

              <div className={styles.mrp_total}>
                <span>Offer Price</span> <span>₹{totalPrice}</span>
              </div>
              <div className={styles.mrp_total}>
                <span>Sample Collection Charges</span> <span>₹{delvChrg}</span>
              </div>
              {/* <div className={styles.mrp_total}>
                <span>Discount</span> <span>₹{discount}</span>
              </div> */}
              {cpnDiscount > 0 ? (
                <div className={styles.mrp_total}>
                  <span
                    style={{
                      color: "#31CCB0",
                      fontWeight: "600",
                    }}
                  >
                    {isRedcash ? "Redcash" : isGiftcard ? "Giftcard" : "Coupon"}{" "}
                    Applied
                  </span>
                  -<span>-₹{cpnDiscount}</span>
                </div>
              ) : null}

              <div className={styles.toCenter}>
                <hr
                  style={{
                    width: "90%",
                    height: "2px",
                    color: "#A2A2A2",
                    marginTop: "5px",
                  }}
                />
              </div>

              <div className={styles.mrp_total} style={{ fontWeight: "600" }}>
                <span>Total Amount</span>{" "}
                <span>
                  ₹
                  {totalPrice + delvChrg - cpnDiscount < 0
                    ? 0
                    : totalPrice + delvChrg - cpnDiscount}
                  .0
                </span>
              </div>
              <div className={styles.tandc}>
                <span>
                  *inclusive of all the taxes, fees and subject to availability
                </span>
              </div>
              {showNotif ? (
                <>
                  <div className={styles.priceUpdateDiv}>
                    <span>Price has been updated as per city selection</span>
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </SwipeableDrawer>

        <div className={styles.to_pay_group_div}>
          <div className={styles.to_pay_div}>
            <span>To Pay</span>
            <span>
              ₹
              {totalPrice + delvChrg - cpnDiscount < 0
                ? 0
                : totalPrice + delvChrg - cpnDiscount}
            </span>
          </div>
          <div className={styles.tandc}>
            <span>
              *inclusive of all the taxes, fees and subject to availability
            </span>
          </div>
          {showNotif ? (
            <>
              <div className={styles.priceUpdateDiv}>
                <span>Price has been updated as per city selection</span>
              </div>
            </>
          ) : null}
        </div>

        <div className={`${styles.to_pay_group_dov_mov} normal_text`}>
          <span
            className={`${styles.totalMobilePayment} text_dark font_bold font_2ren`}
          >
            ₹{" "}
            {totalPrice + delvChrg - cpnDiscount < 0
              ? 0
              : totalPrice + delvChrg - cpnDiscount}
          </span>
          <span
            className={styles.text_secondary}
            id={styles.billDetailMob}
            onClick={() => {
              // setViewDetailBill(!viewDetailBill)
              setState({
                isPannerOpenBillDetails: true,
              });
            }}
          >
            {" "}
            VIEW DETAILED BILL <MdKeyboardArrowUp />{" "}
          </span>
        </div>

        {!showSlot ? (
          <button
            onClick={() => {
              if (
                JSON.parse(localStorage?.getItem("BookingAddress"))
                  ?.areapincode?.city?.display_name?.toString()
                  ?.toLowerCase()
                  .replace("_", " ") !=
                  citySel?.toLowerCase().replace("_", " ") ||
                (notifPacks != "" && notifPacks?.length > 0)
              ) {
                setShowSlot(true);
              } else {
                setShowSlot(true);
              }
            }}
            className={styles.checkout_btn}
          >
            CHECKOUT <MdArrowRightAlt />
          </button>
        ) : null}
      </div>
    </>
  );
};

const MapProtoUser = ({
  product,
  hideDelete,
  showSlot,
  setSelAddr,
  setChangeMem,
  setBookingPackName,
  setBookingPackPrice,
  setBookingPackId,
  setOpendrawer,
  setState2,
}) => {
  const userDetails = JSON.parse(localStorage.getItem("user"));
  const token = userDetails && userDetails?.token;
  const dispatch = useDispatch();

  const deleteFromCart = async (productId, memberId) => {
    const data = {
      token: token,
      body: {
        product: productId,
        member: memberId,
      },
      city: citySel == undefined ? "" : citySel,
    };
    dispatch(removeMemberFromCart(data));
    const fcd = await dispatch(getFamilyCartData(data));
    const fcdRes = unwrapResult(fcd);
    const pack = fcdRes?.find((x) => x?.product?.id == productId);
    if (pack && pack?.members && pack?.members?.length == 0) {
      const data = {
        token: token,
        delItemIds: productId.toString(),
        city: citySel == undefined ? "" : citySel,
      };
      dispatch(deleteMulitItemsFromCart(data));
      setTimeout(() => {
        dispatch(getFamilyCartData(data));
      }, 200);
    }
    setOpen(false);
  };

  const TestParamSlider = (props) => {
    if (props?.product?.product?.package?.id == idForParam) {
      return (
        <>
          <SwipeableDrawer
            className="pack_details_slide"
            // overlayClassName="some-custom-overlay-class"
            open={state.isPaneOpenBottom}
            anchor="bottom"
            sx={{
              background: "none",
              // opacity: "0.4",
              borderRadius: "15px 15px 0 0",
            }}
            onClose={() => {
              // triggered on "<" on left top click or on outside click
              setState({ isPaneOpenBottom: false });
            }}
          >
            <div style={{ height: "80vh" }}>
              <div className={styles.hidePanel}>
                <div className={styles.sliderPill}></div>
              </div>

              <div className={styles.packDetailsDiv}>
                <BiChevronLeft
                  onClick={() => setState({ isPaneOpenBottom: false })}
                />
                <span>PACKAGE DETAILS</span>
              </div>
              <div className={styles.slider_mobile_pack_cart}>
                <span>{props?.product?.product?.package?.name}</span>
                {/* <span>
                ₹{" "}
                {product.product &&
                product.product.package &&
                product.product.package.package_city_prices === null
                  ? product.product.package.offer_price
                  : product.product.package.package_city_prices.offer_price}
              </span> */}
              </div>

              <div className={styles.total_test_mob_div}>
                <span className={styles.total_no_test_mobile}>
                  Inclusions : {props?.product?.product?.package?.parameter}{" "}
                  Tests
                </span>
                {props?.product?.product?.package?.details ? props?.product?.product?.package?.details : props?.product?.product?.package?.description}
              </div>

              <div className={styles.testParamDiv}>
                <span className={styles.testParam_Up}>Test Parameters</span>
                <span className={styles.testParam_Down}>
                  Helps you know your test better
                </span>
              </div>

              <div className={styles.testParam_div}>
                {paramData?.map((item) => {
                  const [expend, setExpend] = useState(false);

                  return (
                    <>
                      <div className={styles.testParam_content_div}>
                        <div className={styles.testParam_content_head}>
                          <span>
                            {item?.name}{" "}
                            {item.package_details.length === 0
                              ? null
                              : item.package_details.length > 1
                              ? `(${item.package_details.length}  Tests)`
                              : `(${item.package_details.length} Test)`}
                          </span>
                          {expend ? (
                            <RiArrowUpSLine onClick={() => setExpend(false)} />
                          ) : (
                            <RiArrowDownSLine onClick={() => setExpend(true)} />
                          )}
                        </div>
                        <div className={styles.param_bullet_point}>
                          {expend ? (
                            <>
                              {item.package_details.map((list) => {
                                return (
                                  <>
                                    <span>• {list?.name} </span>{" "}
                                  </>
                                );
                              })}
                            </>
                          ) : (
                            <></>
                          )}
                        </div>
                      </div>{" "}
                    </>
                  );
                })}
              </div>
            </div>
          </SwipeableDrawer>
        </>
      );
    } else {
      return null;
    }
  };

  const [idForParam, setIdForParam] = useState();
  const [open, setOpen] = useState(false);
  const citySel = useSelector((state) => state.city.citySelect);
  const [state, setState] = useState({
    isPaneOpenBottom: false,
    isPannerOpenBillDetails: false,
  });

  const paramData = useSelector((state) => state.packageSlice.packageParams);


  return (
    <>
      {product?.members?.map((item) => {
        return (
          <>
            <div className={styles.package_in_cart_div} key={item.id}>
              <div className={styles.upper_pack_in_cart}>
                <span
                  onClick={() => {
                    setIdForParam(product.product.package.id);
                    dispatch(getPackParameters(product?.product?.package?.id));
                    setTimeout(() => {
                      setState({ isPaneOpenBottom: true });
                    }, 200);
                  }}
                  className={styles.widthDiv}
                >
                  {product?.product?.package?.name} <BsChevronDown />{" "}
                </span>
                <span>
                  ₹
                  {product.product &&
                  product.product.package &&
                  product.product.package.package_city_prices === null
                    ? product.product.package.offer_price
                    : product.product.package.package_city_prices.offer_price}
                </span>
              </div>

              <span className={styles.member_name_mob}>
                <span
                  onClick={() => {
                    if (!showSlot) {
                      setSelAddr(false);
                      setChangeMem(true);
                      setBookingPackName(product?.product?.package?.name);
                      setBookingPackPrice(
                        product?.product?.package?.package_city_prices
                          ? product?.package_city_prices?.offer_price
                          : product?.product?.package?.offer_price
                      );
                      setBookingPackId(product?.product?.package?.id);
                      setOpendrawer(true);
                      setTimeout(() => {
                        setState2({ isPaneOpen: true });
                      }, 200);
                    }
                  }}
                >
                  {" "}
                  {item.first_name?.length < 20
                    ? item.first_name
                    : item.first_name.slice(0, 19) + "..."}
                  , {item?.relation}{" "}
                </span>

                {hideDelete === true ? null : (
                  <RiDeleteBinLine
                    className="text_pink"
                    onClick={() =>
                      // deleteFromCart(product?.product?.id, item?.id)
                      setOpen(true)
                    }
                  />
                )}
              </span>
              <Modal
                closeOnEsc={true}
                classNames={{ modal: "cartModalMob" }}
                open={open}
                onClose={() => setOpen(false)}
                center
                showCloseIcon={false}
              >
                <div className={styles.cartModalMob}>
                  <h2 className={styles.cartDeletemMdal}>Delete a package?</h2>

                  <span className={styles.cnfMsg}>
                    Are you sure you want to delete this Package?
                  </span>

                  <div
                    className={styles.modalBtn}
                    style={{
                      display: "flex",
                      width: "100%",
                      justifyContent: "space-evenly",
                    }}
                  >
                    <button
                      className={styles.yesm}
                      onClick={() => {
                        deleteFromCart(product?.product?.id, item?.id);
                      }}
                    >
                      Yes
                    </button>
                    <button
                      className={styles.nom}
                      onClick={() => setOpen(false)}
                    >
                      No
                    </button>
                  </div>
                </div>
              </Modal>
            </div>
          </>
        );
      })}
      <TestParamSlider product={product} />
    </>
  );
};

export default CartMobile;
