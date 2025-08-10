import React, { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { unwrapResult } from "@reduxjs/toolkit";
import {
  postBiomarker,
  getBiomarkerFilledAlready,
  putBiomarker,
  getBookingDetails,
} from "../../src/slice/CartPageSlice";
import Navigator from "../../components/Cart/Navigator";
import * as styles from "./biomarker.module.css";

export const index = (props) => {
  const [dob, setdob] = useState(null);
  const [isDateSelected, setIsDateSelected] = useState(false);
  const [donordob, setDonordob] = useState(new Date());
  const [extractionDate, setExtractionDate] = useState(new Date());
  const [tranferDate, setTranferDate] = useState(new Date());
  const [lmp, setlmp] = useState(new Date());
  const [lastInTake, setlastInTake] = useState(new Date());
  const [bleedingDate, setbleedingDate] = useState(new Date());
  const [dateUsg, setdateUsg] = useState(new Date());
  const [editableForm, setEditableForm] = useState(true);
  const [alreadyFilledId, setAlreadyFilledId] = useState("");
  const [attachmentOneName, setAttachmentOneName] = useState(
    "Click to upload Ultrasound Report Image 1*"
  );
  const [attachmentTwoName, setAttachmentTwoName] = useState(
    "Click to upload Ultrasound Report Image 2"
  );
  const [attachmentThreeName, setAttachmentThreeName] = useState(
    "Click to upload Prescription/Medical History"
  );
  const [hash, setHash] = useState(null);
  const [bookingId, setbookingId] = useState(null);
  const [addtionalMemberId, setAddtionalMemberId] = useState(null);
  const [firstTrimester, setfirstTrimester] = useState(true);
  const [perviousListDisplay, setperviousListDisplay] = useState(false);
  const [Error, setError] = useState({
    phoneError: null,
    patientPhoneError: null,
    doctornameError: null,
  });

  const [localState, setLocalState] = useState({
    patient_phone_number: "",
    height: "",
    weight: "",
    doctor_name: "",
    doctor_mobile_number: "",
    parity: "",
    number_of_children: "",
    nature_of_conception: "",
    procedure_type: "",
    assisted_reproduction: "",
    present_pregenancy: "",
    prev_baby: false,
    family_history: false,
    diabetes_mellitus: false,
    insulin_treatment: false,
    hog_dosage: false,
    bleeding_spotting: false,
    CRL: "",
    NT: "",
    BPD: "",
    AC: "",
    NB: "",
    HC: "",
    BPD_sec: "",
    AC_sec: "",
    NB_sec: "",
    HC_sec: "",
    attachment_one: "",
    attachment_two: "",
    attachment_three: "",
    previous_history: [],
  });

  const router = useRouter();
  const dispatch = useDispatch();
  const ref = useRef(null);
  const FormCode = [
    "BC462",
    "BC448",
    "RGFTS-005",
    "RGFTS-004",
    "RGFTS-003",
    "RGFTS-002",
    "RGFTS-001",
    "BC138",
    "BC137",
  ];
  const previousHistory = [
    { id: 1, name: "Systematic Lupus Erythematosus" },
    { id: 2, name: "Chronic Hypertension" },
    { id: 3, name: "Antiphospholipid Syndrome" },
    { id: 4, name: "Smoking" },
  ];

  const getPrefilled = async (data, type) => {
    const resp = await dispatch(getBiomarkerFilledAlready(data));
    const respData = await unwrapResult(resp);

    const respAData = await dispatch(getBookingDetails(data));
    const respRawAData = await unwrapResult(respAData);
    setHash(data?.hashId);

    if (data?.add_member) {
      setAddtionalMemberId(respRawAData?.pk);
    } else {
      setbookingId(respRawAData?.pk);
    }

    if (respData && respData?.id) {
      setAlreadyFilledId(respData?.id);
    }
    if (respData?.detail) {
      setEditableForm(false);
    } else if (
      respData?.report_status == "consolidate" ||
      respData?.report_status == "partial"
    ) {
      setEditableForm(false);
    } else if (respData?.id) {
      setEditableForm(true);
      setLocalState({
        ...localState,
        patient_phone_number: respData?.patient_phone_number,
        height: respData?.height ?? "",
        weight: respData?.weight ?? "",
        doctor_name: respData?.clinician_name ?? "",
        mobile: respData?.doctor_mobile_number ?? "",
        number_of_children: respData?.number_of_children ?? "",
        present_pregenancy: respData?.present_pregenancy ?? "",
        prev_baby: respData?.prev_baby ?? "",
        family_history: respData?.family_history ?? "",
        diabetes_mellitus: respData?.diabetes_mellitus ?? "",
        previous_history: respData?.previous_history.split(",") ?? "",
        insulin_treatment: respData?.insulin_treatment,
        hog_dosage: respData?.hog_dosage ?? "",
        bleeding_spotting: respData?.bleeding_spotting ?? "",
        doctor_mobile_number: respData?.mobile ?? "",
        nature_of_conception: respData.natural
          ? "natural"
          : respData?.assisted
          ? "assisted"
          : "",
        procedure_type: respData?.procedure_type,
        assisted_reproduction: respData?.sself
          ? "sself"
          : respData?.donor
          ? "donor"
          : respData?.sperm
          ? "sperm"
          : "",
        parity: respData?.gravida
          ? "gravida"
          : respData?.para
          ? "para"
          : respData?.abortion
          ? "abortion"
          : respData?.live
          ? "live"
          : "",
      });
    } else if (respRawAData?.pk) {
      setEditableForm(true);
    } else {
      setEditableForm(false);
    }
  };

  useEffect(() => {
    if (router?.query?.c) {
      if (FormCode.includes(router?.query?.c)) {
        setfirstTrimester(false);
      } else {
        setfirstTrimester(true);
      }
    }
    if (router?.query?.bb) {
      const data = {
        add_member: false,
        booking_id: router?.query?.bb,
        hashId: router?.query?.bb,
      };
      getPrefilled(data, "booking_id");
    }
    if (router?.query?.a_b) {
      setAddtionalMemberId(router?.query?.a_b);
      const data = {
        add_member: true,
        add_booking_id: router?.query?.a_b,
        hashId: router?.query?.a_b,
      };
      getPrefilled(data, "add_booking_id");
    }
  }, [router?.query]);

  const handleClickDropDown = (e) => {
    if (ref.current && !ref.current.contains(e?.target)) {
      setperviousListDisplay(false);
    }
  };

  useEffect(() => {
    window?.document?.addEventListener("click", handleClickDropDown);
  }, []);

  const validators = (name, value) => {
    const phnoRegex = /^[0]?[56789]\d{9}$/;
    if (name == "doctor_mobile_number") {
      if (!phnoRegex.test(value)) {
        setError({ ...Error, ["phoneError"]: "Invalid phone number" });
      } else {
        setError({ ...Error, ["phoneError"]: null });
      }
    }
    if (name == "patient_phone_number") {
      if (!phnoRegex.test(value)) {
        setError({ ...Error, ["patientPhoneError"]: "Invalid patient number" });
      } else {
        setError({ ...Error, ["patientPhoneError"]: null });
      }
    }
    if (name == "doctor_name") {
      const nameReg = /^\S[a-z\sA-Z]{0,50}$/;
      if (value.trim() == "") {
        if (value?.length > 0) {
          setError({
            ...Error,
            doctornameError: " doctor name cannot accept space only",
          });
        }
        setError({
          ...Error,
          doctornameError: `doctor name field is empty please fill`,
        });
      } else if (!nameReg.test(value)) {
        setError({
          ...Error,
          doctornameError: `doctor name field contains invalid characters`,
        });
      } else if (nameReg.test(value)) {
        setError({ ...Error, doctornameError: null });
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    validators(name, value);
    setLocalState({
      ...localState,
      [name]: value,
    });
  };

  const handleMulitpleSelectDropDownList = (name, value) => {
    if (localState.previous_history.includes(value)) {
      setLocalState({
        ...localState,
        [name]: localState.previous_history.filter((item) => item !== value),
      });
    } else {
      setLocalState({
        ...localState,
        [name]: [...localState.previous_history, value],
      });
    }
  };

  const handleChangeSingleCheckbox = (e) => {
    const { name } = e.target;

    if (localState[name] == true) {
      setLocalState({
        ...localState,
        [name]: false,
      });
    } else if (localState[name] == false) {
      setLocalState({
        ...localState,
        [name]: true,
      });
    }
  };

  const handleDisplayPreviousHistory = () => {
    setperviousListDisplay(!perviousListDisplay);
  };

  const appendNewObject = (body, key, value) => {
    body[key] = value;
  };

  const convertBase64 = (file, errorfunc) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      if (file) {
        fileReader.readAsDataURL(file);
        fileReader.onload = () => {
          resolve(fileReader?.result);
        };
      } else {
        errorfunc("No file selected");
        reject("");
      }
      fileReader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const handleSubmit = async () => {
    const data = {
      body: {
        patient_phone_number: localState?.patient_phone_number,
        dob: moment(dob).format("YYYY-MM-DD"),
        height: localState?.height,
        weight: localState?.weight,
        lmp_date: moment(lmp).format("YYYY-MM-DD"),
        date_of_usg: moment(dateUsg).format("YYYY-MM-DD"),
        clinician_name: localState?.doctor_name,
        number_of_children: localState?.number_of_children,
        mobile: localState?.doctor_mobile_number,
        family_history: localState?.family_history,
        prev_baby: localState?.prev_baby,
        previous_history: localState?.previous_history?.join(","),
      },
    };
    const ultrasound_data_first_tri = [
      {
        type: "1st_trimester",
        crl: localState?.CRL,
        nt: localState?.NT,
        bpd: localState?.BPD,
        ac: localState?.AC,
        nb: localState?.NB,
        hc: localState?.HC,
      },
    ];

    const ultrasound_data_second_tri = [
      {
        ...ultrasound_data_first_tri[0],
      },
      {
        type: "2nd_trimester",
        bpd: localState?.BPD_sec,
        fl: localState?.AC_sec,
        hc: localState?.NB_sec,
        ac: localState?.HC_sec,
      },
    ];
    if (addtionalMemberId) {
      appendNewObject(data?.body, "add_member_booking", addtionalMemberId);
      appendNewObject(data?.body, "add_booking_id", hash);
    }
    if (bookingId) {
      appendNewObject(data?.body, "booking", bookingId);
      appendNewObject(data?.body, "booking_id", hash);
    }
    if (firstTrimester) {
      appendNewObject(data?.body, "ultrasound_data", ultrasound_data_first_tri);
    } else {
      appendNewObject(
        data?.body,
        "ultrasound_data",
        ultrasound_data_second_tri
      );
    }
    if (localState?.procedure_type !== "") {
      appendNewObject(data?.body, "procedure_type", localState?.procedure_type);
    }
    if (localState?.parity !== "") {
      appendNewObject(data?.body, localState?.parity, true);
    }
    if (localState?.nature_of_conception !== "") {
      appendNewObject(data?.body, localState?.nature_of_conception, true);
    }
    if (localState?.present_pregenancy !== "") {
      appendNewObject(
        data?.body,
        "present_pregenancy",
        localState?.present_pregenancy
      );
    }
    if (localState?.assisted_reproduction !== "") {
      appendNewObject(data?.body, localState?.assisted_reproduction, true);
    }
    if (localState?.attachment_one !== "") {
      appendNewObject(data?.body, "attachment_one", localState?.attachment_one);
    }
    if (localState?.attachment_two !== "") {
      appendNewObject(data?.body, "attachment_two", localState?.attachment_two);
    }
    if (localState?.attachment_three !== "") {
      appendNewObject(
        data?.body,
        "attachment_three",
        localState?.attachment_three
      );
    }
    if (localState?.insulin_treatment !== "") {
      appendNewObject(
        data?.body,
        "insulin_treatment",
        localState?.insulin_treatment
      );
    }
    if (localState?.hog_dosage !== "") {
      appendNewObject(data?.body, "hog_dosage", localState?.hog_dosage);
    }
    if (lastInTake) {
      appendNewObject(
        data?.body,
        "hog_last_date",
        moment(lastInTake).format("YYYY-MM-DD")
      );
    }
    if (bleedingDate) {
      appendNewObject(
        data?.body,
        "bleeding_date",
        moment(bleedingDate).format("YYYY-MM-DD")
      );
    }
    if (localState?.diabetes_mellitus !== "") {
      appendNewObject(
        data?.body,
        "diabetes_mellitus",
        localState?.diabetes_mellitus
      );
    }
    if (localState?.bleeding_spotting !== "") {
      appendNewObject(
        data?.body,
        "bleeding_spotting",
        localState?.bleeding_spotting
      );
    }
    if (donordob) {
      appendNewObject(
        data?.body,
        "donor_dob",
        moment(donordob).format("YYYY-MM-DD")
      );
    }
    if (extractionDate) {
      appendNewObject(
        data?.body,
        "extraction_egg_date",
        moment(extractionDate).format("YYYY-MM-DD")
      );
    }
    if (tranferDate) {
      appendNewObject(
        data?.body,
        "transfer_egg_date",
        moment(tranferDate).format("YYYY-MM-DD")
      );
    }

    if (localState.height.trim() == "") {
      alert("Please enter height");
    } else if (localState.weight.trim() == "") {
      alert("Please enter weight");
    } else if (localState.doctor_name.trim() == "") {
      alert("Please enter doctor name");
    } else if (
      localState.doctor_mobile_number.trim() == "" ||
      Error.phoneError
    ) {
      alert("Please enter valid doctor mobile number");
    } else if (
      localState.patient_phone_number.trim() == "" ||
      Error.patientPhoneError
    ) {
      alert("Please enter valid patient mobile number");
    } else if (
      localState.nature_of_conception == "assisted" &&
      localState.procedure_type == ""
    ) {
      alert("Please select procedure type");
    } else if (localState.present_pregenancy == "") {
      alert("Please select present pregenancy");
    } else if (
      localState.attachment_one == "" ||
      attachmentOneName == "No file selected"
    ) {
      alert("Please upload Ultrasound Report");
    } else {
      if (alreadyFilledId && alreadyFilledId !== "") {
        appendNewObject(data, "id", alreadyFilledId);
        await dispatch(putBiomarker(data));
      } else {
        await dispatch(postBiomarker(data));
      }
      setLocalState({
        height: "",
        weight: "",
        doctor_name: "",
        doctor_mobile_number: "",
        parity: "",
        number_of_children: "",
        nature_of_conception: "",
        procedure_type: "",
        assisted_reproduction: "",
        present_pregenancy: "",
        prev_baby: false,
        family_history: false,
        diabetes_mellitus: false,
        insulin_treatment: false,
        hog_dosage: false,
        bleeding_spotting: false,
        CRL: "",
        NT: "",
        BPD: "",
        AC: "",
        NB: "",
        HC: "",
        BPD_sec: "",
        AC_sec: "",
        NB_sec: "",
        HC_sec: "",
        attachment_one: "",
        attachment_two: "",
        attachment_three: "",
        previous_history: [],
        patient_phone_number: "",
      });
      window.document.getElementById("upload_one").value = "";
      window.document.getElementById("upload_two").value = "";
      window.document.getElementById("upload_three").value = "";
      setAttachmentOneName("Click to upload Ultrasound Report Image 1");
      setAttachmentTwoName("Click to upload Ultrasound Report Image 2");
      setAttachmentThreeName("Upload Prescription/Medical History");
    }

    if (isDateSelected || dob?.length < 1 || dob == null) {
      // Display an error or prompt the user to select a date
      window.alert("Please select a DOB");
    }
  };

  return !editableForm ? (
    <div
      style={{
        fontSize: "20px",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      {" "}
      <div>
        Sorry, you are not allowed to fill or update this form anymore ....
      </div>
    </div>
  ) : (
    <>
      <div className={`${styles.bioMarker} boxShadow  my-4`}>
        <Navigator title="PATIENT DETAILS" />
        <div className="p-1">
          <p className="normal_text text_dark">Patient Date of Birth</p>
          <div className="w-100">
            <DatePicker
              className="w-100 inputDiv p-1 border"
              selected={dob}
              onChange={(date) => {
                setdob(date);
                setIsDateSelected(true);
              }}
              required={true}
            />
          </div>
          <div className="d_flex flex_colmn">
            <div className="my-1">
              <p className="normal_text text_dark">Height (ft/inches)*</p>
              <input
                className="w-100 inputDiv p-1 border"
                name="height"
                value={localState.height}
                onChange={handleChange}
              />
            </div>
            <div className="my-1">
              <p className="normal_text text_dark">Weight (in KG)*</p>
              <input
                className="w-100 inputDiv p-1 border"
                value={localState.weight}
                name="weight"
                onChange={handleChange}
              />
            </div>
            <div className="my-1">
              <p className="normal_text text_dark">Patient Mobile Number*</p>
              <input
                className="w-100 inputDiv p-1 border"
                value={localState.patient_phone_number}
                name="patient_phone_number"
                onChange={handleChange}
              />
            </div>
            <div ref={ref} className="my-1">
              <p className="normal_text text_dark">
                Previous medical history ( if any )
              </p>
              <input
                placeholder="Select Diseases"
                className="w-100 inputDiv p-1 border"
                value={localState.previous_history.join(" | ")}
                onClick={handleDisplayPreviousHistory}
              />
              <div>
                {perviousListDisplay &&
                  previousHistory.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className={styles.selectDiseases}
                        onClick={() => {
                          handleMulitpleSelectDropDownList(
                            "previous_history",
                            item?.name
                          );
                        }}
                      >
                        <input
                          className={styles.selectDiseasesinput1}
                          disabled
                          id={item?.name}
                          key={item.id}
                          value={item?.name}
                        />
                        <input
                          className={styles.selectDiseasesinput2}
                          checked={localState.previous_history.includes(
                            item?.name
                          )}
                          type="checkbox"
                        />
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="p-1">
              <div className="d_flex d_JSB">
                <div className="d_flex">
                  <p className="normal_text">Diabetes Mellitus</p>
                  <input
                    className="mx-1"
                    name="diabetes_mellitus"
                    type="radio"
                    checked={localState?.diabetes_mellitus == true}
                    onClick={handleChangeSingleCheckbox}
                  />
                </div>
                {localState.diabetes_mellitus == true ? (
                  <div className="d_flex">
                    <p className="normal_text">Insulin treatment for IDDM</p>
                    <input
                      className="mx-1"
                      name="insulin_treatment"
                      type="radio"
                      checked={localState?.insulin_treatment == true}
                      onClick={handleChangeSingleCheckbox}
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div className="p-1">
              <div className="d_flex d_JSB">
                <div className="d_flex">
                  <p className="normal_text">HOG Dosage</p>
                  <input
                    className="mx-1"
                    name="hog_dosage"
                    type="radio"
                    checked={localState?.hog_dosage == true}
                    onClick={handleChangeSingleCheckbox}
                  />
                </div>
                {localState?.hog_dosage == true ? (
                  <div className="d_flex">
                    <p className="normal_text">Last Intake</p>
                    <DatePicker
                      className="inputDiv w_47 p-1 border"
                      selected={lastInTake}
                      onChange={(date) => {
                        setlastInTake(date);
                      }}
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div className="p-1">
              <div className="d_flex d_JSB">
                <div className="d_flex">
                  <p className="normal_text">
                    Bleeding/Spotting (Last 2 weeek)
                  </p>
                  <input
                    className="mx-1"
                    name="bleeding_spotting"
                    type="radio"
                    checked={localState?.bleeding_spotting == true}
                    onClick={handleChangeSingleCheckbox}
                  />
                </div>
                {localState?.bleeding_spotting == true ? (
                  <div className="d_flex">
                    <p className="normal_text">Provide Date</p>
                    <DatePicker
                      className="inputDiv w_47 p-1 border"
                      selected={bleedingDate}
                      onChange={(date) => {
                        setbleedingDate(date);
                      }}
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <Navigator title="CLINICAL DETAILS" />
        <div className="d_flex p-1 my-1">
          <div className="w-100">
            <p className="normal_text text_dark">Doctor Name*</p>
            <input
              value={localState?.doctor_name}
              name="doctor_name"
              className="w-100 inputDiv p-1 border"
              onChange={handleChange}
            />

            <p className="normal_text text_dark">Doctor Mobile Number</p>
            <input
              value={localState.doctor_mobile_number}
              name="doctor_mobile_number"
              className="w-100 inputDiv p-1 border"
              onChange={handleChange}
            />
          </div>
        </div>
        <Navigator title="PREGNANCY HISTORY DETAILS" />

        <div className="p-1 normal_text">
          <p className="font_2ren">Parity</p>

          <div className="normal_text d_flex d_JSB">
            <div className="d_flex d_AIC">
              <p>gravida</p>
              <input
                className="mx-1"
                name="parity"
                value="gravida"
                type="radio"
                checked={localState.parity == "gravida"}
                onChange={handleChange}
              />
            </div>

            <div className="d_flex d_AIC">
              <p>para</p>
              <input
                className="mx-1"
                name="parity"
                value="para"
                type="radio"
                checked={localState.parity == "para"}
                onChange={handleChange}
              />
            </div>

            <div className="d_flex d_AIC">
              <p>abortion</p>
              <input
                className="mx-1"
                name="parity"
                value="abortion"
                type="radio"
                checked={localState.parity == "abortion"}
                onChange={handleChange}
              />
            </div>
            <div className="d_flex d_AIC">
              <p>live</p>
              <input
                className="mx-1"
                name="parity"
                value="live"
                type="radio"
                checked={localState.parity == "live"}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="d_flex p-1 d_JSB">
          <div className="w_47">
            <p className="normal_text text_dark">
              How many children do you have ?
            </p>
            <input
              className="inputDiv w_47 p-1 border"
              name="number_of_children"
              value={localState.number_of_children}
              onChange={handleChange}
            />
          </div>
          <div className="w_47">
            <p className="normal_text text_dark">
              LMP Last Menstrual Period Date
            </p>
            <DatePicker
              className="inputDiv w_47 p-1 border"
              selected={lmp}
              onChange={(date) => {
                setlmp(date);
              }}
            />
          </div>
        </div>
        <div className="p-1">
          <p className="font_2ren text_dark">Nature of Conception*</p>

          <div className="d_flex d_JSB">
            <div className="d_flex">
              <p className="normal_text">Natural</p>
              <input
                className="mx-1"
                name="nature_of_conception"
                value="natural"
                type="radio"
                checked={localState.nature_of_conception == "natural"}
                onChange={handleChange}
              />
            </div>
            <div className="d_flex">
              <p className="normal_text">Assisted</p>
              <input
                className="mx-1"
                name="nature_of_conception"
                value="assisted"
                type="radio"
                checked={localState.nature_of_conception == "assisted"}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {localState.nature_of_conception == "assisted" ? (
          <div>
            <div className="p-1">
              <p className="font_2ren">Procedure Type</p>
              <div className="d_flex d_JSB">
                <div className="d_flex d_AIC">
                  <p className="normal_text">IVF</p>
                  <input
                    className="mx-1"
                    name="procedure_type"
                    value="ivf"
                    type="radio"
                    checked={localState.procedure_type == "ivf"}
                    onChange={handleChange}
                  />
                </div>
                <div className="d_flex d_AIC">
                  <p className="normal_text">ICSI</p>
                  <input
                    className="mx-1"
                    name="procedure_type"
                    value="icsi"
                    type="radio"
                    checked={localState.procedure_type == "icsi"}
                    onChange={handleChange}
                  />
                </div>

                <div className="d_flex d_AIC">
                  <p className="normal_text">IUI</p>
                  <input
                    className="mx-1"
                    name="procedure_type"
                    value="iui"
                    type="radio"
                    checked={localState.procedure_type == "iui"}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className="p-1">
              <p className="font_2ren">If Assisted reproduction, Egg</p>
              <div className="d_flex d_JSB">
                <div className="d_flex d_AIC">
                  <p className="normal_text">Self</p>
                  <input
                    className="mx-1"
                    name="assisted_reproduction"
                    value="sself"
                    type="radio"
                    checked={localState.assisted_reproduction == "sself"}
                    onChange={handleChange}
                  />
                </div>
                <div className="d_flex d_AIC">
                  <p className="normal_text">Donor</p>
                  <input
                    className="mx-1"
                    name="assisted_reproduction"
                    value="donor"
                    type="radio"
                    checked={localState.assisted_reproduction == "donor"}
                    onChange={handleChange}
                  />
                </div>
                <div className="d_flex d_AIC">
                  <p className="normal_text">Sperm</p>
                  <input
                    className="mx-1"
                    name="assisted_reproduction"
                    value="sperm"
                    type="radio"
                    checked={localState.assisted_reproduction == "sperm"}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            {localState.assisted_reproduction == "donor" ? (
              <div className="p-1">
                <p className="font_2ren">Donor Type Info</p>
                <div className="d_JSB">
                  <p className="normal_text text_dark">Donor Date of Birth</p>
                  <div className="w-100">
                    <DatePicker
                      className="w-100 inputDiv p-1 border"
                      selected={donordob}
                      onChange={(date) => {
                        setDonordob(date);
                      }}
                    />
                  </div>
                  <p className="normal_text text_dark">Extraction Egg Date</p>
                  <div className="w-100">
                    <DatePicker
                      className="w-100 inputDiv p-1 border"
                      selected={extractionDate}
                      onChange={(date) => {
                        setExtractionDate(date);
                      }}
                    />
                  </div>
                  <p className="normal_text text_dark">Tranfer Egg Date</p>
                  <div className="w-100">
                    <DatePicker
                      className="w-100 inputDiv p-1 border"
                      selected={tranferDate}
                      onChange={(date) => {
                        setTranferDate(date);
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
        <div className="p-1">
          <p className="font_2ren">Present Pregnancy*</p>
          <div className="d_flex familyRow d_JSB my-1">
            <div className="d_flex d_AIC">
              <p className="normal_text">Singleton</p>
              <input
                className="mx-2"
                name="present_pregenancy"
                value="singleton"
                type="radio"
                checked={localState.present_pregenancy == "singleton"}
                onChange={handleChange}
              />
            </div>

            <div className="d_flex d_AIC">
              <p className="normal_text">Twin</p>
              <input
                className="mx-2"
                name="present_pregenancy"
                value="twin"
                type="radio"
                checked={localState.present_pregenancy == "twin"}
                onChange={handleChange}
              />
            </div>
            <div className="d_flex d_AIC">
              <p className="normal_text">Previous Baby with T21/T18/T13/ONTD</p>
              <input
                className="mx-2"
                name="prev_baby"
                type="radio"
                checked={localState.prev_baby == true}
                onClick={handleChangeSingleCheckbox}
              />
            </div>
            <div className="d_flex d_AIC">
              <p className="normal_text">Family History of T21/T18/T13/ONTD</p>
              <input
                className="mx-2"
                name="family_history"
                type="radio"
                checked={localState.family_history == true}
                onClick={handleChangeSingleCheckbox}
              />
            </div>
          </div>
        </div>

        <div className="p-1">
          <p className="font_2ren">Date of USG</p>
          <DatePicker
            className="inputDiv p-1 w-100 border normal_text"
            selected={dateUsg}
            onChange={(date) => {
              setdateUsg(date);
            }}
          />
        </div>

        <div className="d_flex flex_colmn p-1">
          <p className="font_2ren">
            1<sup>st</sup> Trimester USG Details
          </p>
          <p className="normal_text text_dark ">CRL</p>
          <input
            className="inputDiv p-1 border"
            name="CRL"
            value={localState.CRL}
            onChange={handleChange}
          />
          <p className="normal_text text_dark ">NT</p>
          <input
            className="inputDiv p-1 border"
            name="NT"
            value={localState.NT}
            onChange={handleChange}
          />
          <p className="normal_text text_dark ">BPD</p>
          <input
            className="inputDiv p-1 border"
            name="BPD"
            value={localState.BPD}
            onChange={handleChange}
          />
          <p className="normal_text text_dark ">AC</p>
          <input
            className="inputDiv p-1 border"
            name="AC"
            value={localState.AC}
            onChange={handleChange}
          />
          <p className="normal_text text_dark ">NB</p>
          <input
            className="inputDiv p-1 border"
            name="NB"
            value={localState.NB}
            onChange={handleChange}
          />
          <p className="normal_text text_dark ">HC</p>
          <input
            className="inputDiv p-1 border"
            name="HC"
            value={localState.HC}
            onChange={handleChange}
          />
        </div>
        {!firstTrimester ? (
          <div className="p-1  ">
            <p className="font_2ren">
              2<sup>nd</sup> Trimester USG Details
            </p>
            <div className="d_flex d_JSB familyRow">
              <div className="w_47">
                <p className="normal_text text_dark">BPD</p>
                <input
                  name="BPD_sec"
                  className="inputDiv border p-1 w_47"
                  value={localState.BPD_sec}
                  onChange={handleChange}
                />
              </div>
              <div className="w_47">
                <p className="normal_text text_dark">AC</p>
                <input
                  name="AC_sec"
                  className="inputDiv border p-1 w_47"
                  value={localState.AC_sec}
                  onChange={handleChange}
                />
              </div>

              <div className="w_47">
                <p className="normal_text text_dark">NB</p>
                <input
                  name="NB_sec"
                  className="inputDiv border p-1 w_47"
                  value={localState.NB_sec}
                  onChange={handleChange}
                />
              </div>
              <div className="w_47">
                <p className="normal_text text_dark">HC</p>
                <input
                  name="HC_sec"
                  className="inputDiv border p-1 w_47"
                  value={localState.HC_sec}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        ) : null}
        <div className="p-1">
          <label style={{ fontSize: "1.9rem", color: "red" }}>
            {attachmentOneName}
            <input
              type="file"
              hidden
              id="upload_one"
              style={{ border: "none" }}
              placeholder={attachmentOneName}
              onChange={async (e) => {
                var myTruncatedString =
                  e.target?.files[0]?.name?.substring(0, 10) +
                  e.target?.files[0]?.type;
                setAttachmentOneName(myTruncatedString);
                const baseFile = await convertBase64(
                  e.target.files[0],
                  setAttachmentOneName
                );

                setLocalState({ ...localState, ["attachment_one"]: baseFile });
              }}
            />
          </label>
          <br />
          <label style={{ fontSize: "1.9rem", color: "red" }}>
            {attachmentTwoName}
            <input
              type="file"
              hidden
              id="upload_two"
              style={{ border: "none" }}
              placeholder={attachmentOneName}
              onChange={async (e) => {
                var myTruncatedString =
                  e.target?.files[0]?.name?.substring(0, 10) +
                  e.target?.files[0]?.type;
                setAttachmentTwoName(myTruncatedString);
                const baseFile = await convertBase64(
                  e.target.files[0],
                  setAttachmentTwoName
                );
                setLocalState({ ...localState, ["attachment_one"]: baseFile });
              }}
            />
          </label>
          <br />
          <label style={{ fontSize: "1.9rem", color: "red" }}>
            {attachmentThreeName}
            <input
              type="file"
              hidden
              id="upload_three"
              style={{ border: "none" }}
              placeholder={attachmentThreeName}
              onChange={async (e) => {
                var myTruncatedString =
                  e.target?.files[0]?.name?.substring(0, 10) +
                  e.target?.files[0]?.type;
                setAttachmentThreeName(myTruncatedString);
                const baseFile = await convertBase64(
                  e.target.files[0],
                  setAttachmentThreeName
                );
                setLocalState({
                  ...localState,
                  ["attachment_three"]: baseFile,
                });
              }}
            />
          </label>
        </div>
        <div className="p-1 ">
          <button
            className="btn btn_blue text_white w-100 font_2ren"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = (state) => ({});

export default connect(mapStateToProps)(index);
