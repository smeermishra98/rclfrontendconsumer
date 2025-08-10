import React, { useEffect, useState } from "react";
import * as styles from "./CityCard.module.css";
import { BsFillCheckCircleFill } from "react-icons/bs";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { Radiology } from "../Header/DesktopHeaderComponents";
import MobileRadiology from "../Header/MobileHeaderComponents/MobileRadiology/MobileRadiology";
import { useCart } from "../../src/providers/cart";

const CityCard = (props) => {
  const { package_or_tests } = props;

  const { cart, addPackageToCart } = useCart();
  const itemInCart = cart.map((item) => item?.product.package?.id);

  const [USP, setUsp] = useState([
    `Total no.of Tests - ${props?.data?.parameter}`,
    "Quick Turn Around Time",
    "Reporting as per NABL ISO guidelines",
  ]);

  useEffect(() => {
    if (props.package_or_tests === "imaging") {
      setUsp([
        "Lady technician available",
        "Parking Facility",
        "100% Covid Safe",
      ]);
      try {
        if (props?.data?.text_criteria && props?.data?.text_criteria != "") {
          var USPData = JSON.parse(props?.data?.text_criteria);
          setUsp(USPData);
        }
      } catch (error) {
        //  var USP = ["Lady technician available","Parking Facility","100% Covid Safe"]
      }
    } else {
      setUsp([
        `Total no.of Tests - ${props?.data?.parameter}`,
        "Quick Turn Around Time",
        "Reporting as per NABL ISO guidelines",
      ]);
    }
  }, []);

  const router = useRouter();
  const [openCheckoutModal, setOpenCheckoutModal] = useState(false);
  const closeCheckoutModal = () => {
    setOpenCheckoutModal(false);
  };

  const { citySelect } = useSelector((state) => state.city);

  const [openImgModal, setOpenImgModal] = useState(false);
  const [openMobileImgModal, setOpenMobileImgModal] = useState(false);

  const handleAdd = (card) => {
    addPackageToCart(card);
  };

  const handleImagingPackageClick = () => {
    if (cart.length) {
      window.screen.width > 480
        ? setOpenImgModal(true)
        : setOpenMobileImgModal(true);
    } else {
      window.location.href = `/imaging/health-checkup-packages-${citySelect.toLowerCase()}`;
    }
  };

  const getDiscount = () => {
    const offerPrice =
      props?.data?.package_city_prices?.offer_price ?? props?.data?.offer_price;
    const actualPrice =
      props?.data?.package_city_prices?.package_price ??
      props?.data?.package_price;
    const discount = 100 - (offerPrice / actualPrice) * 100;
    return Math.floor(discount);
  };
  const [calDiscount] = useState(getDiscount());

  const clickOnCard = async () => {
    if (props.package_or_tests === "imaging") {
      handleImagingPackageClick();
    } else {
     await gtag("event", "select_item", {
        item_list_id: `cityname_${props?.holeData?.package_or_test}_list`,
        item_list_name: `${
          props?.holeData?.package_or_test.charAt(0).toUpperCase() + props?.holeData?.package_or_test.slice(1)
        } List`,
        items: [
          {
            item_id: props?.holeData?.id,
            item_name: props?.holeData?.name,
            discount: props?.holeData?.discount,
            index: props?.key,
            item_brand: "Redcliffe labs",
            item_category: props?.holeData?.package_or_test,
            item_category2: props?.holeData?.category_for_web[0]
              ? props?.holeData?.category_for_web[0]
              : null,
            item_category3: props?.holeData?.category_for_web[1]
              ? props?.holeData?.category_for_web[1]
              : null,
            item_category4: props?.holeData?.category_for_web[2]
              ? props?.holeData?.category_for_web[2]
              : null,
            item_category5: props?.holeData?.category_for_web[3]
              ? props?.holeData?.category_for_web[3]
              : null,
            item_category6: props?.holeData?.category_for_web[4]
              ? props?.holeData?.category_for_web[4]
              : null,
            item_list_id: props?.holeData?.id,
            item_list_name: props?.holeData?.name,
            price: props?.holeData?.package_city_prices
              ? props?.holeData?.package_city_prices?.offer_price
              : props?.holeData?.offer_price,
          },
        ],
      });
      router.push(
        `/${citySelect.toLowerCase()}/${
          props.data.package_or_test === "test" ? "tests" : "package"
        }/${props?.data?.slug}`
      );
    }
  };

  return (
    <>
      {package_or_tests == "button" ? (
        <>
          <button
            className={
              itemInCart.includes(props.data.id)
                ? styles.bannerAddedBtn
                : styles.bannerBtn
            }
            onClick={() => {
              handleAdd(props?.data);
            }}
          >
            {itemInCart.length && itemInCart.includes(props?.data?.id)
              ? "Package added to cart"
              : "Book your test now"}
          </button>
        </>
      ) : (
        <div className={styles.card}>
          <div
            onClick={() => {
              props.package_or_tests === "imaging"
                ? handleImagingPackageClick()
                : router.push(
                    `/${citySelect.toLowerCase()}/${
                      props.data.package_or_test === "test"
                        ? "tests"
                        : "package"
                    }/${props?.data?.slug}`
                  );
            }}
            className={styles.cardTop}
          >
            {/* {props?.data?.name.length > 40
              ? `${props.data.name.substring(0, 40)}...`
              : props?.data?.name} */}
            {props?.data?.name}
          </div>
          <div onClick={() => clickOnCard()} className={styles.cardMiddle}>
            {USP?.map((usp, index) => {
              return (
                <div className={styles.content} key={index}>
                  <span>
                    <BsFillCheckCircleFill />
                  </span>{" "}
                  {usp}
                </div>
              );
            })}

            {/* <div className={styles.content}>
            <span><BsFillCheckCircleFill /></span> Total no.of Tests - {props?.data?.parameter}
          </div>
          <div className={styles.content}>
            <span><BsFillCheckCircleFill /></span>  Quick Turn Around Time
          </div>
          <div className={styles.content}>
            <span><BsFillCheckCircleFill /></span>Reporting as per NABL ISO guidelines
          </div> */}
          </div>
          <div className={styles.cardBottom}>
            <div className={styles.price}>
              {props.package_or_tests === "imaging" ? (
                <>
                  <p className="normal_text">Starts from</p>
                  <div className="d_flex " style={{ alignItems: "flex-end" }}>
                    <div className={`${styles.ogPrice} font_2ren text_dark`}>
                      ₹
                      {props?.data?.package_city_prices?.offer_price ??
                        props?.data?.offer_price}
                    </div>
                    <div
                      className={`${styles.ogPrice} normal_text mx-1`}
                      style={{ textDecoration: "line-through" }}
                    >
                      ₹
                      {props?.data?.package_city_prices?.package_price ??
                        props?.data?.package_price}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    {calDiscount === 0 ? null : (
                      <>
                        <span className={styles.fakePrice}>
                          ₹
                          {props?.data?.package_city_prices?.package_price ??
                            props?.data?.package_price}
                        </span>{" "}
                        <span className={styles.discount}>
                          {" "}
                          {calDiscount}% OFF
                        </span>{" "}
                      </>
                    )}
                  </div>
                  <div className={styles.ogPrice}>
                    ₹
                    {props?.data?.package_city_prices?.offer_price ??
                      props?.data?.offer_price}
                  </div>
                </>
              )}
            </div>
            <div className={styles.button}>
              <button
                onClick={() => {
                  props.package_or_tests === "imaging"
                    ? handleImagingPackageClick()
                    : handleAdd(props?.data);
                }}
                style={
                  itemInCart.length > 0 && itemInCart.includes(props?.data?.id)
                    ? { background: "#31ccb0" }
                    : null

                  // style={props?.data?.inCart ? {background:"#31ccb0"} : null
                }
              >
                {itemInCart.length > 0 && itemInCart.includes(props?.data?.id)
                  ? "Added"
                  : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* <Modal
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
      </Modal> */}
      {openImgModal && (
        <Radiology
          openImgModal={openImgModal}
          setOpenImgModal={setOpenImgModal}
        />
      )}
      {openMobileImgModal && (
        <MobileRadiology
          openMobileImgModal={openMobileImgModal}
          setOpenMobileImgModal={setOpenMobileImgModal}
        />
      )}
    </>
  );
};
export default CityCard;
