import React, { useState, useEffect, useCallback } from "react";
import styles from "./cartDesktop.module.css";
import { useSelector, useDispatch } from "react-redux";
import { RiCoupon3Fill } from "react-icons/ri";
import { getGiftCardDetails } from "../../src/slice/BookingSlice";
import {
  deleteMulitItemsFromCart,
  getAppointmentSlot,
  getFamilyCartData,
  getRedCash,
  removeMemberFromCart,
  getCouponCode,
  paymentUpadte,
  getFamilyMemberDetails,
} from "../../src/slice/CartPageSlice";
import { getCityData } from "../../src/slice/HomePageSlice";
import { BsArrowLeftShort } from "react-icons/bs";
import {
  MdOutlinePayment,
  MdKeyboardArrowUp,
  MdArrowRightAlt,
} from "react-icons/md";
import { RiDeleteBinLine } from "react-icons/ri";
import Link from "next/link";
import {
  FaMinusSquare,
  FaCalendarAlt,
  FaLongArrowAltRight,
} from "react-icons/fa";
import moment from "moment";
import Image from "next/legacy/image";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import { useRouter } from "next/router";
import Loader from "../../components/Loader/Loader";
import SlidingPane from "react-sliding-pane";
import "react-sliding-pane/dist/react-sliding-pane.css";
import useRazorpay from "react-razorpay";
import Axios from "axios";
import { PrefixApi, razorKeyNumber } from "../../src/slice/PrefixApi";
// import Modal from "@mui/material/Modal";
// import { setCity } from "../../src/slice/HomePageSlice";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import BookingSlide from "../../components/BookingSlide";
import { Snackbar } from "@mui/material";
import { Alert } from "@mui/material";
import { Tooltip as ReactTooltip } from "react-tooltip";
import { getFilteredCities } from "../../shared/utils";
import * as cityStyles from "../../components/Header/DesktopHeaderComponents/City/City.module.css";
import { FiChevronLeft } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import { getCityList } from "../../src/slice/citySlice";
import { AiFillCloseCircle } from "react-icons/ai";
import { setCity } from "../../src/slice/citySlice";
import { unwrapResult } from "@reduxjs/toolkit";

