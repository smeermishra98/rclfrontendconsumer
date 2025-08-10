import React, { useState, useEffect } from "react";
import { getMembers, selectMembers } from "../../../src/slice/userSlice";
import { useDispatch, useSelector } from "react-redux";
import MemberCard from "../MemberCard/MemberCard";
import styles from "./MemberSection.module.css";
import AddEditMember from "../../AddEditMemberV5/AddEditMemberDrawerV5";
import MemberList from "../MemberList/MemberList";
import PrimaryMember from "../PrimaryMember/PrimaryMember";
import ConfirmMerge from "../ConfirmMerge/ConfirmMerge";
import Image from "next/image";
import { useDeviceType } from "../../../customHooks";
import { CircularProgress } from "@mui/material";
import MemberHeader from "../MemberHeader/MemberHeader";
import AlertSnackbar from "../../CartV2/AlertSnackbar/AlertSnackbar";
import AlertModal from "../AlertModal/AlertModal";

function MemberSection() {
  const deviceType = useDeviceType();

  const dispatch = useDispatch();
  const userDetails = useSelector(
    (state) => state.loginPageSlice.userDetails?.user
  );
  const [open, setOpen] = useState(false);
  // const [openDelete, setOpenDelete] = useState(false);
  const [openPatientList, setOpenPatientList] = useState(false);
  const [openPrimaryMemberModal, setOpenPrimaryMemberModal] = useState(false);
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [drawerHead, setDrawerHead] = useState("");
  const [memberDetails, setMemberDetails] = useState();
  const [openMergeModal, setOpenMergeModal] = useState(false);

  const [checkedState, setCheckedState] = useState([]);

  const [primaryMember, setPrimaryMember] = useState();
  const [message, setMessage] = useState("");
  const [openAlertModal, setAlertOpenModal] = useState(false);

  const members = useSelector(selectMembers);

  let emptyIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/472bc2ca-6d05-4020-9780-c48abcca23c2.png";

  useEffect(() => {
    if (userDetails?.token) {
      const data = { token: userDetails?.token };

      if (!members) dispatch(getMembers(data));
    }
  }, [userDetails]);

  return (
    <>
      <MemberHeader setOpenMergeModal={setOpenPatientList} />
      {!members ? (
        <>
          <div className={styles.loading}>
            <CircularProgress
              style={{ color: "#659ac9" }}
              size={50}
              thickness={5}
            />
          </div>
        </>
      ) : (
        <div className={styles.member__section__container}>
          {/* <h4>Family Members</h4> */}

          <div className={styles.member__section__member__card__wrap}>
            {members?.length > 0 ? (
              members?.map((member) => (
                <MemberCard
                  key={member?.id}
                  member={member}
                  setOpen={setOpen}
                  setDrawerHead={setDrawerHead}
                  setMemberDetails={setMemberDetails}
                />
              ))
            ) : (
              <div className={styles.empty__wrapper}>
                <Image
                  src={emptyIcon}
                  height={128}
                  width={128}
                  alt="No saved members"
                />

                <p>Your saved members will appear here</p>
              </div>
            )}
            <button
              onClick={() => {
                setMemberDetails(null);
                setDrawerHead("Add Member");
                setOpen(true);
              }}
            >
              + Add new member
            </button>

            {/* {members?.length > 0 && (
              <div className={styles.merge__linking}>
                <p>
                  Any duplicate/incorrect family members? <br />
                  <span onClick={() => setOpenPatientList(true)}>
                    Click here to fix
                  </span>
                </p>
              </div>
            )} */}
          </div>

          <AddEditMember
            head={drawerHead}
            open={open}
            setOpen={setOpen}
            // openDelete={openDelete}
            // setOpenDelete={setOpenDelete}
            submitButtonText={"Save"}
            memberDetails={memberDetails}
            setMemberDetails={setMemberDetails}
            showDelete={true}
          />
          {/* <MergeModal
            open={openMergeModal}
            setOpen={setOpenMergeModal}
            setOpenPatientList={setOpenPatientList}
          /> */}

          <MemberList
            open={openPatientList}
            setOpen={setOpenPatientList}
            setOpenPrimaryMemberModal={setOpenPrimaryMemberModal}
            checkedState={checkedState}
            setCheckedState={setCheckedState}
            message={message}
            setMessage={setMessage}
            setAlertOpenModal={setAlertOpenModal}
          />
          <PrimaryMember
            open={openPrimaryMemberModal}
            setOpen={setOpenPrimaryMemberModal}
            setOpenConfirmModal={setOpenConfirmModal}
            selectMember={primaryMember}
            setSelectMember={setPrimaryMember}
            members={checkedState}
            message={message}
            setMessage={setMessage}
            setAlertOpenModal={setAlertOpenModal}
          />

          <ConfirmMerge
            open={openConfirmModal}
            setOpen={setOpenConfirmModal}
            primaryMember={primaryMember}
            members={checkedState}
            setCheckedState={setCheckedState}
            setSelectMember={setPrimaryMember}
            message={message}
            setMessage={setMessage}
            setAlertOpenModal={setAlertOpenModal}
          />

          <div
            style={{
              zIndex: 2500,
            }}
          >
            <AlertSnackbar
              message={message}
              setMessage={setMessage}
              autoHideTime={3000}
            />
          </div>

          {openAlertModal && (
            <AlertModal
              open={openAlertModal}
              setOpen={setAlertOpenModal}
              setOpenPatientList={setOpenPatientList}
              setCheckedState={setCheckedState}
              setOpenPrimaryMemberModal={setOpenPrimaryMemberModal}
            />
          )}
        </div>
      )}
    </>
  );
}

export default MemberSection;
