import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useDeviceType } from "../../../customHooks";

import Stepper from "../Stepper/Stepper";
import Tests from "../Tests/Tests";
import Patients from "../Patients/Patients";
import AddressAndSlot from "../AddressAndSlot/AddressAndSlot";
import Payment from "../Payment/Payment";
import PriceDetails from "../Payment/PriceDetails/PriceDetails";
import NextButton from "../NextButton/NextButton";
import ConfirmOrder from "../Payment/ConfirmOrder/ConfirmOrder";
import EditExitButton from "../EditExitButton/EditExitButton";

import styles from "./CartStepsCont.module.css";

export const cartSteps = [
  {
    name: "Confirm<br/>Tests",
    href: "",
  },
  {
    name: "Add<br/>Patients",
    href: "patients",
  },
  {
    name: "Address<br/>&&nbsp;Time",
    href: "address-slot",
  },
  {
    name: "Payment",
    href: "payment",
  },

];

const CartStepsCont = ({
  cartErrorMessage,
  setCartErrorMessage,
  showAlertModal,
  setShowAlertModal,
  message, 
  setMessage,
  showExit
}) => {
  const router = useRouter();
  const stepsWrapperRef = useRef(null);
  const deviceType = useDeviceType();

  // -1 signifies that the component has not been rendered even once.
  //  It is used to implement reload functionality.
  const [currentStep, setCurrentStep] = useState(-1);
  const [paymentMode, setPaymentMode] = useState("cash");

  useEffect(() => {
    let hash = router.asPath.slice(router.asPath.indexOf("#"));
    if (hash === "#login" || hash === "#verify-otp") return;

    if (hash) {
      hash = hash.slice(1);
    }
    let stepToShowIndex = "";
    for (let i = 0; i < cartSteps.length; i++) {
      if (hash === cartSteps[i].href) {
        stepToShowIndex = i;
        break;
      }
    }
    if (stepToShowIndex !== "") {
      const stepsDiff = stepToShowIndex - currentStep;
      if (stepsDiff <= 1) {
        stepsWrapperRef.current.style.transform = `translateX(${
          -stepToShowIndex * 100 + "%"
        })`;
        setCurrentStep(stepToShowIndex);
      } else {
        window.history.go(-stepToShowIndex);
        setCurrentStep(0);
      }
    } else {
      router.replace(router.pathname);
      setCurrentStep(0);
    }
  }, [router]);

  const handleStepperShadow = (stepDiv) => {
    let cartStepper = document.getElementById("cart-stepper");
    if (cartStepper) {
      if (stepDiv.scrollTop > 50) {
        cartStepper.style.boxShadow =
          "0 4px 5px 0 rgba(0,0,0,.14), 0 1px 10px 0 rgba(0,0,0,.12), 0 2px 4px -1px rgba(0,0,0,.2)";
      } else {
        cartStepper.style.boxShadow = "none";
      }
    }
  };

  const handleNextButtonShadow = (stepDiv) => {
    let nextButton = document.getElementById("cart-next-button-cont");
    if (nextButton) {
      if (
        Math.abs(
          stepDiv.scrollTop + stepDiv.clientHeight - stepDiv.scrollHeight
        ) <= 1
      ) {
        nextButton.style.boxShadow = "none";
      } else {
        nextButton.style.boxShadow =
          "0 -4px 5px 0 rgba(0,0,0,.14), 0 -1px 10px 0 rgba(0,0,0,.12), 0 -2px 4px -1px rgba(0,0,0,.2)";
      }
    }
  };

  const handleStepperShadowDesktop = () => {
    let cartStepper = document.getElementById("cart-stepper");
    if (cartStepper) {
      if (window.scrollY > 50) {
        cartStepper.style.boxShadow =
          "rgba(0, 0, 0, 0.14) 0px 8px 5px -5px, rgba(0, 0, 0, 0.12) 0px 2px 10px -5px, rgba(0, 0, 0, 0.2) 0px 4px 4px -5px";
      } else {
        cartStepper.style.boxShadow = "none";
      }
    }
  };

  useEffect(() => {
    let steps = null;
    let callback = undefined;

    // if (currentStep >= 0 && (deviceType === 'mobile')) {
    //   let stepsWrapperDiv = stepsWrapperRef.current;
    //   steps = stepsWrapperDiv.children;
    //   let stepDiv = steps.item(currentStep)

    //   handleStepperShadow(stepDiv)
    //   handleNextButtonShadow(stepDiv)

    //   callback = () => {
    //     handleStepperShadow(stepDiv);
    //     handleNextButtonShadow(stepDiv);
    //   }
    //   stepDiv.addEventListener('scroll', callback)
    // }

    if (currentStep >= 0 && deviceType !== "mobile") {
      window.scrollTo(0, 0);
      // window.addEventListener('scroll', handleStepperShadowDesktop);
    }

    // return () => {
    //   if (deviceType === 'mobile' && steps && callback)
    //     steps.item(currentStep).removeEventListener('scroll', callback)
    //   if (deviceType !== 'mobile')
    //     window.removeEventListener('scroll', handleStepperShadowDesktop);
    // }
  }, [currentStep]);


  return (
    <div className={styles.parent__container}>
      <div id="cart-wrapper" className={styles.cart_wrapper}>
        <Stepper currentStep={currentStep} setCurrentStep={setCurrentStep} />
        <div
          ref={stepsWrapperRef}
          id="steps-wrapper"
          className={styles.steps_wrapper}
        >
          <Tests />
          <Patients
            currentStep={currentStep}
            cartErrorMessage={cartErrorMessage}
            setCartErrorMessage={setCartErrorMessage}
            showAlertModal={showAlertModal}
            setShowAlertModal={setShowAlertModal}
          />
          <AddressAndSlot
            currentStep={currentStep}
            cartErrorMessage={cartErrorMessage}
            setCartErrorMessage={setCartErrorMessage} //not needed
            showAlertModal={showAlertModal}
            setShowAlertModal={setShowAlertModal} //not needed
            message={message}
          />
          <Payment
            currentStep={currentStep}
            setCartErrorMessage={setCartErrorMessage}
            paymentMode={paymentMode}
            setPaymentMode={setPaymentMode}
          />
        </div>
      </div>
      {deviceType === "mobile" ? (
        currentStep !== 3 && currentStep !== -1 ? (
          <NextButton
            currentStep={currentStep}
            cartErrorMessage={cartErrorMessage}
            setCartErrorMessage={setCartErrorMessage}
            setShowAlertModal={setShowAlertModal}
            message={message}
            setMessage={setMessage}
          />
        ) : (
          <ConfirmOrder paymentMode={paymentMode} />
        )
      ) : (
        <div className={styles.desktopRightSide}>
          <PriceDetails
            currentStep={currentStep}
            setShowAlertModal={setShowAlertModal}
          />
          {currentStep !== 3 ? (
            <NextButton
              currentStep={currentStep}
              cartErrorMessage={cartErrorMessage}
              setCartErrorMessage={setCartErrorMessage}
              setShowAlertModal={setShowAlertModal}
            setMessage={setMessage}
            />
          ) : (
            <ConfirmOrder paymentMode={paymentMode} />
          )}
          {showExit && <EditExitButton />}
        </div>
      )}
    </div>
  );
};

export default CartStepsCont;
