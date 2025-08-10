import React, { useState } from 'react'
import * as styles from './Login.module.css'
import flag from '../../pages/assets/login/flag.png'
import OtpInput from 'react-otp-input'
import Image from 'next/legacy/image'
import { useRouter } from 'next/router'
import {
  setloginSliderstate,
  setVerifyOtpSliderstate,
  selectOnCloseDisableLoginSlider,
  selectVerifySlider,
  selectOtpState,
  getOtpLP,
  loginSuccess,
} from '../../src/slice/LoginPageSlice'
import { unwrapResult } from '@reduxjs/toolkit'
import { useSelector, useDispatch } from 'react-redux'
import NumberFormat from 'react-number-format'
import { verifyUserNumberOnBlur } from "../../components/formValidateFunctions"
function 
BookLpTest({btnText}) {
  const onCloseLoginSliderDeactive = useSelector(
    selectOnCloseDisableLoginSlider,
  )
  const [numberError, setNumberError] = useState("")
  const verifySlider = useSelector(selectVerifySlider)
  const dispatch = useDispatch()
  const [phoneNumber, setPhoneNumber] = useState('')
  const [phoneError, setPhoneEror] = useState("");
  const [otpError, setOtpError] = useState('')
  const [otp, setotp] = useState('')
  const [BookingSuccess, setBookingSuccess] = useState(false)
  const otpResponse = useSelector(selectOtpState)
  const [popUpTimeout, setPopUpTimeout] =useState(60000);
  const router = useRouter();
  var url = ''
  if (typeof window !== 'undefined' && window) {
    url = `https://redcliffelabs.com${router.asPath}`
  }


  const handleLoginPage = async () => {

    if(phoneNumber ==""){
      setNumberError("Enter a Valid Number")
    }else{
      const body = {
        optin: true,
        name: '',
        phone_number: phoneNumber,
        source: 'Ecommerce',
        city: '',
        url,
      }
      const data = await dispatch(getOtpLP(body))
      setNumberError("")
      const result = unwrapResult(data)
      setPhoneNumber(result?.phone_number)
      if (result?.phone_number) {
        dispatch(setloginSliderstate(false))
        dispatch(setVerifyOtpSliderstate(true))
      }
    }
 
  }
  // const handlePhoneNumber = (num) => {
  //   let phoneno = /^\d{10}$/;

  //   if (!num.match(phoneno) || parseInt(phoneNumber[0]) < 6) {
  //     setPhoneEror("Enter a valid number");
  //   } else {
  //     setPhoneEror("");
  //   }
  //   setPhoneNumber(num)
  // }
  const handleOptChange = (data) => {
    setOtpError('')
    setotp(data)
  }
  const handleContinue = async () => {

    const data = {
      phoneNumber : otpResponse.phone_number,
      otp
    }

    const loginResponse = await dispatch(loginSuccess(data))
    const dataLogin = unwrapResult(loginResponse)
    const userData = dataLogin?.user ?? null
    if (dataLogin?.user) {
      setotp('')
      setBookingSuccess(true)
      setTimeout(() => {
        setOtpError('')
      }, 2000)
    } else {
      setOtpError('Invalid OTP')
    }
  }
  const handlePhoneNumber = (num, formattedValue) => {

    setPhoneNumber(num);
    setNumberError("")

  };
  const handlePhoneValidationOnBlur = () => {
    verifyUserNumberOnBlur(phoneNumber, setNumberError, "withoutPrefix");
  }
  return (
    <div className={`${styles.LoginDiv} `}>
      <div className="mx_auto w-100 ">
        {!verifySlider ? (
          <div className="normal_text" id="LpForm" onClick={()=>setPopUpTimeout("600000")}>
            <div className="login-step1">
              <h4 style={{ fontSize: '2rem', color: '#093462' }}>
                Book Test Via OTP
              </h4>
              <div
                className={`${styles.login_inputDiv} d_flex font_bold    d_AIC`}
              >
                <span className="font_bold">
                  <Image width={18} height={12} src={flag} alt="flag" />
                  &nbsp; +91 |
                </span>
                <NumberFormat
                id="zn19vtwW13"
                  placeholder="Your Phone Number"
                  className={styles.loginInput}
                  value={phoneNumber}
                  onValueChange={(values) => {
                    const { formattedValue, value } = values
                    handlePhoneNumber(value,formattedValue)
                  }}
                  onBlur={handlePhoneValidationOnBlur}
                  format="### ### ####"
                />
              </div>
              {/* <FieldError text={phoneError}/> */}
              <p className="error">{numberError}</p>
              <button
               id="LpTop"
               disabled={numberError !==""}
                onClick={handleLoginPage}
                className="bg__red btn w-100 my-2 font_2ren text_white"
              >
                {/* Request OTP */}
                {btnText ? btnText : "Request OTP" }
              </button>
            </div>
          </div>
        ) : null}
        {verifySlider && !BookingSuccess? (
          <div className="login-step2 my-2">
            <h4 style={{ fontSize: '2rem', color: '#093462' }}>Enter OTP</h4>
            <p className={`${styles.numberWidth} my-1 normal_text`}>
              Please enter 6-digit OTP
            </p>
            <div className="my-3">
              <h4 className="font_bold text_dark my-1">OTP</h4>
              <div>
                <OtpInput
                  isInputNum={true}
                  value={otp}
                  containerStyle="d_flex d_JSB"
                  numInputs={6}
                  inputStyle={`${styles.otpInput} normal_text ${
                    otpError == '' ? '' : 'border-red'
                  }`}
                  onChange={handleOptChange}
                />
              </div>
              <p className="error my-1 font_1-2ren">{otpError}</p>
            </div>
            {otpError == '' ? null : (
              <span className="otpError">{otpError}</span>
            )}
            <button
             id="LpTop"
              onClick={handleContinue}
              className="bg__red btn w-100 my-2 font_2ren text_white"
            >
              Submit
            </button>
          </div>
        ) : null}
        {BookingSuccess ? (
          <span className="success" style={{ fontSize: '3rem', width: '100%' }}>
            {' '}
            Booking Confirmed
          </span>
        ) : null}
      </div>
    </div>
  )
}

export default BookLpTest