const RightSideCartPage = ({
  familyCartData,
  showSlot,
  setShowSlot,
  citySelected,
  totalPrice,
  delvChrg,
  itemCount,
  discount,
  setDiscount,
  cpnDiscount,
  setCpnDiscount,
  setAppliedCoupnData,
  addonEligLst,
  notifPacks,
  setShowNotif3,
  prodToDelId,
  setProdToDelId,
  itemToDelId,
  setItemToDelId,
  setPackCardBs,
  setState2,
  redCash,
  zeroprice,
  setZeroprice,
  giftcardCoupon,
  setGiftcardCoupon,
  isRedcash,
  setIsRedcash,
  ItemidInCart,
  setItemidInCart,
  ItemInCart,
  setItemInCart,
  isGiftcard,
  setIsgiftcard,
  setCityDrawer,
  setOpendrawer,
  opendrawer,
}) => {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [cashback, setCashback] = useState(0);
  const [state, setState] = useState({
    isPaneOpen: false,
    isAddressOpen: false,
  });
  const [redcashApplied, SetRedcashApplied] = useState("");
  const [redBalance, setRedBalance] = useState("");
  const [viewDetailBill, setViewDetailBill] = useState(false);
  const [activeCpn, setActiveCpn] = useState("");
  const [coupCode, setCoupCode] = useState("");
  const [coupError, setCoupError] = useState("");
  const [selAddr, setSelAddr] = useState(false);
  const [bookingPackId, setBookingPackId] = useState("");
  const [bookingPackName, setBookingPackName] = useState("");
  const [bookingPackPrice, setBookingPackPrice] = useState("");
  const [changeMem, setChangeMem] = useState(false);
  const userAddresses = useSelector((state) => state.BookingSlice.addresses);
  const { citySelect } = useSelector((state) => state.city);
  const dispatch = useDispatch();

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));
    const data = {
      token: user?.token,
    };
    dispatch(getGiftCardDetails(data));
  }, []);
  const { giftCardDetails } = useSelector((state) => state.BookingSlice);

  const onOpenModal2 = () => setOpen2(true);
  const onCloseModal2 = () => {
    setOpen2(false);
    setState({ isPaneOpen: false });
  };

  const [stateM, setStateM] = useState(false);

  const router = useRouter();

  let bookingAdd =
    typeof window !== "undefined" &&
    JSON.parse(localStorage?.getItem("BookingAddress"));

  const applyCoupn = (val) => {
    setStateM(false);
    isAlreayAppliedPromise(val.id)
      .then((res) => {
        if (val.is_red_cash && res.already_applied) {
          alert(
            "Coupon Already Used:\nThis coupon is only valid once per user"
          );
        } else {
          if (val?.packages && val.packages?.length > 0) {
            let specialDis = 0;
            val.packages?.map((i) => {
              let item = ItemInCart?.find((x) => x.pack.id == i.id);

              if (item) {
                item?.pack?.package_city_prices?.offer_price
                  ? (specialDis +=
                      item?.pack?.package_city_prices?.offer_price * item?.mem)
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
          } else if (val.is_red_cash) {
            setCpnDiscount(0);
            if (val.discount_type == "percentage") {
              setCashback(
                Math.floor(((totalPrice + delvChrg) * val.discount) / 100)
              );
            } else {
              setCashback(val.discount);
            }
          } else {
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
          // onCloseModal();
          onOpenModal2();
          // setTimeout(() => {
          //   onCloseModal2();
          // }, 2000);
          if (activeCpn == val.name) {
          } else {
          }
        }
      })
      .catch((error) => {

      });
  };

  const isAlreayAppliedPromise = (coupon_id) => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    const config = {
      headers: {
        Authorization: `Token ${token}`,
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

  const handleRedcashChange = (e) => {
    if (!isRedcash) {
      if (redBalance > 0) {
        setIsRedcash(true);
        removeCoupn();
        handleRemoveGiftcard();
        // removeCoupn();
        setCpnDiscount(
          Math.min(Math.floor((totalPrice + delvChrg) * 0.25), redCash)
        );
        SetRedcashApplied(
          Math.min(Math.floor((totalPrice + delvChrg) * 0.25), redCash)
        );
        localStorage.setItem("is_redcash_applied", "true");
        onOpenModal2();
        // setTimeout(() => {
        //   onCloseModal2();
        // }, 1800);
      } else {
        alert("You don't have any available RedCash");
      }
    } else {
      setIsRedcash(false);
      setCpnDiscount(0);
      localStorage.setItem("is_redcash_applied", "false");
    }
  };

  const handleCoupCode = (e) => {
    setCoupCode(e.target.value);
    if (e.target.value == "") {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      const data = {
        token: token,
        coupCode: "",
      };
      dispatch(getCouponCode(data));
    }
  };

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      coupCode: coupCode,
    };
    dispatch(getCouponCode(data));
  }, [dispatch]);

  const couponData = useSelector((state) => state.CartPageSlice.couponCode);

  const handleApplyCoupon = () => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    const data = {
      token: token,
      coupCode: coupCode,
    };

    dispatch(getCouponCode(data));

    // if (couponData.results?.some((val) => val.name == coupCode)) {
    //   applyCoupn(couponData.results?.find((val) => val.name === coupCode));
    // } else {
    //   setCoupError("Invalid Coupon Code");
    // }
    if (couponData.results.length == 0) {
      setCoupError("Invalid Coupon Code");
    } else {
      setCoupError("");
    }
  };

  useEffect(() => {
    setItemidInCart(familyCartData.map((x) => x?.product?.package?.id));
    setItemInCart(
      familyCartData.map((x) => {
        return { pack: x?.product?.package, mem: x?.members?.length };
      })
    );

  }, [familyCartData]);

  const [giftcard, setGiftcard] = useState("");

  const MapProtoUser = ({ product, redCash }) => {
    const dispatch = useDispatch();

    const deleteFromCart = async (productId, memberId) => {
      // const user = JSON.parse(localStorage.getItem("user"));
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      // deleteFromCart;
      const data = {
        token: token,
        body: {
          product: productId,
          member: memberId,
        },
        city: citySelect == undefined ? "" : citySelect,
      };

      dispatch(removeMemberFromCart(data));
      const fcd = await dispatch(getFamilyCartData(data));
      const fcdRes = unwrapResult(fcd);
      const pack = fcdRes?.find((x) => x?.product?.id == productId);
      if (pack && pack?.members && pack?.members?.length == 0) {
        const data = {
          token: token,
          delItemIds: productId.toString(),
          city: citySelect == undefined ? "" : citySelect,
        };
        dispatch(deleteMulitItemsFromCart(data));
        setTimeout(() => {
          dispatch(getFamilyCartData(data));
        }, 200);
      }
      setOpen(false);
    };

    useEffect(() => {
      setRedBalance(redCash);
    }, [redCash]);

    return (
      <>
        {product?.members?.map((item, index) => {
          return (
            <>
              <div className={styles.package_in_cart_div} key={index.id}>
                <div className={styles.upper_pack_in_cart}>
                  <span>{product?.product?.package?.name}</span>
                  <span>
                    ₹
                    {addonEligLst.includes(item.id) &&
                    product?.product?.package?.is_addon
                      ? product?.product?.package?.package_city_prices
                          ?.addon_price
                        ? product?.product?.package?.package_city_prices
                            ?.addon_price
                        : product?.product?.package?.addon_price
                        ? product?.product?.package?.addon_price
                        : product?.product?.package?.package_city_prices
                            ?.offer_price
                        ? product?.product?.package?.package_city_prices
                            ?.offer_price
                        : product?.product?.package?.offer_price
                      : product?.product?.package?.package_city_prices
                          ?.offer_price
                      ? product?.product?.package?.package_city_prices
                          ?.offer_price
                      : product?.product?.package?.offer_price}
                  </span>
                </div>
                <span className={styles.rightSideSubGreyTxt}>
                  <span
                    style={{ textDecoration: "underline", cursor: "pointer" }}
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
                    {item.first_name}, {item?.relation}
                  </span>
                  {!showSlot ? (
                    <RiDeleteBinLine
                      onClick={
                        () => {
                          setProdToDelId(product?.product?.id);
                          setItemToDelId(item?.id);
                          setTimeout(() => {
                            setOpen(true);
                          }, 500);
                        }
                        // deleteFromCart(product?.product?.id, item?.id)
                      }
                    />
                  ) : null}
                </span>
              </div>
            </>
          );
        })}

        <Modal
          classNames={{ overlay: "customOverlay2", modal: "customModal2" }}
          open={open2}
          onClose={onCloseModal2}
          center
          closeOnEsc={true}
          // deleteFromCart
        >
          <div className={styles.customModal2}>
            <div className={styles.modal2}>
              <div className={styles.discountImgModal2}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/64a095ee-c49c-485d-8428-79385800136b.svg"
                  width={40}
                  height={40}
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
                <span className={styles.modal2appliedText}>&nbsp;applied</span>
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
                {cashback != 0 && cpnDiscount != 0 ? "₹" + cpnDiscount : null}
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
          </div>
        </Modal>

        <Modal
          closeOnEsc={true}
          classNames={{ modal: "cartModalMob" }}
          open={open}
          onClose={() => setOpen(false)}
          center
        >
          <div className={styles.cartModalMob}>
            <h2 className={styles.cartDeletemMdal}>Delete a package?</h2>
            <span className={styles.cnfMsg}>
              Are you sure you want to delete this Package?
            </span>
            <div className={styles.modalBtn}>
              <button className={styles.noCart} onClick={() => setOpen(false)}>
                No
              </button>
              <button
                id="yes"
                onClick={() => deleteFromCart(prodToDelId, itemToDelId)}
              >
                Yes
              </button>
            </div>
          </div>
        </Modal>
      </>
    );
  };

  const handleClickOpenSlider = () => {

    if (isRedcash == false) {
      setStateM(true);
    } else {
      alert("You can either use redcash or apply coupon");
    }
  };

  const removeCoupn = useCallback(() => {
    setCpnDiscount(0);
    setActiveCpn("");
  }, [setCpnDiscount]);

  useEffect(() => {
    removeCoupn();
    setIsRedcash(false);
  }, [totalPrice, removeCoupn]);

  const handleEdit = () => {
    window.alert("loading forever");
  };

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
    // const filterArray = data?.results && data?.results > 0 && data?.results.filter((val)=>{return val.amount > 0})

    if (!isGiftcard) {
      removeCoupn();
      const response = await checkGiftcardPromise();
      var results = [];

      //response && response?.results && response?.results.length > 0 ? results=response.results:results=data;
      data ? (results = data) : (results = response.results);

      if (results && results?.length > 0 && results[0]?.is_active) {
        setGiftcardCoupon(results[0]?.code);
        setIsgiftcard(true);
        setCpnDiscount(
          Math.min(Math.floor(totalPrice + delvChrg), results[0]?.amount)
        );
        if (results[0]?.amount >= totalPrice + delvChrg) {
          setZeroprice(true);
        } else {
          setZeroprice(false);
        }
        setGiftcard(true);
        // onOpenModal2();
      } else {
        // window.alert("Invalid Code !");
        setGiftcardCoupon("");
      }
    }
  };

  const handleRemoveGiftcard = () => {
    setIsgiftcard(false);
    setCpnDiscount(0);
    setGiftcardCoupon("");
    setGiftcard("");
    setZeroprice(false);

  };

  // useEffect(()=>{
  //  if(giftCardDetails?.results && giftCardDetails?.results.length > 0){

  //   handleApplyGiftcard(giftCardDetails?.results.filter((values) => {
  //     return values.amount > 0 && values.amount !=0;
  //   }))

  //  }
  // },[giftCardDetails])

  const greenWallet =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/37064d63-c9e4-465a-b824-de51689e7eda.svg";

  return (
    <>
      <div className={styles.right_cart_details_member}>
        <h1>Cart</h1>
        <p>{itemCount} Item(s) in your cart</p>

        <div>
          <div className={styles.package_in_cart_div}>
            <div className={styles.upper_add_in_cart}>
              <span>Address</span>
              {!showSlot ? (
                <span
                  id="changeAdd"
                  style={{ color: "#FF763E", cursor: "pointer" }}
                  onClick={() => {
                    if (citySelected == "") {
                      setCityDrawer(true);
                    } else {
                      setSelAddr(true);
                      setOpendrawer(true);
                      setChangeMem(false);
                    }
                  }}
                >
                  Change Address
                </span>
              ) : null}
              {/* {!showSlot ? (
                <span
                  onClick={() => {
                    citySelected == "" ? setOpenCartt(true) : handleEdit();
                  }}
                  style={{ color: "#FF763E", cursor: "pointer" }}
                >
                  Edit
                </span>
              ) : null} */}
            </div>
            <div className={styles.lower_add_in_cart}>
              <span className={styles.rightSideSubGreyTxt} id="addCart">
                {bookingAdd?.house_number}, {bookingAdd?.address_line2} <br />
                {bookingAdd?.areapincode?.city?.display_name}
              </span>
              {/* {!showSlot ? (
                <span
                  id="changeAdd"
                  style={{ color: "#31CCB0", cursor: "pointer" }}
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
              ) : null} */}
            </div>
          </div>

          {familyCartData?.length > 0 &&
            familyCartData.map((productDetails, index) => {
              return (
                <div key={index}>
                  <MapProtoUser product={productDetails} redCash={redCash} />
                </div>
              );
            })}

          <button
            onClick={() => {
              router.push(`${citySelect.toLowerCase()}/package/`);
            }}
          >
            ADD MORE TEST
          </button>
        </div>

        {couponData.results?.some((val) => val.name == activeCpn) ? (
          <div className={`${styles.applyCoupon} ${styles.applyCouponNewBook}`}>
            <div className={styles.downDis}>
              <div
                className={`${styles.couponNameText} ${styles.couponNameTextNewBooking}`}
              >
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ff469009-00a5-4d8e-a087-9fd5d0e2967b.svg"
                  alt="coupon icon"
                  width={30}
                  height={30}
                />
                &emsp; <span>Applied {activeCpn}</span>
              </div>
              <div className={styles.offerAppliedTextNewBooking}>
                you saved ₹{cpnDiscount > 0 ? cpnDiscount : cashback} on this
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
            <div onClick={handleClickOpenSlider} className={styles.couponFlex}>
              <div className={styles.left_coupon}>
                <Image
                  src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/ff469009-00a5-4d8e-a087-9fd5d0e2967b.svg"
                  alt="coupon icon"
                  width={30}
                  height={30}
                />
                <span>Select Coupon Code</span>
              </div>
              <span style={{ color: "#31ccb0" }}>Apply</span>
            </div>
          </div>
        )}

        <SwipeableDrawer
          anchor="right"
          open={stateM}
          onOpen={() => setStateM(true)}
          onClose={() => setStateM(false)}
        >
          <div className={styles.sliderBox}>
            <div
              className={`${styles.bookSliderSelAddr} ${styles.bookFromSelAddr}`}
            >
              <div className={styles.bookSliderSelAddrArrow}>
                <BsArrowLeftShort onClick={() => setStateM(false)} />
              </div>
              <div className={styles.bookSliderSelAddrTxt}>Apply Coupon</div>
            </div>
            <div className={styles.applyCouponInnerBlock}>
              <div className={styles.modalInput}>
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
                <div className={styles.couponCodeError}>{coupError}</div>
              ) : null}
            </div>
            <div
              className={`${styles.applyCouponInnerBlock} ${styles.modalSelectCoupon}`}
            >
              Select coupons from the list
            </div>

            {couponData?.results && couponData?.results?.length > 0 ? (
              couponData?.results &&
              couponData?.results?.map((val, index) => {
                if (
                  val.is_active &&
                  val.org_type !== "imaging" &&
                  val.minimum_price < totalPrice
                ) {
                  if (val?.packages && val.packages?.length > 0) {
                    if (
                      val.packages?.some((x) => ItemidInCart.includes(x.id))
                    ) {
                      return (
                        <div key={index}>
                          <div
                            className={styles.bookFormCouponBox}
                            data-tip={
                              val.tnc != null && val.tnc != ""
                                ? "Terms and Conditions:<br>" +
                                  val.tnc.split("\r\n").join("<br>")
                                : null
                            }
                          >
                            <div className={styles.modalCouponsList}>
                              <a
                                data-for="main"
                                data-tip="Hello<br />multiline<br />tooltip"
                                data-iscapture="true"
                              >
                                <RiCoupon3Fill className="font_2ren text_secondary" />
                              </a>
                              &emsp;
                              <div className={styles.modalCouponName}>
                                {val.name}{" "}
                                <div
                                  onClick={(e) => applyCoupn(val)}
                                  className={styles.modalApplyButton}
                                >
                                  Apply
                                </div>
                              </div>
                            </div>
                            <div className={styles.modalCouponDiscount}>
                              GET{" "}
                              {val.discount_type == "percentage" ? (
                                <span>{val.discount}%</span>
                              ) : (
                                <span>₹{val.discount}</span>
                              )}{" "}
                              {val.is_red_cash ? "Cashback" : "Off"}
                            </div>
                            {/* <ReactTooltip place="bottom" html={true} /> */}
                          </div>
                        </div>
                      );
                    } else {
                      return null;
                    }
                  } else {
                    return (
                      <div key={index}>
                        <div
                          className={styles.bookFormCouponBox}
                          data-tip={
                            val.tnc != null && val.tnc != ""
                              ? "Terms and Conditions:<br>" +
                                val.tnc.split("\r\n").join("<br>")
                              : null
                          }
                        >
                          <div className={`${styles.modalCouponsList} `}>
                            <RiCoupon3Fill className="font_2ren text_secondary" />
                            &emsp;
                            <div className={styles.modalCouponName}>
                              {val.name}{" "}
                              <div
                                onClick={(e) => applyCoupn(val)}
                                className={styles.modalApplyButton}
                              >
                                Apply
                              </div>
                            </div>
                          </div>
                          <div className={styles.modalCouponDiscount}>
                            GET{" "}
                            {val.discount_type == "percentage" ? (
                              <span>{val.discount}%</span>
                            ) : (
                              <span>₹{val.discount}</span>
                            )}{" "}
                            {val.is_red_cash ? "Cashback" : "Off"}
                          </div>
                          <ReactTooltip place="bottom" html={true} />
                        </div>
                      </div>
                    );
                  }
                }
              })
            ) : (
              <h2>No Coupon Available</h2>
            )}
          </div>
        </SwipeableDrawer>

        {isRedcash ? (
          <div className={styles.redcash_div}>
            <div className={styles.left_redcash}>
              <Image
                className={styles.redcashImgNewBooking}
                src={greenWallet}
                alt=""
                width={30}
                height={30}
              />
              <div id="span_red">
                <span style={{ fontSize: "16px" }}>
                  Redcash Applied ₹{redcashApplied}
                </span>{" "}
                <br />
                <span style={{ fontSize: "14px", color: "#FF9100" }}>
                  Available Redcash Balance ₹{redBalance > 0 ? redBalance : "0"}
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
                src={greenWallet}
                alt=""
                width={30}
                height={30}
              />
              <div className={styles.span_red}>
                <span style={{ fontSize: "16px" }}>Pay Via Redcash</span>
                <span style={{ fontSize: "14px", color: "#FF9100" }}>
                  Available Redcash Balance ₹{redCash > 0 ? redCash : "0"}
                </span>
              </div>
            </div>

            {}
            <input
              checked={isRedcash}
              onChange={handleRedcashChange}
              value={isRedcash}
              type="checkbox"
              style={{ width: "15px", height: "15px" }}
            />
          </div>
        )}
        <div
          className={
            !isRedcash
              ? `${styles.redcash_div}`
              : `${styles.redcash_div} ${styles.disableDivNewBooking}`
          }
        >
          <div className={styles.left_redcash}>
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

            <div style={{ width: "100%" }} id="span_red">
              <span style={{ fontSize: "16px" }}>&nbsp; Pay Via Gift Card</span>{" "}
              <br />
              <div className={styles.applyGiftcard}>
                <input
                  className={styles.giftcardCode}
                  type="text"
                  placeholder="Enter Gift card code"
                  onChange={(e) => {
                    !isGiftcard ? setGiftcardCoupon(e.target.value) : null;
                  }}
                  style={isGiftcard ? { caretColor: "transparent" } : null}
                  value={giftcardCoupon}
                />
                {isGiftcard ? (
                  <span onClick={handleRemoveGiftcard}>Remove</span>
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

        <div
          className={
            viewDetailBill
              ? `${styles.receipt_cart_div}`
              : `${styles.receipt_desktop}`
          }
        >
          {/* <div className={styles.upper_receipt}>
            <span>Sample collection charges</span>
            {delvChrg == 0 ? (
              <span>
                <span style={{ textDecoration: "line-through" }}>₹{delvChrg}</span>{" "}
                FREE
              </span>
            ) : (
              <span>₹{delvChrg}</span>
            )}
          </div> */}
          <div className={styles.mrp_total}>
            <span>Offer Price</span> <span>₹{totalPrice}</span>
          </div>
          <div className={styles.mrp_total}>
            <span>Sample collection charges</span>
            {delvChrg == 0 ? (
              <span>
                {/* <span style={{ textDecoration: "line-through" }}>₹{delvChrg}</span>{" "} */}
                FREE
              </span>
            ) : (
              <span>₹{delvChrg}</span>
            )}
          </div>
          {/* <div className={styles.mrp_total}>
            <span>Discount</span> <span>-₹{discount}</span>
          </div> */}
          {cpnDiscount > 0 ? (
            <div className={styles.mrp_total}>
              <span style={{ color: "#31CCB0", fontWeight: "600" }}>
                {isRedcash ? "Redcash" : isGiftcard ? "Gift card" : "Coupon"}{" "}
                Applied
              </span>
              <span>-₹{cpnDiscount}</span>
            </div>
          ) : null}
        </div>

        <div
          className={
            viewDetailBill
              ? `${styles.bill_detail_mob}`
              : `${styles.bill_detail_mob_hide}`
          }
        ></div>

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
              *inclusive of all the taxes, fees and subject to availability
            </span>
          </div>
          <div className={styles.to_pay_group_dov_mov}>
            <span id="totalMobile">
              ₹{" "}
              {totalPrice + delvChrg - cpnDiscount < 0
                ? 0
                : totalPrice + delvChrg - cpnDiscount}
            </span>
            <span
              id="billDetailMob"
              onClick={() => setViewDetailBill(!viewDetailBill)}
            >
              {" "}
              VIEW DETAILED BILL <MdKeyboardArrowUp />{" "}
            </span>
          </div>

          {!showSlot ? (
            <button
              onClick={() => {
                setShowSlot(true);
              }}
              className={styles.checkout_btn}
            >
              CHECKOUT <MdArrowRightAlt />
            </button>
          ) : null}
        </div>
      </div>

      {/* add caurosel */}
      <SlidingPane
        className="couponSlider"
        overlayClassName=" couponSliderOverlay"
        isOpen={state.isPaneOpen}
        hideHeader
        onRequestClose={() => {
          // triggered on "<" on left top click or on outside click
          setState({ isPaneOpen: false });
        }}
        width="450px"
      >
        <div className={styles.sliderBox}>
          <div
            className={`${styles.bookSliderSelAddr} ${styles.bookFromSelAddr}`}
          >
            <div className={styles.bookSliderSelAddrArrow}>
              <BsArrowLeftShort
                onClick={() => {
                  setState({ isPaneOpen: false });
                }}
              />
            </div>
          </div>
        </div>
      </SlidingPane>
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

const CartDesktop = (props) => {
  const { familyCartData, cartLoading } = useSelector(
    (state) => state.CartPageSlice
  );

  const dispatch = useDispatch();
  const [showSlot, setShowSlot] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showNotif2, setShowNotif2] = useState(false);
  const [showNotif3, setShowNotif3] = useState(false);
  const [notifPricePacks, setNotifPricePacks] = useState([]);
  const [notifPacks, setNotifPacks] = useState([]);
  const [cartPacks, setCartPacks] = useState("");
  const [toDelItems, setToDelItems] = useState([]);
  const [timeSlot, setTimeSlot] = useState("");
  const [calenderDates, setCalenderDates] = useState([]);
  const [selDate, setSelDate] = useState({
    formattedDate: moment(new Date()).format("DD MMM"),
    date: moment(new Date()).format("YYYY-MM-DD"),
  });
  const [totalPrice, setTotalPrice] = useState("");
  const [delvChrg, setDelvChrg] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [cpnDiscount, setCpnDiscount] = useState(0);
  const [memList, setMemList] = useState([]);
  const [appliedCoupnData, setAppliedCoupnData] = useState("");
  const [addonEligLst, setAddonEligLst] = useState("");
  const [prodToDelId, setProdToDelId] = useState("");
  const [itemToDelId, setItemToDelId] = useState("");
  const [pacCardBs, setPackCardBs] = useState("");
  const [state2, setState2] = useState({
    isPaneOpen: false,
  });
  const citySel = useSelector((state) => state.city.citySelect);
  const [navCityLst, setNavCityLst] = useState("");
  const [giftcardCoupon, setGiftcardCoupon] = useState("");
  const [isRedcash, setIsRedcash] = useState(false);
  const [ItemidInCart, setItemidInCart] = useState([]);
  const [ItemInCart, setItemInCart] = useState([]);
  const [isGiftcard, setIsgiftcard] = useState(false);
  const [opendrawer, setOpendrawer] = useState(false);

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
    // array1.every((value, index) => {
    //   if (
    //     value.id === array2[index].id &&
    //     value.price === array2[index].price &&
    //     value.quantity === array2[index].quantity
    //   )
    //     return true;
    //   return false;
    // });

    return !!res;
  };

  const criteoCartTracking = () => {
    let newCartItemsData = getCartItemsData();
    if (
      window &&
      !/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(
        navigator.userAgent
      ) &&
      familyCartData?.length &&
      (!window.cartItemsData ||
        !compArray(window.cartItemsData, newCartItemsData))
    ) {
      // --------------------CRITEO SCRIPT---------------------
      console.log(
        "Desktop Cart window.criteo_q",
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
        "Desktop Payment criteo_q",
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

  // const cities = useSelector((state) => state.BookingSlice.cities);
  let citiesObj = useSelector((state) => state.city.navCities);
  let cities = citiesObj?.cities ?? [];
  // for the drawer
  const [displayCitySelect, setDisplayCitySelect] = useState("Search city");
  const [searchCity, setSearchCity] = useState("");
  const [cityDrawer, setCityDrawer] = useState(false);
  const openCityDrawer = () => setCityDrawer(true);
  const closeCityDrawer = () => setCityDrawer(false);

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
  };



  // ENDS HERE

  useEffect(() => {

    setNavCityLst(
      cities?.cities?.map((val) => {
        return { name: val.replace("_", " "), value: val };
      })
    );
  }, [cities]);

  const [cityToSet, setCityToSet] = useState("");
  const [openToast, setOpenToast] = useState(false);
  useEffect(() => {
    if (cityToSet != "") {
      localStorage.setItem("city", cityToSet);
      dispatch(setCity(cityToSet));
      setCityDrawer(false);
    }
  }, [cityToSet]);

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
  // const [appointmentSlots, setAppointmentSlots] = useState([]);
  const [dateIndex, setDateIndex] = useState(0);

  const setCalender = () => {
    let tempCaldrDates = [];
    for (let index = 0; index < 5; index++) {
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

  const { appointmentSlots } = useSelector((state) => state.CartPageSlice);
  useEffect(() => setCalender(), [props?.refresh]);

  useEffect(() => {
    const user = JSON.parse(localStorage?.getItem("user"));

    if (selDate) {
      let bookingArea = JSON.parse(localStorage?.getItem("BookingAddress"));
      const data = {
        body: {
          date: selDate.date,
          zoneId: bookingArea?.areapincode?.zone,
        },
        token: user?.token,
      };
      dispatch(getAppointmentSlot(data));
    }
  }, [selDate, dispatch]);

  // useEffect(() => {
  //   if (dateIndex == 0) {
  //     setSelDate(calenderDates[0]);
  //   }
  // }, [selDate, timeSlot]);

  // useEffect(() => {
  //   setAppointmentSlots(props?.appointmentSlots);
  // }, [props?.appointmentSlots]);

  const citySelected = useSelector((state) => state.city.citySelect);

  const redCash = useSelector(
    (state) =>
      state.CartPageSlice?.redCash && state.CartPageSlice?.redCash[0]?.coins
  );

  const router = useRouter();

  useEffect(() => {
    const userDetails = JSON.parse(localStorage?.getItem("user"));
    const token = userDetails && userDetails?.token;

    const data = {
      token: token || props?.user?.token,
      city: citySel == undefined ? "" : citySel,
    };
    if (data?.token) {
      dispatch(getFamilyCartData(data));
      dispatch(getRedCash(data));
    }
  }, []);

  useEffect(() => {
    if (dateIndex == 0) {
      setSelDate(calenderDates[0]);
    }
  }, [selDate, timeSlot, calenderDates, dateIndex, props?.refresh]);

  const handleDelMulPackages = () => {
    if (toDelItems?.length > 0) {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;

      const data = {
        token: token,
        delItemIds: toDelItems.toString(),
        city: citySel == undefined ? "" : citySel,
      };
      dispatch(deleteMulitItemsFromCart(data));
      setOpenToast(true);
      setTimeout(() => {
        dispatch(getFamilyCartData(data));
        // props.familyCartListAction(user.token, citySelected);
        setToDelItems([]);
      }, 200);
    }
  };

  const deleteBlurred = (item) => {

    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    const data = {
      token: token,
      delItemIds: item?.product?.id.toString(),
      city: citySel == undefined ? "" : citySel,
    };
    dispatch(deleteMulitItemsFromCart(data));
    setTimeout(() => {
      dispatch(getFamilyCartData(data));
    }, 200);
  };

  // const filterTimeSlot = () => {
  //   if (selDate && selDate.formattedDate && parseInt((selDate?.formattedDate?.split(" "))[0]) == new Date().getDate()) {
  //     const timeSlotAvail = appoinSlot?.filter((item) => {
  //       return (
  //         parseInt((item?.zone_data?.time_slot?.start_time?.split(":"))[0]) > timeNow + 1 &&
  //         item?.available_slots > 0
  //       );
  //     });
  //     return timeSlotAvail;
  //   } else {
  //     return appoinSlot
  //     ;
  //   }
  // };

  // filterTimeSlot()

  const BookingApiPromise = () => {
    setPaylaterLoading(true);
    let nameForBooking = memList.find(
      (x) =>
        x?.relation?.toLowerCase() == "me" ||
        x?.relation?.toLowerCase() == "self"
    );
    const user = JSON.parse(localStorage.getItem("user"));
    const bookingArea = JSON?.parse(localStorage.getItem("BookingAddress"));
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
      landmark: null,
      customer_areapincode: bookingArea?.areapincode?.id,
      customer_age: nameForBooking
        ? getAge(nameForBooking.dob)
        : getAge(memList[0].dob),
      add_family_members: nameForBooking
        ? memList.filter((x) => nameForBooking.id != x.id)
        : memList.slice(1),
      coupon_applied: appliedCoupnData.id ?? null,
      is_redcash_applied: isRedcash?.toString(),
      packages: nameForBooking ? nameForBooking.packages : memList[0].packages,
      customer_address: bookingArea?.house_number,
      address_line2: bookingArea?.address_line2,
      customer_landmark: bookingArea?.street_name,
      customer_gender: nameForBooking
        ? nameForBooking.customer_gender
        : memList[0].customer_gender,
      designation: nameForBooking
        ? nameForBooking.designation
        : memList[0].designation,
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
          setPaylaterLoading(false);
          setRazorpayLoading(false);
          // localStorage.removeItem("BookingAddress");
          criteoPaymentTracking(response.data.pk);
          resolve(response.data);
        })
        .catch((error) => {
          window.alert(error.response.data.errors.toString());
          setPaylaterLoading(false);
          setRazorpayLoading(false);
        });
    });
  };
  const Razorpay = useRazorpay();

  const [razorPayLoading, setRazorpayLoading] = useState(false);
  const [paylaterLoading, setPaylaterLoading] = useState(false);

  const history = useRouter();

  const handleRazorpay = async () => {
    setRazorpayLoading(true);
    let response = await BookingApiPromise();
    setRazorpayLoading(false);
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    var options = {
      // key: razorKey,
      key: razorKeyNumber,
      // key: "rzp_test_kBEHIT9OH5OYyo",
      amount: parseInt(response?.amount?.receivable_amount) * 100,
      // amount: parseInt(response?.discounted_price?.final_total_price) * 100,
      currency: "INR",
      name: "Redcliffe Labs",
      description: `Credit Towards ${response?.customer_name}`,

      handler: function (res) {
        const data = {
          token: token,
          body: {
            paymentid: res?.razorpay_payment_id,
            bookingid: response?.pk,
          },
          city: citySel ?? "",
        };

        dispatch(paymentUpadte(data));
        // props.familyCartListAction(datekey?.token, citySelected);
        dispatch(getFamilyCartData(data));
        setTimeout(() => {
          history.push({
            pathname: `/confirmend`,
            // state: response,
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
    var rzp1 = new Razorpay(options);
    rzp1.on("payment.failed", function (response) {
      // alert(response.error.code);
      // alert(response.error.description);
      // alert(response.error.source);
      // alert(response.error.step);
      // alert(response.error.reason);
      // alert(response.error.metadata.order_id);
      // alert(response.error.metadata.payment_id);
      const data = { token: token, city: citySel == undefined ? "" : citySel };
      dispatch(getFamilyCartData(data));
      // props.familyCartListAction(datekey?.token, citySelected);
      setTimeout(() => {
        history.push({
          pathname: `/confirmend`,
          // state: response,
        });
      }, 200);
    });

    rzp1.open();

    localStorage.setItem("bookingid", response?.pk);
  };

  const handlePayLater = async () => {
    let response = await BookingApiPromise();
    try {
      localStorage.setItem("bookingid", response?.pk);
      history.push("/confirmend");
    } catch (error) {
      history.push("/");
    }
  };

  const getAge = (dt) => {
    const dtNow = new Date();
    const dob = new Date(dt);
    return Math.floor((dtNow - dob) / 31536000000);
  };

  const getAddonEligibleLst = () => {
    let memToProd = [];
    let addonEligibleLst = [];
    let cnt = 0;
    familyCartData?.length > 0 &&
      familyCartData?.forEach((element) => {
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
              designation:
                mem.customer_gender.toLowerCase() == "male"
                  ? "Mr"
                  : mem.customer_gender.toLowerCase() == "female"
                  ? "Mrs"
                  : null,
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
      resolve(addonEligibleLst, memToProd);
    });
  };

  const handleToDelItems = (item) => {
    if (toDelItems?.includes(item?.product?.id)) {
      setToDelItems(toDelItems.filter((x) => x != item?.product?.id));
    } else {
      setToDelItems([...toDelItems, item?.product?.id]);
    }
  };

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

  useEffect(() => {
    if (timeSlot != null) {
      getPrices();
    }
  }, [timeSlot, familyCartData]);

  //timeslot start
  const [timeSlots, setTimeSlots] = useState([]);

  const [timeNow, setTimeNow] = useState(new Date().getHours());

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
          var dateNow = moment(new Date()).format("DD/MM/YYYY HH:mm:ss");
          var dateThen = moment(new Date()).format(
            `DD/MM/YYYY ${timeSlots?.start_time}`
          );
          var timeDiff = moment(dateThen, "DD/MM/YYYY HH:mm:ss").diff(
            moment(dateNow, "DD/MM/YYYY HH:mm:ss")
          );
          return timeDiff > 5400000 && timeSlots?.available_slots > 0;
        });

      setTimeSlots(availableTimeSlots);
    } else {
      setTimeSlots(
        slots && slots[0].zone_data && slots[0].zone_data.time_slots
      );
    }
  }, [appointmentSlots, selDate, timeNow]);
  //timeslot end
  const [zeroprice, setZeroprice] = useState(false);
  let currentTime = moment(new Date().getTime()).format("HH");



  return (
    <>
      <div className="container">
        {cartLoading === false ? (
          <>
            {familyCartData && familyCartData.length > 0 ? (
              <>
                <div className={styles.cartPageContainer}>
                  <div className={styles.left_package_details_cart}>
                    <div className={styles.bread_crum_div}>
                      {showSlot ? (
                        <BsArrowLeftShort
                          onClick={() => {
                            setShowSlot(false);
                          }}
                        />
                      ) : null}
                      <span>
                        <Link href={"/"} style={{ color: "black" }}>
                          Home
                        </Link>
                        /{" "}
                        <Link
                          href={`/${citySelected?.toLowerCase()}/package/`}
                          style={{ color: "black" }}
                        >
                          Health Packages
                        </Link>
                        / Cart
                      </span>
                    </div>

                    {!showSlot ? (
                      <>
                        <div className={styles.minHightNewBokingFlow}>
                          {showNotif || showNotif2 || showNotif3 ? (
                            <div className={styles.notify_div}>
                              {showNotif || showNotif2 ? (
                                <div className={styles.upadateIncartTxt}>
                                  Updates in your cart:
                                </div>
                              ) : null}
                              <div className={styles.notify_block}>
                                {showNotif && setNotifPricePacks?.length > 0
                                  ? notifPricePacks?.map((i, index) => {
                                      return (
                                        <p key={index}>
                                          The price for {i[0]} has been updated
                                          from ₹{parseInt(i[1])} to ₹{" "}
                                          {i[2]}
                                        </p>
                                      );
                                    })
                                  : null}
                                {showNotif2
                                  ? notifPacks &&
                                    notifPacks?.length > 0 &&
                                    notifPacks?.map((name, index) => {
                                      return (
                                        <p key={index}>
                                          The {name} is not available in your
                                          location, please try searching for a
                                          different location
                                        </p>
                                      );
                                    })
                                  : null}
                                {showNotif3 ? (
                                  <p>
                                    Please Select{" "}
                                    {citySelected == ""
                                      ? "City"
                                      : "Address for " + citySelected}{" "}
                                    to Continue
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          ) : null}
                        </div>

                        <div className={styles.item_selected_div}>
                          {toDelItems.length > 0 ? (
                            <span>
                              <FaMinusSquare /> {toDelItems.length}/
                              {familyCartData?.length} Items Selected
                            </span>
                          ) : (
                            <span></span>
                          )}
                          <span
                            onClick={handleDelMulPackages}
                            style={
                              toDelItems.length > 0
                                ? { color: "#E5184E", cursor: "pointer" }
                                : { display: "none" }
                            }
                          >
                            Remove
                          </span>
                        </div>

                        {familyCartData?.length > 0 &&
                          familyCartData.map((item, index) => {
                            return (
                              <>
                                <div key={index}>
                                  <div
                                    className={
                                      notifPacks &&
                                      notifPacks?.length > 0 &&
                                      notifPacks?.includes(
                                        item?.product?.package?.name
                                      )
                                        ? `${styles.available_offer_div} ${styles.available_offer_blur}`
                                        : styles.available_offer_div
                                    }
                                    key={index}
                                  >
                                    <div
                                      className={styles.upper_head_pack_details}
                                    >
                                      <span>
                                        {item?.product?.package?.name}
                                      </span>

                                      <div className={styles.quantity_pack}>
                                        {notifPacks &&
                                        notifPacks?.length > 0 &&
                                        notifPacks?.includes(
                                          item?.product?.package?.name
                                        ) ? null : (
                                          <input
                                            onChange={() => {
                                              handleToDelItems(item);
                                            }}
                                            checked={toDelItems.includes(
                                              item.product.id
                                            )}
                                            value={toDelItems.includes(item)}
                                            type="checkbox"
                                            style={{
                                              width: "15px",
                                              height: "15px",
                                            }}
                                          />
                                        )}
                                      </div>
                                    </div>

                                    <div
                                      className={styles.lower_head_pack_details}
                                    >
                                      <div className={styles.inclusion_test}>
                                        <span>
                                          Inclusions :{" "}
                                          {item?.product?.package?.parameter}{" "}
                                          Tests
                                        </span>
                                        <p>
                                          {item?.product?.package?.details ? item?.product?.package?.details : item?.product?.package?.description}
                                        </p>
                                      </div>
                                    </div>
                                    <div
                                      className={styles.packagePriceNotifDiv}
                                    >
                                      {notifPricePacks?.find(
                                        (x) =>
                                          x[0] == item?.product?.package?.name
                                      )
                                        ? "The price of this test has been updated from ₹" +
                                          notifPricePacks?.find(
                                            (x) =>
                                              x[0] ==
                                              item?.product?.package?.name
                                          )[1] +
                                          " to ₹" +
                                          notifPricePacks?.find(
                                            (x) =>
                                              x[0] ==
                                              item?.product?.package?.name
                                          )[2]
                                        : null}
                                    </div>
                                    <div
                                      className={styles.packagePriceNotifDiv}
                                    >
                                      {notifPacks &&
                                      notifPacks?.length > 0 &&
                                      notifPacks?.includes(
                                        item?.product?.package?.name
                                      )
                                        ? "This test is not available in your location"
                                        : null}
                                    </div>
                                  </div>
                                  {notifPacks &&
                                  notifPacks?.length > 0 &&
                                  notifPacks?.includes(
                                    item?.product?.package?.name
                                  ) ? (
                                    <div
                                      onClick={() => {
                                        deleteBlurred(item);
                                      }}
                                      className={styles.removeBlurred}
                                    >
                                      Remove Item <FaMinusSquare />{" "}
                                    </div>
                                  ) : null}
                                </div>
                              </>
                            );
                          })}
                      </>
                    ) : (
                      <>
                        <div
                          className={`${styles.leftSIde}  ${styles.leftSIdePlanSlotNewBook}`}
                        >
                          <div className={styles.forpadding}>
                            <div className={styles.timeLineAndTimeSlot}>
                              <div className={styles.calenIconTimeLine}>
                                {timeSlot == "" ? (
                                  <div className={styles.calenderBlueBg}>
                                    <FaCalendarAlt />
                                  </div>
                                ) : (
                                  <div className={styles.calenderGreenBg}>
                                    <FaCalendarAlt />
                                  </div>
                                )}
                                <div
                                  className={styles.verticalLineTimeLine}
                                ></div>
                                {timeSlot == "" ? (
                                  <div className={styles.calenderGrayBg}>
                                    <MdOutlinePayment />
                                  </div>
                                ) : (
                                  <div className={styles.calenderBlueBg}>
                                    <MdOutlinePayment />
                                  </div>
                                )}
                              </div>
                              <div
                                className={`${styles.slotboxDiv} ${styles.slotboxDivNewBookingAppDate}`}
                              >
                                {timeSlot == "" ? (
                                  <>
                                    <div className={styles.slotBoxsubDiv}>
                                      <div className={styles.slotBox1}>
                                        <p>Select Appointment Date</p>
                                      </div>
                                      <div className={styles.slotBox2}>
                                        {calenderDates
                                          .slice(0, 4)
                                          .map((obj, index) => (
                                            <span
                                              className={
                                                obj == selDate
                                                  ? styles.slotDates
                                                  : styles.slotDates2
                                              }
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

                                      <div className={styles.slotBox1}>
                                        <p>Select Appointment Time</p>
                                      </div>

                                      <form
                                        className={`${styles.slotBox} ${styles.slotBoxNewBooking}`}
                                      >
                                        {timeSlots && timeSlots.length > 0 ? (
                                          timeSlots.map((slot, index) => {
                                            return slot.available_slots > 0 ? (
                                              <div
                                                key={index}
                                                className={styles.slotBox3}
                                                onClick={() => {
                                                  setTimeSlot(slot);
                                                }}
                                              >
                                                <p>
                                                  {slot.start_time1hr} -{" "}
                                                  {slot.end_time1hr}
                                                  {/* Available slots:{" "} */}
                                                  {/* {slot.available_slots} */}
                                                </p>
                                                <input
                                                  name="slot"
                                                  type="radio"
                                                  style={{
                                                    width: "2rem",
                                                    height: "2rem",
                                                  }}
                                                  checked={timeSlot == slot}
                                                />
                                              </div>
                                            ) : null;
                                          })
                                        ) : (
                                          <h2>No Slot Available</h2>
                                        )}
                                      </form>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className={styles.slotboxDiv}>
                                      <div className={styles.slotBoxsubDiv}>
                                        <div
                                          className={
                                            styles.slotBoxPaymentMethod
                                          }
                                        >
                                          <p>Select Slot</p>
                                          <p
                                            onClick={() => {
                                              setTimeSlot("");
                                            }}
                                            className={
                                              styles.newBookingSlotEdit
                                            }
                                          >
                                            Edit
                                          </p>
                                        </div>
                                        <div
                                          className={styles.slotBoxChangeTime}
                                        >
                                          <p>
                                            Change Your Booking Date or Time
                                          </p>
                                        </div>
                                        <div className={styles.slotBoxxTime}>
                                          <p>
                                            {selDate.formattedDate},{" "}
                                            {timeSlot.start_time1hr} -{" "}
                                            {timeSlot.end_time1hr}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>

                            {timeSlot != "" ? (
                              <>
                                <div className={styles.slotboxDiv}>
                                  {!zeroprice ? (
                                    <div className={styles.slotBoxsubDiv}>
                                      <div
                                        className={styles.slotBoxPaymentMethod}
                                      >
                                        {zeroprice}
                                        <p>Payment Method</p>
                                      </div>
                                      <div
                                        className={`${styles.slotBox2} ${styles.razorPayImgNewBooking}`}
                                      >
                                        <Image
                                          width={150}
                                          height={50}
                                          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/beea15d6-46c0-4a69-96bd-139c3341ac29.svg"
                                          alt=""
                                        />
                                      </div>
                                      <div className={styles.slotBox1}>
                                        <button
                                          onClick={handleRazorpay}
                                          className={
                                            styles.razorPayBtnNewBooking
                                          }
                                          disabled={
                                            razorPayLoading ||
                                            paylaterLoading ||
                                            totalPrice +
                                              delvChrg -
                                              cpnDiscount <=
                                              0
                                          }
                                          style={
                                            totalPrice +
                                              delvChrg -
                                              cpnDiscount <=
                                            0
                                              ? { opacity: "0.5" }
                                              : null
                                          }
                                        >
                                          {razorPayLoading ? (
                                            <div
                                              className={styles.razorLoader}
                                            ></div>
                                          ) : (
                                            <>
                                              Pay ₹{" "}
                                              {totalPrice +
                                                delvChrg -
                                                cpnDiscount <
                                              0
                                                ? 0
                                                : totalPrice +
                                                  delvChrg -
                                                  cpnDiscount}{" "}
                                              securely
                                              <FaLongArrowAltRight />
                                            </>
                                          )}
                                        </button>
                                      </div>
                                      <div
                                        className={`${styles.slotBox1} ${styles.newBookiingHr}`}
                                      ></div>
                                      <div
                                        className={styles.slotBoxPaymentMethod}
                                      >
                                        <p>Book Now And Pay Later</p>
                                      </div>
                                      <div
                                        className={styles.NewBookingPayLaterDet}
                                      >
                                        Don&apos;t worry your booking will be
                                        executed after confirmation. You can
                                        still make the payment from Profile{" "}
                                        {">"} My Order
                                      </div>
                                      <div className={styles.slotBox1}>
                                        <button
                                          onClick={handlePayLater}
                                          className={
                                            styles.newBookingPayLaterBtn
                                          }
                                          disabled={
                                            razorPayLoading || paylaterLoading
                                          }
                                        >
                                          {paylaterLoading &&
                                          !razorPayLoading ? (
                                            <div
                                              className={styles.razorLoader}
                                            ></div>
                                          ) : (
                                            <>
                                              {totalPrice +
                                                delvChrg -
                                                cpnDiscount <=
                                              0 ? (
                                                <>
                                                  Confirm Booking{" "}
                                                  <FaLongArrowAltRight />
                                                </>
                                              ) : (
                                                <>
                                                  {" "}
                                                  I Will Pay Later{" "}
                                                  <FaLongArrowAltRight />
                                                </>
                                              )}
                                            </>
                                          )}
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className={styles.slotBoxsubDiv}>
                                      <div
                                        className={`${styles.slotBox1} ${styles.newBookiingHr}`}
                                      ></div>
                                      <div
                                        className={styles.slotBoxPaymentMethod}
                                      >
                                        <p>Complete Your Booking</p>
                                      </div>
                                      <div className={styles.slotBox1}>
                                        <button
                                          onClick={handlePayLater}
                                          className={
                                            styles.newBookingPayLaterBtn
                                          }
                                          disabled={
                                            razorPayLoading || paylaterLoading
                                          }
                                        >
                                          {paylaterLoading &&
                                          !razorPayLoading ? (
                                            <div
                                              className={styles.razorLoader}
                                            ></div>
                                          ) : (
                                            <>
                                              CONFIRM <FaLongArrowAltRight />
                                            </>
                                          )}
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </>
                            ) : (
                              <>
                                <div className={styles.slotboxDiv}>
                                  <div className={styles.slotBoxsubDiv}>
                                    <div
                                      className={`${styles.slotBoxPaymentMethod} ${styles.slotBoxPaymentMethodGray}`}
                                    >
                                      <p>Payment Method</p>
                                    </div>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <RightSideCartPage
                    familyCartData={familyCartData}
                    showSlot={showSlot}
                    setShowSlot={setShowSlot}
                    citySelected={citySel}
                    totalPrice={totalPrice}
                    delvChrg={delvChrg}
                    itemCount={itemCount}
                    discount={discount}
                    setDiscount={setDiscount}
                    cpnDiscount={cpnDiscount}
                    setCpnDiscount={setCpnDiscount}
                    setAppliedCoupnData={setAppliedCoupnData}
                    addonEligLst={addonEligLst}
                    notifPacks={notifPacks}
                    setShowNotif3={setShowNotif3}
                    redCash={redCash}
                    prodToDelId={prodToDelId}
                    setProdToDelId={setProdToDelId}
                    itemToDelId={itemToDelId}
                    setItemToDelId={setItemToDelId}
                    setPackCardBs={setPackCardBs}
                    setState2={setState2}
                    setCityDrawer={setCityDrawer}
                    zeroprice={zeroprice}
                    setZeroprice={setZeroprice}
                    giftcardCoupon={giftcardCoupon}
                    setGiftcardCoupon={setGiftcardCoupon}
                    isRedcash={isRedcash}
                    setIsRedcash={setIsRedcash}
                    ItemidInCart={ItemidInCart}
                    setItemidInCart={setItemidInCart}
                    ItemInCart={ItemInCart}
                    setItemInCart={setItemInCart}
                    isGiftcard={isGiftcard}
                    setIsgiftcard={setIsgiftcard}
                    opendrawer={opendrawer}
                    setOpendrawer={setOpendrawer}
                  />
                </div>
              </>
            ) : (
              <>
                <div className={styles.cartDiv}>
                  <Image
                    src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/dc2c4338-9b68-4b36-9c43-2969dca2665a.svg"
                    width={320}
                    height={320}
                    alt="cart image"
                  />
                  <div className={styles.cartDesc}>
                    <h2 className={styles.cartHeading}>
                      Your Cart is Empty! {}
                    </h2>
                    <p className={`${styles.font_2rem} ${styles.cartmsg}`}>
                      There are no items in your cart. Explore and add packages!
                    </p>
                    <Link
                      href={`/${
                        citySel && citySel != ""
                          ? citySel.toLowerCase()
                          : "delhi"
                      }/package`}
                      passHref
                    >
                      <span className={styles.exploreBtn}>
                        EXPLORE PACKAGES
                      </span>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <Loader />
          </>
        )}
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
                            setOpendrawer(true);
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

      {/* <Footer /> */}
      <Snackbar
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={openToast}
        anchorOriginBottomCenter
        autoHideDuration={2000}
        onClose={() => {
          setOpenToast(false);
        }}
      >
        <Alert
          variant="filled"
          onClose={() => {
            setOpenToast(false);
          }}
          severity="success"
          sx={{ width: "100%" }}
        >
          <span style={{ fontSize: "1.6rem" }}>
            Package(s) successfully deleted !
          </span>
        </Alert>
      </Snackbar>
    </>
  );
};

export default CartDesktop;
