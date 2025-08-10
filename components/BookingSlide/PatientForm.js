import React, { useEffect, useState } from "react";
// import { BsArrowLeftShort } from "react-icons/bs";
import * as styles from "./BookingSlide.module.css";
import { IoMdInformationCircle } from "react-icons/io";
import { addMember, editMember } from "../../src/slice/BookingSlice";
import { useDispatch } from "react-redux";
// import moment from "moment";
import {BiChevronDown} from "react-icons/bi"
import {BiChevronLeft} from "react-icons/bi"
import { unwrapResult } from "@reduxjs/toolkit";

const PatientForm = (props) => {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("Male");
  const [dob, setDob] = useState("");
  const [relation, setRelation] = useState("self");
  const [title, setTitle] = useState("Mr");
  const [age, setAge] = useState();
  const [nameError,setNameError]=useState("");

  const getAge = (dt) => {
    const dtNow = new Date();
    const dob = new Date(dt);
    return Math.floor((dtNow - dob) / 31536000000);
  };

  useEffect(() => {
    if (props.mem && props?.isedit) {

      setName(props?.mem?.first_name);
      setGender(props?.mem?.customer_gender);
      setAge(parseInt(props?.mem?.customer_age));
      setRelation(props?.mem?.relation);
      setTitle(props?.mem?.designation)
    } else {
      setName("");
      setAge("");
    }

    document.getElementById("user-name").setAttribute("oninvalid","this.setCustomValidity('Enter a Valid Name')")
    document.getElementById("user-name").setAttribute("oninput","this.setCustomValidity('')")
  }, [props]);

  const dispatch = useDispatch();

  const handlePatientForm = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
      token: user?.token,
      body: {
        first_name: name,
        last_name: "",
        customer_gender: gender,
        customer_age: age,
        relation: relation,
        designation:title
      },
    };
    if (props?.mem) {
      data.id = props?.mem?.id;
    } else {
      null;
    }

    if (props?.isedit) {
      dispatch(editMember(data));
    } else {
      const mem = await dispatch(addMember(data));
      const memData = unwrapResult(mem);
      props?.initial ? props.toggleMember(memData[0].id) : null;
      // Track moengage event
      window.Moengage?.track_event("rcl_add_family_member", data.body);
    }
    !props?.initial ? props.setPatientform(false) : null;
  };

  useEffect(()=>{
    title=="Mr"||title=="Baby Boy"?setGender("Male"):title=="Other"?setGender("Other"):setGender("Female")
  },[title])

  return (
    <>
      {!props?.initial?<div className={styles.head}>
        <BiChevronLeft
          onClick={() => {
            props.setPatientform(false);
          }}
        />
        {props.isedit ? "Edit" : "Add New"} Patient Details
      </div>:<div className={styles.subHead}>
              <div className={styles.step}>
                STEP 1 : <span>Enter Patient Details</span>
              </div>
              <div className={styles.stepSub}>
                Your sample will be picked up for this member
              </div>
      </div>}
      <div className={styles.form}>
        {!props?.initial?<div className={styles.info}>
          <IoMdInformationCircle /> Sample will be picked up for below patient
        </div>:null}
        <form
          action=""
          onSubmit={(e) => {
            handlePatientForm(e);
          }}
        >
          <label htmlFor="name">NAME*</label>
          <br />
          <div className={styles.formName}>
            <select onChange={(e)=>setTitle(e.target.value)} name="salutaion" id="">
              <option selected={title=="Mr"} value="Mr">Mr.</option>
              {/* <option selected={title=="Mrs"} value="Mrs">Mrs.</option> */}
              <option selected={title=="Ms"} value="Ms">Ms.(Mrs./Miss)</option>
              {/* <option selected={title=="Smt"} value="Smt">Smt.</option> */}
              <option selected={title=="Baby Boy"} value="Baby Boy">Baby Boy</option>
              <option selected={title=="Baby Girl"} value="Baby Girl">Baby Girl</option>
              <option selected={title=="Other"} value="Other">Other</option>
            </select>
            <BiChevronDown/>
            <input
              onChange={(e) => {
                setName(e.target.value);
              }}
              id="user-name"
              value={name}
              name="name"
              type="text"
              placeholder="Enter Name"
              required={true}
              autoComplete="off"
              pattern={"^([A-Za-z]+[ ]?)+$"}
              // oninvalid={"this.setCustomValidity('Enter a Valid Name')"}   // Doesn't work
              // abc="abc"
              // onInvalid={function(){return `this.setCustomValidity('Enter a Valid Name')`}}
              // onInput={function(){return `this.setCustomValidity('')`}}
            />
          </div>
          <div className={styles.formName} style={age > 110 ? {marginBottom:"1rem"} :  {marginBottom:"2rem"}} >
            <div className={styles.gender}>
              <label htmlFor="gender">GENDER</label>
              <br />
              <input disabled type="text" value={gender} placeholder="" />
            </div>
            <div className={styles.age}>
              <label htmlFor="age">AGE*</label>
              <br />
              <input required onChange={(e)=>setAge(e.target.value)} value={age} type="number" min={"5"} placeholder="Enter your age" />
              {
                age > 110 ? <span style={{ fontSize:"1.4rem", color:"red" }} >Enter a valid age</span> : null
              }  
            </div>
          </div>
          {/* <div className={styles.formGender}>
            {" "}
            <span>GENDER* </span>
            <br />
            <input
              required={true}
              type="radio"
              id="male"
              name="gender"
              value="male"
              checked={gender == "male"}
              onChange={(e) => {
                setGender(e.target.value);
              }}
            />
            <label htmlFor="male">Male</label>
            <input
              required={true}
              type="radio"
              id="female"
              name="gender"
              checked={gender == "female"}
              value="female"
              onChange={(e) => {
                setGender(e.target.value);
              }}
            />
            <label htmlFor="female">Female</label>
            <input
              required={true}
              type="radio"
              id="other"
              name="gender"
              value="other"
              onChange={(e) => {
                setGender(e.target.value);
              }}
            />
            <label htmlFor="other">Other</label>
            <br />
          </div>
          <label htmlFor="dob">DATE OF BIRTH*</label>
          <br />
          <input
            required={true}
            name="dob"
            type="date"
            value={dob}
            max={moment(
              new Date(new Date().setFullYear(new Date().getFullYear() - 5))
            ).format("YYYY-MM-DD")}
            onChange={(e) => {
              setDob(e.target.value);
            }}
          /> */}
          <label htmlFor="relation">BOOKING FOR*</label>
          <br />
          <select required name="relation" id="" onChange={(e) => setRelation(e.target.value)}>
            <option selected={relation=="self"} value="self">Self</option>
            <option selected={relation=="father_in_law"} value="father_in_law">Father/Father in Law</option>
            <option selected={relation=="mother_in_law"} value="mother_in_law">Mother/Mother in Law</option>
            <option selected={relation=="son_in_law"} value="son_in_law">Son/Son in Law</option>
            <option selected={relation=="daughter_in_law"} value="daughter_in_law">Daughter/Daughter in Law</option>
            <option selected={relation=="other"} value="other">Spouse</option>
            <option selected={relation=="friend"} value="friend">Friend</option>
            <option selected={relation=="other"} value="other">Other</option>
            {/* <option selected={relation=="Other"} value="Other">Other</option> */}
          </select>
          <BiChevronDown/>
          {/* <input
            required={true}
            name="relation"
            value={relation}
            placeholder="Eg. Self, Parents, Children"
            type="text"
            onChange={(e) => {
              if (e.target.value.match(/^$|^[A-Za-z]+$/)) {
                setRelation(e.target.value);
              }
            }}
            autoComplete="off"
          /> */}
          <button disabled={age>110} type="submit">SAVE PATIENT DETAILS</button>
        </form>
      </div>
    </>
  );
};
export default PatientForm;
