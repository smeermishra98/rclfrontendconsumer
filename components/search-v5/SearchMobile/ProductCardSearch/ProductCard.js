import React, { useEffect, useState } from "react";
import PackageDetailsDrawer from "../../../packageDetailsDrawer/packageDetailsDrawer";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";
import { useDeviceType } from "../../../../customHooks";
import { useCart } from "../../../../src/providers/cart";

import { CircularProgress } from "@mui/material";

// styles
import styles from "./ProductCard.module.scss";

// components
import ConfirmModalV5 from "../../../CartV5/ConfirmModalV5/ConfirmModalV5";
import UpgradeCard from "../../../UpsellV2/UpgradeCard/UpgradeCard";
import UpgradeCardDetails from "../../../UpsellV2/UpgradeDrawer/UpgradeDrawer";

// custome hooks
import { usePackageInCart } from "../../../../customHooks";
import { selectUserDetails } from "../../../../src/slice/LoginPageSlice";

// helper functions
import { extractNumbersAndUnitsFromString } from "../../../../shared/utils/extractNumbersAndUnitsFromString";

// imported SVG's
import AddIcon from "../../../../assets/svg/PlusAdd.svg";
import MinusIcon from "../../../../assets/svg/minus.svg";
import ScansForm from "../../../ScansForm/ScansForm";
import { getLeadSource } from "../../../../helperFunctions/getLeadSource";

