import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Drawer } from "@mui/material";
import axios from "axios";
import { userStatus } from "../commonFunction";

// styles
import styles from "./addNewMember.module.css";

// External Assests
import LessThanArrowIcon from "../../../assets/svg/lessThanArrowIcon.svg";

// Reusable Components
import { verifyUserName } from "../../Lpcomponent/FormValidationFunction";

// Slices
import {
  getUniqueMembers,
} from "../../../src/slice/uploadPrescriptionSlice-v2";
import { PrefixApi } from "../../../src/slice/PrefixApi";

const AddNewMember = ({ setShowAddMemberDrawer, images }) => {
  const dispatch = useDispatch();

  // Handling Patient's Name Changes
  const [designation, setDesignation] = useState("Mr");
  const [userName, setUserName] = useState("");
  const [nameError, setNameError] = useState("");
  // Handling Patient's Gender Changes
  const [gender, setGender] = useState("Male");
  // Handling Patient's Relation Changes
  const [relation, setRelation] = useState("self");
  const [age, setAge] = useState("");
  const [ageError, setAgeError] = useState("");
  // handle screen size change
  const [windowWidth, setWindowWidth] = useState(480);

  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);

  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
    if (screen?.width) {
      setWindowWidth(screen?.width);
    }
  }, []);

  const handeDesignationlChange = (e) => {
    setDesignation(e.target.value);

    if (e.target.value === "Mr" || e.target.value === "Baby Boy") {
      setGender("Male");
    } else if (e.target.value === "Ms" || e.target.value === "Baby Girl") {
      setGender("Female");
    } else if (e.target.value === "Other") {
      setGender("Other");
    }
  };

  const handleUserName = (e) => {
    const newUserName = e.target.value;
    verifyUserName(newUserName, setUserName, setNameError);
  };

  // Handling Patient's Age Changes
  const handleAge = (e) => {
    setAge(e.target.value);
    const onlyNumber = /^[0-9]*$/;
    if (e.target.value === "") {
      setAgeError("");
    } else if (
      e.target.value < 5 ||
      e.target.value > 110 ||
      !e.target.value.match(onlyNumber)
    ) {
      setAgeError("Please enter age between 5 to 110");
    } else {
      setAgeError("");
    }
  };

  const hangleRelationWith = (e) => {
    setRelation(e.target.value);
  };

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  // Adding New Patient To Family Member API
  const token = userDetails?.user?.token;

  const handelAddPatient = async (e) => {
    e.preventDefault();
    const memberDetail = {
      token: token,
      number: userProfileDetials?.phonenumber ? userProfileDetials?.phonenumber : userProfileDetials?.username,
      body: {
        customer_age: age,
        customer_gender: gender,
        designation: designation,
        first_name: userName,
        last_name: "",
        relation: relation,
      },
    };

    axios
      .post(
        `${PrefixApi}cart/add-member/`,

        memberDetail.body,
        {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then(() => {
        setTimeout(() => {
          dispatch(
            getUniqueMembers({
              token: token,
              number: memberDetail.number,
            })
          );
        }, 200);

        setShowAddMemberDrawer(false);
      });

    const user = (await userStatus(userProfileDetials?.phonenumber ? userProfileDetials?.phonenumber : userProfileDetials?.username).already_exists)
      ? "new_user"
      : "repeat_user";

    gtag("event", "rx_submit_new_member_tap", {
      screen_name: "prescription",
      no_of_pages: images.length,
      file_type: getExtension(images[images.length - 1].name),
      user
    });
    // Add moengage event
    window.Moengage?.track_event("rx_submit_new_member_tap", {
version: "v5",
      screen_name: "prescription",
      no_of_pages: images.length,
      file_type: getExtension(images[images.length - 1].name),
      user
    });

    // dispatch(addMember(memberDetail));
  };

  return (
    <>
      <div className={styles.addNewMember} id="addNewMem">
        {windowWidth < 720 && (
          <div className={styles.addNewMember__topDrawerBar}></div>
        )}
        <div className={styles.addNewMember__navi}>
          <LessThanArrowIcon
            className={styles.addNewMember__navi_arrowIcon}
            onClick={() => setShowAddMemberDrawer(false)}
          />
          <p className={styles.addNewMember__navi_text}>
            Add New Member Details
          </p>
        </div>
        <form
          className={styles.addNewMember__userForm}
          onSubmit={handelAddPatient}
        >
          <div className={styles.addNewMember__inputRow}>
            <label className={styles.addNewMember__inputLabel}>NAME</label>
            <div className={styles.addNewMember__name}>
              <select
                className={styles.addNewMember__nameSalutation}
                onChange={handeDesignationlChange}
                value={designation !== "" ? designation : "Mr"}
              >
                <option value="Mr">Mr.</option>
                <option value="Ms">Ms.(Mrs./Miss)</option>
                <option value="Baby Boy">Baby Boy</option>
                <option value="Baby Girl">Baby Girl</option>
                {/* <option value="Other">Other</option> */}
              </select>
              <div className={styles.addNewMember__nameInput}>
                <input
                  placeholder="Enter name"
                  onChange={handleUserName}
                  required
                  value={userName}
                  className={styles.addNewMember__input}
                  id="nameInput"
                />
                <span className={styles.addNewMember__errorMsg}>
                  {nameError}
                </span>
              </div>
            </div>
          </div>
          <div
            className={`${styles.addNewMember__inputRow} ${styles.addNewMember__inputRow_columnView}`}
          >
            <div className={styles.addNewMember__gender}>
              <label className={styles.addNewMember__inputLabel}>GENDER</label>
              <div className={styles.addNewMember__genderInput}>
                <input
                  readOnly={true}
                  className={styles.addNewMember__input}
                  id="genderInput"
                  placeholder="Gender"
                  value={gender}
                />
              </div>
            </div>
            <div className={styles.addNewMember__age}>
              <label className={styles.addNewMember__inputLabel}>AGE</label>
              <div className={styles.addNewMember__ageInput}>
                <input
                  className={styles.addNewMember__input}
                  id="ageInput"
                  placeholder="Enter your age"
                  type="text"
                  value={age}
                  min="5"
                  max="110"
                  maxLength="3"
                  onChange={handleAge}
                  required
                />
                <span className={styles.addNewMember__errorMsg}>
                  {ageError}
                </span>
              </div>
            </div>
          </div>
          <div className={styles.addNewMember__inputRow}>
            <label className={styles.addNewMember__inputLabel}>
              HOW ARE YOU RELATED
            </label>
            <select
              className={styles.addNewMember__relation}
              onChange={hangleRelationWith}
              required
              value={relation}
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
          <button
            type="submit"
            className={styles.addNewMember_submitBtn}
            style={
              ageError || nameError
                ? { opacity: ".5", cursor: "not-allowed" }
                : { opacity: "1" }
            }
            disabled={ageError || nameError ? "disabled" : ""}
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

const AddNewMemberDrawer = ({
  showAddMemberDrawer,
  setShowAddMemberDrawer,
  images,
}) => {
  const style = {
    "& .MuiDrawer-paper": {
      height: "auto",
      borderRadius: "10 10 0 0",
      maxWidth: "700px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto",
    },
  };
  return (
    <>
      <Drawer
        open={showAddMemberDrawer}
        onClose={() => setShowAddMemberDrawer(false)}
        anchor="bottom"
        sx={style}
      >
        <AddNewMember
          setShowAddMemberDrawer={setShowAddMemberDrawer}
          images={images}
        />
      </Drawer>
    </>
  );
};

export { AddNewMemberDrawer as default, AddNewMember };
