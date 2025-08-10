import React, { useState, useEffect } from "react";
import styles from "./index.module.css";
import {
  verifyUserName,
} from "../../components/Lpcomponent/FormValidationFunction";
import {
  addFamilyMember,
  updateFamilyMemberDetails,
} from "../../src/slice/CartPageSlice";
import { useSelector, useDispatch } from "react-redux";
import CircularProgress from "@mui/material/CircularProgress";

function Addmember({ setShow, editUser }) {
  const [designation, setDesignation] = useState("Mr");
  const [gender, setGender] = useState("Male");
  const [bookingFor, setBookingFor] = useState("self");
  const [handelMemberName, setMemberName] = useState("");
  const [age, setAge] = useState("");
  const [nameError, setNameError] = useState("");
  const [editId, setEditId] = useState("");

  const dispatch = useDispatch();
  const familyData = useSelector((store) => store.CartPageSlice);

  const { cartLoading, familyMemberDetails, memberAdded } = familyData;

  const handeDesignationlChange = (e) => {
    setDesignation(e.target.value);

    if (e.target.value === "Mr" || e.target.value === "Baby Boy") {
      setGender("Male");
    } else if (
      e.target.value === "Ms" ||
      e.target.value === "Mrs" ||
      e.target.value === "Smt" ||
      e.target.value === "Baby Girl"
    ) {
      setGender("Female");
    } else if (e.target.value === "Other") {
      setGender("Other");
    }
  };

  const MemberName = (e) => {
    const newUserName = e.target.value;
    verifyUserName(newUserName, setMemberName, setNameError);
  };

  const handelBookingFor = (e) => {
    setBookingFor(e.target.value);
  };

  const handelAge = (e) => {
    setAge(e.target.value);
  };

  const handelPatient = (e) => {
    e.preventDefault();
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;

    const memberDetail = {
      token: token,
      body: {
        customer_age: age,
        customer_gender: gender,
        designation: designation,
        first_name: handelMemberName,
        last_name: "",
        relation: bookingFor,
      },
    };

    if (editId !== "") {
      memberDetail.id = editId;
      dispatch(updateFamilyMemberDetails(memberDetail));
    } else {
      dispatch(addFamilyMember(memberDetail));
    }
  };

  useEffect(() => {
    if (memberAdded == true) {
      setAge("");
      setGender("Male");
      setBookingFor("self");
      setDesignation("Mr");
      setMemberName("");
      setShow(false);
    }
  }, [memberAdded]);

  useEffect(() => {
    if (Object.keys(editUser).length > 0) {
      const {
        designation,
        first_name,
        customer_gender,
        customer_age,
        relation,
        id,
      } = editUser;
      setDesignation(designation);
      setGender(customer_gender);
      setAge(customer_age);
      setBookingFor(relation);
      setMemberName(first_name);
      setEditId(id);
    }
  }, []);
  return (
    <>
      <div className={`${styles.surveyForm}`}>
        {cartLoading ? (
          <div className="loaderParent">
            <CircularProgress />
          </div>
        ) : (
          <form onSubmit={handelPatient}>
            <div className={` ${styles.memberForm} border  mx_auto bg_light`}>
              <p className="font_2ren text_dark  ">Enter Details</p>
              <div className="fieldInput normal_text my-1">
                <label htmlFor="name">NAME*</label>
                <div className="d_flex d_AIC ">
                  <select
                    style={{
                      width: "120px",
                      paddingLeft: ".5rem",
                      height: "53px",
                      marginRight: "2rem",
                    }}
                    className="border"
                    onChange={handeDesignationlChange}
                    value={designation !== "" ? designation : "Mr"}
                  >
                    <option value="Mr">Mr.</option>
                    {/* <option value="Mrs">Mrs.</option> */}
                    <option value="Ms">Ms.(Mrs./Miss)</option>
                    {/* <option value="Smt">Smt.</option> */}
                    <option value="Baby Boy">Baby Boy</option>
                    <option value="Baby Girl">Baby Girl</option>
                    <option value="Other">Other</option>
                  </select>
                  <div
                    className="border d_flex d_JCC bg_white"
                    style={{ width: "70%", marginLeft: "auto" }}
                  >
                    <input
                      className=" p-1 normal_text w_90 "
                      required
                      onChange={MemberName}
                      type="text"
                      value={handelMemberName}
                      style={{ border: "none", height: "53px" }}
                      placeholder="Enter Name"
                    />
                  </div>
                </div>
                <p className="error   d_flex d_JFE w_47 mx_auto">{nameError}</p>
              </div>
              <div className="d_flex d_JSB">
                <div className="fieldInput normal_text w_47 my-1">
                  <label htmlFor="name">GENDER*</label>

                  <div
                    className="border d_flex d_JCC bg_white"
                    style={{ width: "100%", marginLeft: "auto" }}
                  >
                    <input
                      className=" p-1 normal_text w_90 "
                      type="text"
                      readOnly
                      value={gender !== "" ? gender : "Male"}
                      style={{ border: "none", height: "53px" }}
                      placeholder="Enter Gender"
                    />
                  </div>
                </div>
                <div className="fieldInput normal_text w_47 my-1">
                  <label htmlFor="name">AGE*</label>

                  <div
                    className="border d_flex d_JCC bg_white"
                    style={{ width: "100%", marginLeft: "auto" }}
                  >
                    <input
                      onChange={handelAge}
                      className=" p-1 normal_text w_90 "
                      type="number"
                      min="5"
                      max="110"
                      value={age}
                      required
                      style={{ border: "none", height: "53px" }}
                      placeholder="Enter Age"
                    />
                  </div>
                </div>
              </div>
              <div className="fieldInput normal_text w-100 my-1">
                <label htmlFor="name">HOW ARE YOU RELATED</label>

                <select
                  style={{
                    width: "100%",
                    paddingLeft: ".5rem",
                    height: "53px",
                    marginRight: "2rem",
                  }}
                  className="border "
                  required
                  onChange={handelBookingFor}
                >
                  <option value="self">Self</option>
                  <option value="father_in_law">Father/Father in Law</option>
                  <option value="mother_in_law">Mother/Mother in Law</option>
                  <option value="son_in_law">Son/Son in Law</option>
                  <option value="daughter_in_law">Daughter/Daughter in Law</option>
                  <option value="spouse">Spouse</option>
                  <option value="friend">Friend</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className={`${styles.buttonDiv} d_flex d_JSB  mx_auto`}>
              <button
                onClick={() => setShow(false)}
                className="btn border  normal_text text_primary w_33 border-red text_pink"
              >
                Back
              </button>
              <button
                disabled={nameError !== ""}
                type="submit"
                className={
                  nameError !== ""
                    ? `disabled btn btn-primary font_2ren normal_text w_33 text_white`
                    : "btn btn-primary font_2ren normal_text w_33 text_white"
                }
              >
                Next
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

export default Addmember;
