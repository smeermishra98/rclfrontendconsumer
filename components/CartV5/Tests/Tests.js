import ConfirmModalV5 from "../ConfirmModalV5/ConfirmModalV5";
import EntryExitTransition from "../../EntryExitTransition/EntryExitTransition";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useCart } from "../../../src/providers/cart";
import { useLoggedIn } from "../../../customHooks";

import PackageDetailsDrawer from "../../packageDetailsDrawer/packageDetailsDrawer";

import { ripple, showPackagePrice } from "../../../shared/utils";

import CrossIcon from "../../../assets/svg/cross-rounded.svg"
import styles from "./Tests.module.css"
import { PrefixApiBeta } from "../../../src/slice/PrefixApi";

const Tests = () => {
  const router = useRouter()
  const { cart, removePackageFromCart, loading, setFreePackageId, freePackageId, setFreePackageBookingData,removePackagesFromMember } = useCart();
  const isLoggedIn = useLoggedIn();
  const [packageToRemove, setPackageToremove] = useState(null);
  const [confirmModalRes, setConfirmModalRes] = useState(false);
  const [packageToShowDetails, setPackageToShowDetails] = useState(null);

  //remove invalid members from package mapping
  useEffect(() => {
    if (cart.length) {
      for (let index = 0; index < cart.length; index++) {
        let cartitem = cart[index];
        let removemembers = cartitem?.members?.filter((member) => { return member?.customer_age > 99 || member?.customer_age < 5 });
        let productIds = cart.map((cartitem) => cartitem?.product?.id);
        if (removemembers.length > 0 && productIds.length > 0) {
          removemembers.forEach((member) => {
            removePackagesFromMember(productIds, member?.id);
          }
          );
        }
      }
    }
  }, [cart]);

  useEffect(() => {
    if (confirmModalRes) {
      removePackageFromCart(packageToRemove?.product?.id, packageToRemove?.product?.package?.id, { ...packageToRemove })
      if (!isLoggedIn) {
        setConfirmModalRes(false);
        setPackageToremove(null);
      }
    }
  }, [confirmModalRes])

  useEffect(() => {
    if (packageToRemove && !loading) {
      setConfirmModalRes(false);
      setPackageToremove(null);
    }
  }, [loading])

  useEffect(() => {
    let freePackageId = "";

    for (let i = 0; i < cart.length; i++) {
      if (cart[i]?.product.package?.exclude_premium_slot) {
        freePackageId = cart[i].product.package?.id;
        break;
      }
    }

    async function fetchBookingData() {
      const options = {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${
            JSON.parse(localStorage.getItem("user"))?.token
          }`,
        },
      };

      try {
        const res = freePackageId  && await fetch(
          `${PrefixApiBeta}core/bookings/customer/offer_stats?package_id=${freePackageId}&source=web_consumer`,
          options
        );
        const data = await res.json();
        setFreePackageBookingData(data);
      } catch (err) {
        // console.log(err);
      }
    }

    fetchBookingData();
  }, []);
  

  const packageNameClickHandler = (e, pack) => {
    ripple(e, 250);
    setPackageToShowDetails(pack)
  }

  const handlePackageDelete = (e, cartItem) => {
    setPackageToremove({ ...cartItem });
    window.localStorage.removeItem("upgrade")
    //------------------------------event-------------------
    window?.gtag("event", "rcl_package_remove_from_cart", {
      page_title: "Confirm tests",
      package_name: cartItem?.product?.package?.name,
      package_id: cartItem?.product?.id
    });

    window?.Moengage?.track_event("rcl_package_remove_from_cart", {
      page_title: "Confirm tests",
      package_name: cartItem?.product?.package?.name,
      package_id: cartItem?.product?.id
    });
  }

  const addTestsClickHandler = (e) => {
    ripple(e, 250);

    // //-----------------Gtag Event------------------------
    // gtag && gtag("event", "cart_confirm_tests_addmore", {
    //   page_title: "Confirm tests",
    // });
    // //-----------------End Gtag Event-----------------------
    window?.gtag("event", "rcl_add_more_packages", {
      page_title: "Confirm tests",
    });

    window?.Moengage?.track_event("rcl_add_more_packages", {
      page_title: "Confirm tests",
    });

    router.push('/search')
  }

  return (
    <div>
      <div className={styles.cont}>
        <h6>Selected tests / packages</h6>
        <div className={styles.packageCardsCont}>
          <EntryExitTransition>
            {cart.map((cartItem, index) => (
              <div className={styles.packageCard} key={cartItem.product.id}>
                <span onClick={(e) => packageNameClickHandler(e, cartItem?.product?.package)}>{cartItem.product.package.name}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                <div>
                  <span>₹{cartItem.product.package?.package_city_prices?.offer_price ?? cartItem.product.package.offer_price}</span>
                  {showPackagePrice(cartItem?.product?.package) &&
                    <span>₹{cartItem.product.package?.package_city_prices?.package_price ?? cartItem.product.package.package_price}</span>
                  }
                </div>
                <CrossIcon onClick={(e) => handlePackageDelete(e, cartItem)} />
              </div>
            ))}
          </EntryExitTransition>
        </div>
        <button className={styles.addMore} onClick={(e) => addTestsClickHandler(e)}>
          + Add more tests
        </button>
      </div>

      <PackageDetailsDrawer
        showPackageDetailsDrawer={!!packageToShowDetails}
        setShowPackageDetailsDrawer={() => setPackageToShowDetails(null)}
        packageDetails={packageToShowDetails}
        showAdd={false}
      />

      <ConfirmModalV5
        confirmMsg={packageToRemove ? `Delete <em>${packageToRemove?.product?.package?.name}&nbsp;?</em>` : ''}
        openConfirmModal={!!packageToRemove}
        setOpenConfirmModal={() => setPackageToremove(null)}
        setConfirmModalRes={setConfirmModalRes}
        showCircularProgress={loading}
      />
    </div>
  )
}

export default Tests;