import React from "react";
import { useSelector, useDispatch } from "react-redux";
import PrescriptionIcon from "../../../../assets/svg/prescription.svg";
import { useRouter } from "next/router";
import * as prescriptionStyles from "./UploadPrescription.module.css";

import {
  selectloginSlider,
  setloginSliderstate,
  selectVerifySlider,
  selectOnCloseDisableLoginSlider
} from "../../../../src/slice/LoginPageSlice";


const UploadPrescription = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const onCloseLoginSliderDeactive = useSelector(selectOnCloseDisableLoginSlider);

  const handlePrescriptionClick = () => {
    try {
      const userDetails = JSON.parse(localStorage.getItem("user"));
      const token = userDetails && userDetails?.token;
      if (token) {
        router.pathname.includes("/imaging")
          ? router.push('/imaging/uploadprescription')
          : router.push('/uploadprescription');
      } else {
        dispatch(setloginSliderstate(true));
      }
    }
    catch {
      // console.log("Error")
    }
  };

  return (
    <>
      <div className={`${prescriptionStyles.container}`} onClick={handlePrescriptionClick}>
        <span className={prescriptionStyles.content}>
          <PrescriptionIcon className={prescriptionStyles.presIcon} />
          &nbsp; Upload Prescription
        </span>
      </div>
      {/* <Drawer
        anchor="right"
        open={loginSlider}
        onClose={() => {
          if (onCloseLoginSliderDeactive) {

          } else {
            dispatch(setloginSliderstate(false));
          }
        }}
      >
        <Login />
      </Drawer> */}
      {/* <Drawer
        anchor="right"
        open={verifySlider}
        onClose={() => dispatch(setVerifyOtpSliderstate(false))}
      >
        <VerifyOtp />
      </Drawer> */}
    </>
  );
};

export default UploadPrescription;
