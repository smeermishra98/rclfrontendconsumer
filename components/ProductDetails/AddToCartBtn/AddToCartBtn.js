import React, { useState } from "react";
import { useRouter } from "next/router";
import { CircularProgress } from "@mui/material";
import CallBackModal from "../../../common/callBackModal/callBackModal";
import { useCart } from "../../../src/providers/cart";
import ScansForm from "../../ScansForm/ScansForm";
import { getLeadSource } from "../../../helperFunctions/getLeadSource";
// import UpgradeCardDetails from "../../UpsellV2/UpgradeDrawer/UpgradeDrawer";
// custom hooks
import { useDeviceType, usePackageInCart } from "../../../customHooks";
import { useSelector } from "react-redux";

const AddToCartBtn = ({
  packageDetails,
  beforeAddedBtnText,
  afterAddedBtnText,
  classNameProp,
  actionAfterAdded,
  filtered,
  deviceType,
  setShow,
  suggested,
  setUpgradeDetailDrawer
}) => {
  const router = useRouter();
  // const deviceType = useDeviceType();
  const isPackageInCart = usePackageInCart(packageDetails?.id);
  const { addPackageToCart, loading, cart } = useCart();
  const [modalOpen, setModalOpen] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const isLoggedIn = useSelector((state) => state.loginPageSlice.userDetails);

  const checkUpgradeIsInCart = () => {
    if (packageDetails?.upgrade && packageDetails?.upgrade.type === "upgrade") {
      const checkAlreadyExist = cart?.filter(
        (item) =>
          item?.product?.package?.id === packageDetails?.upgrade?.addon?.id
      );

      if (checkAlreadyExist?.length > 0) {
        return true;
      }
    } else {
      return false;
    }
  };

  const addToCartBtnHandler = () => {
    const getCoupon = window.localStorage.getItem("coupon") ? true : false;
    if (
      packageDetails?.best_package_app &&
      !packageDetails?.name?.startsWith("Recommendation")
    ) {
      setShowLeadForm(true);
      return;
    }

    if (isPackageInCart === false) {
      if (
        packageDetails?.upgrade?.type === "upgrade" &&
        !checkUpgradeIsInCart() &&
        !suggested &&
        !getCoupon
      ) {
        if (deviceType === "mobile" && (router.pathname.match(/tests|package/)) || Object.keys(isLoggedIn).length > 0) setShow(true);
        else setUpgradeDetailDrawer(true);
        addPackageToCart(
          packageDetails,
          !window.location.pathname.includes("/recommendation")
        );
      } else if (
        // For PDP Drawer case and coupon is present
        packageDetails?.upgrade?.type === "upgrade" &&
        !checkUpgradeIsInCart() &&
        !suggested &&
        getCoupon &&
        !router.pathname.match(/tests|package/)
      ) {
        setUpgradeDetailDrawer(true);
        addPackageToCart(
          packageDetails,
          !window.location.pathname.includes("/recommendation")
        );
      } else if (
        packageDetails?.upgrade?.type === "upgrade" &&
        !checkUpgradeIsInCart() &&
        !suggested &&
        getCoupon &&
        router.pathname.match(/tests|package/)
      ) {
        if (deviceType === "mobile") {  
          setShow(true) 
        } else setUpgradeDetailDrawer(true);
        addPackageToCart(
          packageDetails,
          !window.location.pathname.includes("/recommendation")
        );
      } else {
        addPackageToCart(
          packageDetails,
          !window.location.pathname.includes("/recommendation")
        );
      }
    } else if (actionAfterAdded === "checkout") {
      // if (sessionStorage.getItem('booking-edit') && deviceType === 'mobile') {
      //   let bookingEditData = JSON.parse(sessionStorage.getItem('booking-edit'));
      //   bookingEditData?.bookingId && router.push('/checkout?edit=' + bookingEditData.bookingId);
      // } else
      router.push("/checkout");
    }
  };

  return (
    <>
      {(filtered?.length > 0 && filtered[0].is_active) ||
        !router.pathname.match(/tests|package/) ? (
        <button
          className={classNameProp}
          style={{
            backgroundColor: isPackageInCart ? "#31CCB0" : "#E00646" 
          }}
          onClick={addToCartBtnHandler}
          disabled={actionAfterAdded === "disable" && isPackageInCart}
        >
          {isPackageInCart ? (
            afterAddedBtnText
          ) : loading ? (
            <CircularProgress
              style={{ color: "white" }}
              thickness={6}
              size={15}
            />
          ) : (
            <>
              {packageDetails?.best_package_app
                ? "Get Info"
                : beforeAddedBtnText}
            </>
          )}
        </button>
      ) : (
        <button
          className={classNameProp}
          onClick={() => setModalOpen(!modalOpen)}
          disabled={actionAfterAdded === "disable" && isPackageInCart}
        >
          {packageDetails?.best_package_app ? "Get Info" : "Add To Cart"}
        </button>
      )}

      <CallBackModal
        callbackDrawer={modalOpen}
        closecallbackDrawer={() => setModalOpen(false)}
      />
      <ScansForm
        imaging={true}
        callbackDrawer={showLeadForm}
        closecallbackDrawer={() => setShowLeadForm(false)}
        packageDetails={{
          package_name: packageDetails?.name,
          price: packageDetails?.offer_price,
        }}
        leadSource={getLeadSource(packageDetails)}
      />

      {/* {upgradeDetailDrawer && (
        <UpgradeCardDetails
          upgradeDetailDrawer={upgradeDetailDrawer}
          setUpgradeDetailDrawer={setUpgradeDetailDrawer}
          upgradeDetails={packageDetails}
        />
      )} */}
    </>
  );
};

// AddToCartBtn.defaultProps = {
//   showUpgradeDrawer: false
// }

export default AddToCartBtn;
