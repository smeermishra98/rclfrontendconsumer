import EditIcon from "@mui/icons-material/Edit";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteMember, getReports } from "../../src/slice/BookingSlice";
import { getUploadedPrescriptions } from "../../src/slice/uploadPrescriptionSlice-v2";
import { getIndividualMember } from "../../src/slice/userSlice";
import AlertSnackbar from "../CartV2/AlertSnackbar/AlertSnackbar";
import Loader from "../Loader/Loader";
// @ts-ignore
import DeleteSvg from "../../assets/svg/delete.svg";
// @ts-ignore
import NoReports from "../../assets/images/no_reports.webp";

import { getRelation } from "../../shared/utils";
import AddEditMemberDrawer from "../CartV2/AddEditMemberDrawer/AddEditMemberDrawer";
import Modal from "../Modal/Modal";
import DeleteMember from "./DeleteMember";
import styles from "./familyMember.module.css";
import MemberPrescriptions, { Prescription } from "./MemberPrescriptions";
import MemberReports from "./MemberReports";

interface IProps {
  memberId: string;
}

interface NoDataProps {
  text: string;
}

export const NoDataAvailable: React.FC<NoDataProps> = ({ text }) => {
  return (
    <div className={styles.selectedMember__noData}>
      <div className={styles.selectedMember__img}>
        <Image
          src={NoReports}
          alt="no_reports"
          layout="fill"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      <p>{text}</p>
    </div>
  );
};

const SelectedMember: React.FC<IProps> = ({ memberId }) => {
  const [view, setView] = useState<"test" | "prescription">("test");
  const [editMemberDrawer, setEditMemberDrawer] = useState<boolean>(false);
  const [deleteMemberModal, setDeleteMemberModal] = useState<boolean>(false);
  const [editDisabled, setEditDisabled] = useState<string>("");

  const { reports } = useSelector((state: any) => state.BookingSlice);
  const { uploadedPrescriptions, familyMemberPrescriptionLoading } =
    useSelector((state: any) => state.uploadPrescriptionSliceV2);
  const { individualMember, individualMemberLoading } = useSelector(
    (state: any) => state.user
  );

  const dispatch = useDispatch<any>();

  // getting individual member details
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const data = {
        token: user?.token,
        memberId,
      };
      // @ts-ignore
      dispatch(getIndividualMember(data));
    }
  }, []);

  // making an API call for test reports OR prescription based on the view the user has selected
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      const memberData = {
        token: user?.token,
      };
      if (view === "test" && memberId) {
        // @ts-ignore
        dispatch(getReports({ ...memberData, member_id: memberId }));
      } else if (view === "prescription" && memberId) {
        dispatch(
          // @ts-ignore
          getUploadedPrescriptions({ ...memberData, activeMemberId: memberId })
        );
      }
    }
  }, [view]);

  // deleting family member
  const deleteFamilyMemberHandler = async () => {
    try {
      const user = JSON.parse(localStorage?.getItem("user"));
      const data = {
        token: user?.token,
        id: memberId,
      };
      // @ts-ignore
      dispatch(deleteMember(data));
    } catch (err: any) {
      console.log("delte family member error", err);
      throw Error(err);
    }
  };

  return (
    <>
      {individualMemberLoading ? (
        <div className={styles.member__loading}>
          <Loader />
        </div>
      ) : (
        <div>
          {/* @ts-ignore */}
          <AlertSnackbar
            message={editDisabled}
            setMessage={setEditDisabled}
            autoHideTime={1500}
          />
          <div className={styles.member__card} style={{ cursor: "default" }}>
            <div className={styles.member__info}>
              <p className={styles.selectedMember__name}>
                {individualMember?.first_name} {individualMember?.last_name}
              </p>
              <p className={styles.member__genderAge}>
                {individualMember?.customer_gender},{" "}
                {individualMember?.customer_age} years
              </p>
              <p className={styles.member__relation}>
                {getRelation(individualMember?.relation)}
              </p>
            </div>
            <div className={styles.selectedMember__actions}>
              <div className={styles.selectedMember__edit}>
                {!individualMember?.is_synced ? (
                  <EditIcon
                    onClick={() => setEditMemberDrawer(true)}
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : (
                  <EditIcon
                    onClick={() =>
                      setEditDisabled(
                        "You cannot edit this member. Create a new one."
                      )
                    }
                    color="disabled"
                    style={{ width: "100%", height: "100%" }}
                  />
                )}
              </div>
              <div
                className={styles.selectedMember__delete}
                onClick={() => setDeleteMemberModal(true)}
              >
                <DeleteSvg style={{ width: "100%", height: "100%" }} />
              </div>
            </div>
          </div>
          <div className={styles.selectedMember__testPrescription}>
            <p
              onClick={() => setView("test")}
              className={
                view === "test"
                  ? styles["selectedMember__testPrescription--active"]
                  : ""
              }
            >
              Test Reports
            </p>
            <p
              onClick={() => setView("prescription")}
              className={
                view === "prescription"
                  ? styles["selectedMember__testPrescription--active"]
                  : ""
              }
            >
              Prescription
            </p>
          </div>
          <div className={styles.selectedMember__details}>
            {view === "test" && (
              <>
                {reports === "loading" ? (
                  <Loader />
                ) : (
                  <>
                    <MemberReports reports={reports} memberId={memberId} setToast={setEditDisabled} />
                  </>
                )}
              </>
            )}
            {view === "prescription" && (
              <>
                {familyMemberPrescriptionLoading ? (
                  <Loader />
                ) : (
                  <>
                    <MemberPrescriptions
                      uploadedPrescriptions={
                        uploadedPrescriptions as Prescription
                      }
                      activeMemberId={memberId}
                    />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}
      {/* edit member drawer */}
      <AddEditMemberDrawer
        head={"Edit member"}
        open={editMemberDrawer}
        setOpen={setEditMemberDrawer}
        submitButtonText="Save"
        memberDetails={individualMember}
        product={null}
        setMemberDetails={() => { }}
      />
      {/* modal to delete a family member */}
      <Modal open={deleteMemberModal} setOpen={setDeleteMemberModal}>
        <DeleteMember
          deleteFamilyMember={deleteFamilyMemberHandler}
          closeModal={() => setDeleteMemberModal(false)}
        />
      </Modal>
    </>
  );
};

export default SelectedMember;
