import React from "react"
import { useRouter } from "next/router"
import { useDispatch, useSelector } from "react-redux"
// import Image from "next/legacy/image";
import * as mobileUploadStyles from "./MobileUploadPrescription.module.css"
import MobilePrescriptionIcon from "../../../../assets/svg/mobile-prescription.svg"

import {
  selectloginSlider,
  setloginSliderstate,
  selectVerifySlider,
  selectOnCloseDisableLoginSlider
} from "../../../../src/slice/LoginPageSlice";

const MobileUploadPrescription = () => {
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
          : router.push('/uploadprescription')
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
      <div className={mobileUploadStyles.uploadPrescriptionDiv}>
        {/* <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/38d924c4-0719-48aa-86cb-14c328bd9236.svg"
          width="38px"
        /> */}
        <MobilePrescriptionIcon className={mobileUploadStyles.prescriptionIcon} />
        <div className={mobileUploadStyles.detailsFlex}>
          <span className={mobileUploadStyles.uploadPresTxt}>
            Upload Prescription
          </span>
          <span className={mobileUploadStyles.uploadPresTxtSub}>choose from 3600+ health test</span>
        </div>
        <span
          className={mobileUploadStyles.uploadButton}
          onClick={handlePrescriptionClick}
        >
          Upload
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
  )
}

export default MobileUploadPrescription;