function ProductCard({ details }) {
  const router = useRouter();
  const deviceType = useDeviceType();

  const userDetails = useSelector(selectUserDetails);

  // states
  const [checkUpgradeAvailable, setCheckUpgradeAvailable] = useState(false);
  const [toggleItem, setToggleItem] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [upgradeDrawer, setUpgradeDrawer] = useState(false);
  const [upgradeDetailDrawer, setUpgradeDetailDrawer] = useState(false);
  const {
    addPackageToCart,
    removePackageFromCart,
    cart,
    loading,
    upgradePackage,
    addOnPackage,
  } = useCart();
  const isProductInCart = usePackageInCart(details?.id);

  useEffect(() => {
    if (!loading) {
      setShowConfirmModal(false);
      setConfirmDelete(false);
      setToggleItem(null);
    }
  }, [loading]);

  // console.log(details)

  const checkUpgradeIsInCart = () => {
    if (details?.upgrade && details?.upgrade.type === "upgrade") {
      const checkAlreadyExist = cart?.filter(
        (item) => item?.product?.package?.id === details?.upgrade?.addon?.id
      );
      if (checkAlreadyExist?.length > 0) {
        return true;
      }
    } else {
      return false;
    }
  };

  const toggleItemInCart = () => {
    setToggleItem({ ...details });

    if (isProductInCart === false) {
      addPackageToCart(details);
      if(!checkUpgradeIsInCart() && details.upgrade && details.upgrade.type == "upgrade"){
      setCheckUpgradeAvailable(true);
      }
    } else {
      // setShowConfirmModal(true);
      router.push("/checkout")
    }
  };

  useEffect(() => {
    if (
      upgradePackage &&
      addOnPackage?.length === 0 &&
      checkUpgradeAvailable === true &&
      !checkUpgradeIsInCart()
    ) {
      if (deviceType === "mobile") {
        setUpgradeDrawer(true);
      } else {
        setUpgradeDetailDrawer(true);
      }
      setCheckUpgradeAvailable(false);
    }
  }, [checkUpgradeAvailable, upgradePackage]);

  useEffect(() => {
    if (confirmDelete) {
      for (let index = 0; index < cart.length; index++) {
        const cartItem = cart[index];
        if (cartItem.product.package.id === details?.id) {
          removePackageFromCart(
            cartItem?.product?.id,
            cartItem?.product?.package?.id,
            cartItem
          );
          break;
        }
      }
      if (!userDetails?.user?.token) {
        setShowConfirmModal(false);
        setConfirmDelete(false);
      }
    }
  }, [confirmDelete]);

  // getting current city
  const { citySelect } = useSelector((state) => state.city);
  const city = citySelect ?? "";

  // getting report's tat
  const tatTime =
    details?.package_city_prices?.tat_time || details?.tat_time || "";
  const reportsIn = extractNumbersAndUnitsFromString(tatTime);

  const [showPDP, setShowPDP] = useState(false);

  // handle showDescription
  const handleClick = () => {
    router.push(
      `/${city.toLowerCase()}/${
        details?.package_or_test === "test" ? "tests" : "package"
      }/${details?.slug}`
    );
  };

  // truncate function
  const truncate = (text, length) => {
    if (text.length <= length) {
      return text;
    }
    return text.slice(0, length) + "...";
  };

  // pdp details or description
  const pdpDetailsOrDescription = details?.details
    ? details?.details
    : details?.description;

  const truncatedDescription =
    pdpDetailsOrDescription?.length < 76
      ? pdpDetailsOrDescription
      : `${pdpDetailsOrDescription?.slice(0, 75)}...`;

  // offer price
  const offerPrice =
    details?.package_city_prices?.offer_price ?? details?.offer_price;

  // package price
  const packagePrice =
    details?.package_city_prices?.package_price ?? details?.package_price;

  const renderDescription = (highlight, alternativeDescription) => {
    const prefix =
      details?.package_or_test === "test"
        ? "<span>Also known as:</span>"
        : "<span>Includes:</span>";
    const description = highlight
      ? `${prefix} ${highlight}`
      : alternativeDescription;
    const truncatedDescription =
      description?.length < 76 ? description : truncate(description, 76);

    //----------------------------------------------event----------------------------------
    const packageCardEvent = () => {
      window?.gtag("event", "rcl_package_card_read_more_click", {
        package_name: details?.name,
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });

      window?.Moengage?.track_event("rcl_package_card_read_more_click", {
        package_name: details?.name,
        screen_name: `https://redcliffelabs.com${router?.asPath}`
      });
    }

    return (
      <>
        {!truncatedDescription.includes("undefined") && (
          <p className={styles.productCard__body__description}>
            <span
              dangerouslySetInnerHTML={{ __html: truncatedDescription }}
              style={{ color: "#2F3032" }}
            ></span>
            {truncatedDescription?.length < 76 ? (
              ""
            ) : (
              <>
                <span
                  style={{
                    fontWeight: "600",
                    color: "grey",
                    cursor: "pointer",
                  }}
                  onClick={()=>{packageCardEvent(),handleClick()}}
                >
                  More
                </span>
              </>
            )}
          </p>
        )}
      </>
    );
  };

  return (
    <>
      <div
        className={styles.productCard}
        style={
          isProductInCart
            ? {
                background:
                  "linear-gradient(223.23deg, rgba(255, 255, 255, 0.5) -39.74%, rgba(249, 224, 219, 0.5) 94.44%)",
              }
            : { background: "#fff" }
        }
      >
        <div className={styles.productCard__head}>
          <div
            className={styles.productCard__head__heading}
            onClick={() => setShowPDP(true)}
          >
            <span
              className={styles.productCard__head__heading__text}
              dangerouslySetInnerHTML={{
                __html: details?.highlight?.name
                  ? `${details?.highlight?.name[0]}&nbsp;`
                  : `${details?.name}&nbsp;`,
              }}
            ></span>
          </div>
          <div className={styles.productCard__head__price}>
            <span className={styles.productCard__head__price__offerPrice}>
              &#8377;
              {offerPrice}
            </span>
            {offerPrice !== packagePrice && (
              <span className={styles.productCard__head__price__mainPrice}>
                &#8377;
                {packagePrice}
              </span>
            )}
          </div>
        </div>
        <div className={styles.productCard__body}>
          {details?.package_or_test === "package" &&
            renderDescription(
              details?.highlight?.["test.name"]?.[0] ??
                details?.highlight?.["description"]?.[0],
              truncatedDescription
            )}
          {details?.package_or_test === "test" &&
            renderDescription(
              details?.highlight?.["also_known_as"]?.[0] ??
                details?.highlight?.["alias_package.name"]?.[0] ??
                details?.highlight?.["description"]?.[0],
              truncatedDescription
            )}
        </div>
        <div className={styles.productCard__foot}>
          <div className={styles.productCard__foot__left}>
            {details?.tat_time && (
              <div className={styles.productCard__foot__left__reportsIn}>
                Reports in{" "}
                <span
                  className={styles.productCard__foot__left__reportsIn__days}
                >
                  {reportsIn?.length > 0
                    ? (reportsIn[0]?.number ?? "") +
                      " " +
                      (reportsIn[0]?.unit ?? "")
                    : details?.tat_time}
                </span>
              </div>
            )}
            {details?.parameter > 0 && (
              <div className={styles.productCard__foot__left__tests}>
                {details?.tat_time && (
                  <span className={styles.productCard__foot__left__tests__pipe}>
                    |
                  </span>
                )}
                {details?.parameter > 1 ? "Tests" : "Test"}
                <span className={styles.productCard__foot__left__tests__count}>
                  {details?.parameter}
                </span>
              </div>
            )}
          </div>
          {details?.best_package_app ? (
            <p
              className={styles.productCard__foot__right}
              onClick={() => setShowLeadModal(true)}
            >
              Get Info
            </p>
          ) : (
            <button
              className={styles.productCard__foot__right}
              onClick={toggleItemInCart}
              disabled={loading}
            >
              {loading && toggleItem?.id === details?.id ? (
                <CircularProgress
                  size={15}
                  thickness={6}
                  style={{ color: "#0E3F6C" }}
                />
              ) : isProductInCart ? (
                <>
                  View Cart
                  <MinusIcon
                    className={styles.productCard__foot__right__minusIcon}
                  />
                </>
              ) : (
                <>
                  Add{" "}
                  <AddIcon
                    className={styles.productCard__foot__right__addIcon}
                  />
                </>
              )}
            </button>
          )}
        </div>

        <UpgradeCard
          show={upgradeDrawer}
          close={() => setUpgradeDrawer(false)}
          openUpgradeDetailDrawer={setUpgradeDetailDrawer}
          addPackageToCart={addPackageToCart}
          upgradeDetails={details}
          setShowPackageDetailsDrawer = {setShowPDP}
        />
      </div>
      {upgradeDetailDrawer && (
        <UpgradeCardDetails
          upgradeDetailDrawer={upgradeDetailDrawer}
          setUpgradeDetailDrawer={setUpgradeDetailDrawer}
          upgradeDetails={details}
          addPackageToCart={addPackageToCart}
          setShowPackageDetailsDrawer = {setShowPDP}
        />
      )}

      <PackageDetailsDrawer
        setShowPackageDetailsDrawer={setShowPDP}
        packageDetails={details}
        showPackageDetailsDrawer={showPDP}
      />

      {/* Confirm Modal for Delete Cart Item Confirmation */}
      <ConfirmModalV5
        confirmMsg={`Remove <em>${
          details?.name ? details?.name : ""
        }</em> from cart?`}
        openConfirmModal={showConfirmModal}
        setOpenConfirmModal={setShowConfirmModal}
        setConfirmModalRes={setConfirmDelete}
        showCircularProgress={confirmDelete && showConfirmModal}
      />
      <ScansForm
        imaging={true}
        callbackDrawer={showLeadModal}
        closecallbackDrawer={() => setShowLeadModal(false)}
        packageDetails={{
          package_name: details?.name,
          price: details?.offer_price,
        }}
        leadSource={getLeadSource(details)}
      />
    </>
  );
}

export default ProductCard;
