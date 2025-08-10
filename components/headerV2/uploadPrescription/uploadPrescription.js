import { useRouter } from "next/router";
import UploadPrescriptionIcon from "../../../assets/svg/upload-prescription.svg";
import styles from "./uploadPrescription.module.css";
import { useSelector } from "react-redux";
import { useCart } from "../../../src/providers/cart";

const UploadPrescription = () => {
  const router = useRouter();
  const { cart } = useCart();
  const stateToken = useSelector(
    (state) => state?.loginPageSlice?.userDetails?.user
  );

  const getCartValue = () => {
    let value = 0;

    cart.forEach((c) => {
      value =
        value +
        (c?.product?.package?.package_city_prices?.offer_price ??
          c?.product?.package?.offer_price);
    });

    return value;
  };

  const uploadPresClickHandler = async () => {
    router.push("/uploadprescription");

    gtag("event", "hompepage_rx_icon_tap", {
      screen_name: "prescription",
      items_in_cart: cart.length,
      cart_value: getCartValue(),
      user: stateToken ? "loggedIn" : "notLoggedIn",
    });
    if (window.Moengage) {
      Moengage.track_event("rcl_rx_icon_tap", {
        screen_name: "prescription",
        items_in_cart: cart.length,
        cart_value: getCartValue(),
        user: stateToken ? "loggedIn" : "notLoggedIn",
      });
    }
  };

  return (
    <div onClick={uploadPresClickHandler}>
      <div id="mobile-header-upload-pres" className={styles.mobile}>
        <UploadPrescriptionIcon className={styles.presIcon} />
      </div>
      <div className={styles.desktop}>
        <UploadPrescriptionIcon className={styles.presIcon} />
        <span className={styles.presText}>Upload Prescription</span>
      </div>
    </div>
  );
};

export default UploadPrescription;
