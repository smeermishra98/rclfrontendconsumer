import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Drawer } from "@mui/material";
import { PrefixApi } from "../../../src/slice/PrefixApi";
import axios from "axios";
import { useRouter } from "next/router";
import { userStatus } from "../commonFunction";

// styles
import styles from "./membersDrawer.module.css";

// Reusable Components
import MemberCard from "./member-card/memberCard";
import { ripple } from "../../../shared/utils";
import AddNewMemberDrawer from "../add-new-member/addNewMember";

// External Assests
import AddUserIcon from "../../../assets/svg/add-user.svg";
import { CircularProgress } from "@mui/material";

// slices
import { getUniqueMembers } from "../../../src/slice/uploadPrescriptionSlice-v2";

const MembersDrawerDetails = ({ images }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  // states
  const [showAddMemberDrawer, setShowAddMemberDrawer] = useState(false);
  const [activeMemberId, setActiveMemberId] = useState("");

  const prescriptionId = useSelector(
    (state) => state.uploadPrescriptionSliceV2?.prescriptionId
  );
  const userDetails = useSelector((state) => state.loginPageSlice.userDetails);
  const loading = useSelector(
    (state) => state?.uploadPrescriptionSliceV2?.pending
  );
  const members = useSelector(
    (state) => state.uploadPrescriptionSliceV2.members
  );

  const stateToken = useSelector(
    (state) => state?.loginPageSlice?.userDetails?.user
  );

  const userProfileDetials = useSelector(
    (state) => state.loginPageSlice?.useProfile?.profile
  );

  // gettting existing members
  useEffect(() => {
    const data = {
      token: userDetails?.user?.token,
      number: userProfileDetials?.phonenumber ? userProfileDetials?.phonenumber : userProfileDetials?.username,
    };
    if (userDetails?.user?.token) {
      dispatch(getUniqueMembers(data));
    }
  }, [userDetails?.user?.token]);

  function getExtension(filename) {
    let parts = filename.split(".");
    return parts[parts.length - 1];
  }

  const addMemberClick = async (e) => {
    const user = (await userStatus(userProfileDetials?.phonenumber ? userProfileDetials?.phonenumber : userProfileDetials?.username).already_exists)
    ? "new_user"
    : "repeat_user";
    gtag("event", "rx_add_tap", {
      screen_name: "prescription",
      no_of_pages: images.length,
      file_type: getExtension(images[images.length - 1].name),
      user,
    });
    // Add Moengage event
    window.Moengage?.track_event("rx_add_tap", {
version: "v5",
      screen_name: "prescription",
      no_of_pages: images.length,
      file_type: getExtension(images[images.length - 1].name),
      user
    });

    ripple(e, 250);
    setShowAddMemberDrawer(true);
  };

  const mapFamilyMemberToPrescription = () => {
    const _token = JSON.parse(localStorage.getItem("user")).token;

    axios
      .patch(
        `${PrefixApi}booking/prescription/edit/${prescriptionId}`,

        { family_member: activeMemberId },
        {
          headers: {
            Authorization: `Token ${_token}`,
          },
        }
      )
      .then((res) => {
        router.push(
          {
            pathname: "/uploadprescription/my-prescriptions",
            query: { newUpload: true },
          },
          "/uploadprescription/my-prescriptions"
        );
        window.loadingRes = false;
      });
  };

  return (
    <>
      <div className={styles.membersDrawerDetails} id="member_Drawer_Details">
        <p className={styles.membersDrawerDetails__heading}>
          You need to choose a member
        </p>
        <div className={styles.membersDrawerDetails__container}>
          <div
            className={styles.membersDrawerDetails__addMember}
            onClick={addMemberClick}
          >
            <div className={styles.membersDrawerDetails__addMember_iconDiv}>
              <AddUserIcon
                className={styles.membersDrawerDetails__addMember_icon}
              />
            </div>
            <span className={styles.membersDrawerDetails__addMember_text}>
              +Add
            </span>
          </div>
          <MemberCard
            setActiveMemberId={setActiveMemberId}
            familyMemberDetails={members}
            images={images}
          />
        </div>
        <div className={styles.membersDrawerDetails__btnContainer}>
          <button
            type="button"
            className={styles.membersDrawerDetails__btn}
            onClick={() => mapFamilyMemberToPrescription()}
          >
            {loading === true ? (
              <CircularProgress
                className={styles.addingToCart}
                style={{ cursor: "pointer" }}
                thickness={7}
                size="15px"
              />
            ) : (
              "Continue"
            )}
          </button>
        </div>
      </div>
      <AddNewMemberDrawer
        setShowAddMemberDrawer={setShowAddMemberDrawer}
        showAddMemberDrawer={showAddMemberDrawer}
        images={images}
      />
    </>
  );
};

const MembersDrawer = ({
  showMembersDetailsDrawer,
  setShowMembersDetailsDrawer,
  images,
}) => {
  const style = {
    "& .MuiDrawer-paper": {
      height: "auto",
      borderRadius: "10 10 0 0",
      maxWidth: "700px",
      display: "flex",
      justifyContent: "center",
      margin: "0 auto",
    },
  };
  return (
    <>
      <Drawer
        open={showMembersDetailsDrawer}
        onClose={() => setShowMembersDetailsDrawer(false)}
        anchor="bottom"
        sx={style}
      >
        <MembersDrawerDetails images={images} />
      </Drawer>
    </>
  );
};

export { MembersDrawer as default, MembersDrawerDetails };
