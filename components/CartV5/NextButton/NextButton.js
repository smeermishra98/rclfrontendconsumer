import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { useCart } from "../../../src/providers/cart";
import { useDeviceType, useLoggedIn } from "../../../customHooks";

import { setOnLoginSuccess, setloginSliderstate } from "../../../src/slice/LoginPageSlice";
import { selectMembers, selectAddresses, selectSelectedAddress } from "../../../src/slice/userSlice";

import { getURLObj, ripple } from "../../../shared/utils";
import { RED_CART_V5_MESSAGES } from "../../../shared/variables";
import { cartSteps } from "../CartStepsCont/CartStepsCont";
import styles from "./NextButton.module.css"

const NextButton = ({ currentStep, cartErrorMessage, setCartErrorMessage, setShowAlertModal, setMessage, message }) => {

  const dispatch = useDispatch()
  const router = useRouter();
  const { cart, collectionSlot, loading } = useCart()
  const isLoggedIn = useLoggedIn();
  const deviceType = useDeviceType();

  const [disableNext, setDisableNext] = useState(false);

  const members = useSelector(selectMembers)
  const addresses = useSelector(selectAddresses);
  const selectedAddress = useSelector(selectSelectedAddress)

  //--------------------------------Events------------------------

  const confirmTestsEvent = () => {
    gtag && gtag("event", "rcl_next_confirm_test", {
      page_title: "Confirm tests",
    });

    window?.Moengage?.track_event("rcl_next_confirm_test", {
      page_title: "Confirm tests",
    });

  }

  const confirmPatientsEvent = () => {
    gtag && gtag("event", "rcl_next_add_patients", {
      page_title: "Add patients",
    });

    window?.Moengage?.track_event("rcl_next_add_patients", {
      page_title: "Add patients",
    });

  }

  const confirmAddressAndSlotEvent = () => {
    gtag && gtag("event", "rcl_next_address_time", {
      page_title: "Address & Time",
      shipping_tier: selectedAddress?.booking_for || 'Home',
    });

    window?.Moengage?.track_event("rcl_next_address_time", {
      page_title: "Address & Time",
      shipping_tier: selectedAddress?.booking_for || 'Home',
    });

  }

  const trackEvent = () => {
    switch (currentStep) {
      case 0:
        confirmTestsEvent();
        break;
      case 1:
        confirmPatientsEvent();
        break;
      case 2:
        confirmAddressAndSlotEvent();
        break;
    }
  }

  //--------------------------------------end Events----------------------------------

  const nextClickHandler = (e) => {
    ripple(e, 300);
    if (currentStep === 0 && !isLoggedIn) {
      confirmTestsEvent();
      dispatch(setloginSliderstate(true));
      dispatch(setOnLoginSuccess({
        pathToPush: {
          ...getURLObj(router.asPath),
          hash: cartSteps[1].href,
        }
      }))
      return
    }

    if (currentStep === 2 && !collectionSlot){
      setMessage(RED_CART_V5_MESSAGES.slot)
      return
    }

    if (cartErrorMessage) {
      setShowAlertModal(true)
    } else if (message !== RED_CART_V5_MESSAGES.slot) {
      setDisableNext(true)
      trackEvent();
      const nextPath = cartSteps[currentStep + 1].href;
      router.push('/checkout#' + nextPath);
    }
  }

  useEffect(() => {
    setDisableNext(false);
    if (currentStep === 0) {
      setCartErrorMessage("")
    }

    if (currentStep === 1) {
      if (members && members?.length === 0) {
        setCartErrorMessage(RED_CART_V5_MESSAGES.add_member)
      } else {
        let memberMapped = false;
        for (let index = 0; index < cart.length; index++) {
          const cartItem = cart[index];
          if (cartItem?.members?.length) {
            memberMapped = true;
            break;
          }
        }
        if (memberMapped)
          setCartErrorMessage("")
        else {
          setCartErrorMessage(RED_CART_V5_MESSAGES.map_member)
        }
      }
    }

    if (currentStep === 2) {
      if ((addresses && addresses?.length === 0) || !selectedAddress) {
        setCartErrorMessage(RED_CART_V5_MESSAGES.address)
      } else if (!collectionSlot) {
        // setCartErrorMessage(RED_CART_V5_MESSAGES.slot)
        // setMessage(RED_CART_V5_MESSAGES.slot)
      } else {
        setCartErrorMessage("")
      }
    }

    if (currentStep === 3) {
      setCartErrorMessage("")
    }
  }, [currentStep, members, cart, collectionSlot, addresses, selectedAddress])

  return (
    <div className={styles.buttonCont} id='cart-next-button-cont' >
      <button
        onClick={nextClickHandler}
        className={(cartErrorMessage && !(currentStep === 2 && selectedAddress && !collectionSlot)) ? styles.disabled : ""}
        disabled={(currentStep === 1 && (!members || loading)) || (currentStep === 2 && !addresses) || disableNext}
        style={{ cursor: deviceType === 'mobile' ? 'none' : cartErrorMessage ? 'default' : 'pointer' }}
      >
        Next
      </button>
    </div>
  )
}

export default NextButton;