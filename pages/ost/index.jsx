import React, { useState, useEffect, useRef } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import { connect } from 'react-redux'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from "react-redux";
import { unwrapResult } from "@reduxjs/toolkit";
import { postHivmarker, putHivMarker, getHivFilledAlready, getBookingDetails } from '../../src/slice/CartPageSlice';
import Navigator from '../../components/Cart/Navigator';
import * as styles from "./biomarker.module.css"

export const index = (props) => {

    const [dateCounseller, setdateCounseller] = useState();
    const [editableForm, setEditableForm] = useState(true)
    const [alreadyFilledId, setAlreadyFilledId] = useState('')
    const [attachmentOneName, setAttachmentOneName] = useState("Click to upload Aadhar card photo")
    const [bookingId, setbookingId] = useState(null);
    const [addtionalMemberId, setAddtionalMemberId] = useState(null)
    const [hashId, sethashId] = useState('')
    const [Error, setError] = useState({
        'phoneError': null,
        'patientPhoneError': null,
        'aadharError': null,
        'refdoctornameError': null,
        'counsellornameError': null
    })
    const [localState, setLocalState] = useState({
        'ref_doctor_name': '',
        'ref_doctor_phone': '',
        'counselling_date': '',
        'counsellor_name': '',
        'adhaar_number': '',
        'adhaar_card': '',
        'report_can_be_seen_by': [],
    })

    const router = useRouter()
    const dispatch = useDispatch()


    const getPrefilled = async (data) => {
        const resp = await dispatch(getHivFilledAlready(data))
        const respData = await unwrapResult(resp)
        const respbook = await dispatch(getBookingDetails(data))
        const respBokingData = await unwrapResult(respbook)
        sethashId(data?.hashId)
  
        if (data?.add_member) {
            setAddtionalMemberId(respBokingData?.pk)
        } else {
            setbookingId(respBokingData?.pk)
        }

        if (respData && respData?.id) {
            setAlreadyFilledId(respData?.id)
            setLocalState({
                ...localState,
                'ref_doctor_name': respData?.ref_doctor_name,
                'ref_doctor_phone': respData?.ref_doctor_phone,
                'counsellor_name': respData?.counsellor_name,
                'adhaar_number': respData?.adhaar_number,
                'report_can_be_seen_by': respData?.report_can_be_seen_by,
            })
        }
        if (respData?.detail) {
            setEditableForm(false)
        } else if (respData?.booking?.report_status == 'consolidate' || respData?.booking?.report_status == 'partial') {
            setEditableForm(false)
        } else {
            setEditableForm(true)
        }

    }


    useEffect(() => {
        if (router?.query?.bb) {

            const data = {
                add_member: false,
                'hashId': router?.query?.bb
            }
            getPrefilled(data)

        }
        if (router?.query?.a_b) {

            const data = {
                add_member: true,
                'hashId': router?.query?.a_b
            }
            getPrefilled(data)
        }

    }, [router?.query])

    useEffect(() => {

    }, [])


    const validators = (name, value) => {

        const phnoRegex = /^[0]?[56789]\d{9}$/;
        if (name == 'ref_doctor_phone') {
            if (!phnoRegex.test(value)) {
                setError({ ...Error, ['phoneError']: 'Invalid phone number' })
            } else {
                setError({ ...Error, ['phoneError']: null })
            }
        }
        if (name == 'patient_phone_number') {
            if (!phnoRegex.test(value)) {
                setError({ ...Error, ['patientPhoneError']: 'Invalid patient number' })
            } else {
                setError({ ...Error, ['patientPhoneError']: null })
            }
        }
        if (name == 'adhaar_number') {
            const aadharRegex = /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/
            if (value.trim() == '') {
                if (value?.length > 0) {
                    setError({ ...Error, 'aadharError': 'Cannot accept space only' })
                }
                setError({ ...Error, 'aadharError': `Aadhaar number field is empty please fill` })
            } else if (!aadharRegex.test(value)) {
                setError({ ...Error, 'aadharError': `Aadhaar number is not valid` })
            } else if (aadharRegex.test(value)) {
                setError({ ...Error, 'aadharError': null })
            }
        }
        if (name == 'ref_doctor_name') {
            const nameReg = /^\S[a-z\sA-Z]{0,50}$/
            if (value.trim() == '') {
                if (value?.length > 0) {
                    setError({ ...Error, 'refdoctornameError': 'Ref doctor name cannot accept space only' })
                }
                setError({ ...Error, 'refdoctornameError': `Ref doctor name field is empty please fill` })
            } else if (!nameReg.test(value)) {
                setError({ ...Error, 'refdoctornameError': `Ref doctor name field contains invalid characters` })
            } else if (nameReg.test(value)) {
                setError({ ...Error, 'refdoctornameError': null })
            }

        }
        if (name == 'counsellor_name') {
            const nameReg = /^\S[a-z\sA-Z]{0,50}$/
            if (value.trim() == '') {
                if (value?.length > 0) {
                    setError({ ...Error, 'counsellornameError': ' counsellor name cannot accept space only' })
                }
                setError({ ...Error, 'counsellornameError': `counsellor name field is empty please fill` })
            } else if (!nameReg.test(value)) {
                setError({ ...Error, 'counsellornameError': `counsellor name field contains invalid characters` })
            } else if (nameReg.test(value)) {
                setError({ ...Error, 'counsellornameError': null })
            }

        }
    }



    const handleChange = (e) => {
        const { name, value } = e.target
        validators(name, value)
        setLocalState({
            ...localState,
            [name]: value
        })
    }

    const handleMulitpleSelectDropDownList = (e) => {
        const { name, value } = e.target
        if (localState.report_can_be_seen_by.includes(value)) {
            setLocalState({
                ...localState,
                [name]: localState.report_can_be_seen_by.filter((item) => item !== value)
            })
        } else {
            setLocalState({
                ...localState,
                [name]: [...localState.report_can_be_seen_by, value]
            })
        }
    }

    const appendNewObject = (body, key, value) => {
        body[key] = value
    }

    const convertBase64 = (file, errorfunc) => {
        return new Promise((resolve, reject) => {
            const fileReader = new FileReader();
            if (file) {
                fileReader.readAsDataURL(file)
                fileReader.onload = () => {
                    resolve(fileReader?.result);
                }
            } else {
                errorfunc('No file selected')
                reject('');
            }
            fileReader.onerror = (error) => {
                reject(error);
            }
        })
    }



    const handleSubmit = async () => {

        const data = {
            body: {
                ...localState,
            },
        }

        if (addtionalMemberId) {
            appendNewObject(data?.body, 'add_member_booking', addtionalMemberId)
            appendNewObject(data?.body, 'add_booking_id', hashId)
        }
        if (bookingId) {
            appendNewObject(data?.body, 'booking', bookingId)
            appendNewObject(data?.body, 'booking_id', hashId)
        }

        if (localState.ref_doctor_name.trim() == '') {
            alert('Please enter doctor name')
        } else if (localState.ref_doctor_phone.trim() == '' || Error.phoneError) {
            alert('Please enter valid doctor mobile number')
        } else if (localState?.adhaar_number.trim() == '') {
            alert(`Aadhaar number is mandatory`)
        } else if (localState?.counsellor_name.trim() == '') {
            alert(`counsellor name is mandatory`)
        } else if (Error?.aadharError) {
            alert(`${Error?.aadharError}`)
        } else if (Error?.refdoctornameError) {
            alert(`${Error?.refdoctornameError}`)
        } else if (Error?.counsellornameError) {
            alert(`${Error?.counsellornameError}`)
        }  else if (localState?.counselling_date == 'Invalid date' || localState?.counselling_date == '' ) {
            alert(`Please provide a valid counselling date`)
        } else if (localState.adhaar_card == '' || attachmentOneName == 'No file selected') {
            alert('Please upload aadhaar card image')
        } else {
            if (alreadyFilledId && alreadyFilledId !== '') {
                appendNewObject(data, 'id', alreadyFilledId)
                await dispatch(putHivMarker(data))
                alert("Successfully uploaded")
            } else {
                await dispatch(postHivmarker(data))
                alert("Successfully uploaded")
            }
            setLocalState({
                'ref_doctor_name': '',
                'ref_doctor_phone': '',
                'counselling_date': '',
                'counsellor_name': '',
                'adhaar_number': '',
                'adhaar_card': '',
                'report_can_be_seen_by': [],
            })
            setAttachmentOneName('Click to upload Aadhar card photo')
            window.document.getElementById("upload").value = ""
        }
    }

    return (
        !editableForm ? <div style={{ fontSize: '20px', justifyContent: 'center', alignItems: 'center', height: '100%' }}> <div>Sorry, you are not allowed to fill or update this form anymore ....</div></div> :
            <>
                <div className={`${styles.bioMarker} boxShadow  my-4`}>
                    <Navigator title="HIV CONSENT FORM" />
                    <div className='p-1'>
                        <div className='d_flex flex_colmn'>
                            <div className='my-1'>
                                <p className='normal_text text_dark'>Ref. Doctor Name </p>
                                <input
                                    className='w-100 inputDiv p-1 border'
                                    name='ref_doctor_name'
                                    placeholder='Enter Doctor Name'
                                    value={localState?.ref_doctor_name}
                                    onChange={handleChange} />
                            </div>
                            <div className='my-1'>

                                <p className='normal_text text_dark'>Ref. Doctor Mobile Number</p>
                                <input
                                    className='w-100 inputDiv p-1 border'
                                    placeholder='Enter Doctor Mobile Number'
                                    value={localState?.ref_doctor_phone}
                                    name='ref_doctor_phone'
                                    onChange={handleChange} />
                            </div>
                            <div className='my-1'>

                                <p className='normal_text text_dark'>Counsellor Name</p>
                                <input
                                    className='w-100 inputDiv p-1 border'
                                    placeholder='Counsellor Name'
                                    value={localState?.counsellor_name}
                                    name='counsellor_name'
                                    onChange={handleChange} />
                            </div>
                            <div className='my-1'>

                                <p className='normal_text text_dark'>Customer Aadhaar Number</p>
                                <input
                                    className='w-100 inputDiv p-1 border'
                                    placeholder='Aadhaar Number'
                                    value={localState?.adhaar_number}
                                    name='adhaar_number'
                                    onChange={handleChange} />
                            </div>
                            <label style={{ fontSize: "1.9rem", color: "red" }}>
                                {attachmentOneName}
                                <input
                                    type="file"
                                    hidden
                                    id="upload"
                                    style={{ border: "none" }}
                                    placeholder={attachmentOneName}
                                    onChange={async (e) => {
                                        var myTruncatedString =
                                            e.target?.files[0]?.name?.substring(0, 10) + e.target?.files[0]?.type;
                                        setAttachmentOneName(myTruncatedString);
                                        const baseFile = await convertBase64(e.target.files[0], setAttachmentOneName)

                                        setLocalState({ ...localState, 'adhaar_card': baseFile })
                                    }}
                                />
                            </label>
                            <br />
                            <p className='normal_text text_dark'>Counselling Date*</p>
                            <div className='w-100'>
                                <DatePicker
                                    className='w-100 inputDiv p-1 border'
                                    selected={dateCounseller}
                                    onChange={(date) => { 
                                        setdateCounseller(date),
                                        setLocalState({
                                            ...localState,
                                            'counselling_date': moment(date).format('YYYY-MM-DD')
                                        })}} />
                            </div>
                            <div className='p-1 normal_text'>
                                <p className='font_2ren'>Report Can Be Seen By</p>

                                <div className='normal_text d_flex d_JSB'>
                                    <div className='d_flex d_AIC'>
                                        <p>Self</p>
                                        <input className='mx-1' name='report_can_be_seen_by' value='self' type="checkbox" checked={localState.report_can_be_seen_by.includes('self')} onClick={handleMulitpleSelectDropDownList} />
                                    </div>

                                    <div className='d_flex d_AIC'>
                                        <p>Ref. Doctor</p>
                                        <input className='mx-1' name='report_can_be_seen_by' value='refdoctor' type="checkbox" checked={localState.report_can_be_seen_by.includes('refdoctor')} onClick={handleMulitpleSelectDropDownList} />

                                    </div>

                                    <div className='d_flex d_AIC' >
                                        <p>Ref. Agency</p>
                                        <input className='mx-1' name='report_can_be_seen_by' value='refagency' type="checkbox" checked={localState.report_can_be_seen_by.includes('refagency')} onClick={handleMulitpleSelectDropDownList} />

                                    </div>
                                    <div className='d_flex d_AIC'>
                                        <p>Relative</p>
                                        <input className='mx-1' name='report_can_be_seen_by' value='relative' type="checkbox" checked={localState.report_can_be_seen_by.includes('relative')} onClick={handleMulitpleSelectDropDownList} />

                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='p-1 '>
                        <button className='btn btn_blue text_white w-100 font_2ren' onClick={handleSubmit}>Submit</button>
                    </div>

                </div>
            </>


    )
}

const mapStateToProps = (state) => ({

})

export default connect(mapStateToProps)(index)