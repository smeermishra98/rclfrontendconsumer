import { CircularProgress } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { isMobile } from "../../../shared/utils";
import { useCart } from "../../../src/providers/cart";
import {
  resetAddedMember, selectAddedMember
} from "../../../src/slice/userSlice";
import ConfirmModal from "../../Prescription/confirm-modal/confirmModal";
import AddEditMemberDrawer from "../AddEditMemberDrawer/AddEditMemberDrawer";
import styles from "./MemberCard.module.css";

const MemberCard = ({ product, packageName, member, isMapped }) => {
  const {
    addMembersToPackage,
    removeMemberFromPackage,
    uniqueMappedMembersIds,
    loading,
    errorMessage,
    setErrorMessage,
  } = useCart();

  const dispatch = useDispatch();

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [productForMapping, setProductForMapping] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editMember, setEditMember] = useState(false);
  const [addMemberLoading, setAddMemberLoading] = useState(false);
  const [editMemberToast, setEditMemberToast] = useState("");
  const addedMember = useSelector(selectAddedMember);

  const memberAddRemoveHandler = async (e) => {
    // gtag event
    gtag("event", "cart_member_select", {
      screen_name: "cart",
      patient_id: member.id,
    });
    //

    if (
      e.target.id ===
      "item-" + product.id + "-member-" + member.id + "-edit"
    ) {
      if (member?.is_synced) {
        setErrorMessage("You can't edit this member. Create a new one");
      } else {
        if (
          uniqueMappedMembersIds.includes(member.id) ||
          uniqueMappedMembersIds.length < 5
        )
          setProductForMapping(product);
        setEditMember(true);
      }
      return;
    }
    if (
      isMapped &&
      e.target.id ===
        "item-" + product.id + "-member-" + member.id + "-checkbox"
    ) {
      setShowConfirmModal(true);
      return;
    }
    if (!isMapped) {
      setAddMemberLoading(true);
      let res = await addMembersToPackage(product.id, [member.id]);
      setAddMemberLoading(false);
    }
  };

  useEffect(() => {
    if (addedMember && productForMapping) {
      (async () => {
        if (isMapped) await removeMemberFromPackage(product.id, member.id);
        await addMembersToPackage(
          productForMapping?.id,
          [addedMember?.id],
          productForMapping.package
        );
        setProductForMapping(null);
        dispatch(resetAddedMember());
      })();
    }
  }, [addedMember]);

  useEffect(() => {
    if (confirmDelete) {
      removeMemberFromPackage(product.id, member.id);
      // setConfirmDelete(false);
      // setShowConfirmModal(false);
    }
  }, [confirmDelete]);

  useEffect(() => {
    if (!loading) {
      if (showConfirmModal && confirmDelete) {
        setConfirmDelete(false);
        setShowConfirmModal(false);
      }
    }
  }, [loading]);

  const getPackageName = (name) => {
    if (name && name?.match(/recommend/i)) return "Your Special Package";
    return name;
  };

  return (
    <>
      <div
        className={styles.memberCardCont}
        style={{
          border: isMapped ? "1px solid #31CCB0" : "1px solid #F6F6F6",
          cursor: isMobile() ? "none" : isMapped ? "default" : "pointer",
        }}
        id={"item-" + product.id + "-member-" + member.id}
        onClick={memberAddRemoveHandler}
      >
        {addMemberLoading ? (
          <CircularProgress
            style={{ color: "rgba(112, 112, 112, 1)", margin: "13px" }}
            size={20}
            thickness={5}
          />
        ) : (
          <Checkbox
            id={"item-" + product.id + "-member-" + member.id + "-checkbox"}
            checked={isMapped}
            onChange={() => {
              // memberAddRemoveHandler
            }}
            sx={{
              color: isMapped
                ? "rgba(49, 204, 176, 1)"
                : "rgba(112, 112, 112, 1)",
              "&.Mui-checked": {
                color: "rgba(49, 204, 176, 1)",
              },
              // padding: "0px",
              "& .MuiSvgIcon-root": { fontSize: 28 },
            }}
            style={{
              color: isMapped
                ? "rgba(49, 204, 176, 1)"
                : "rgba(112, 112, 112, 1)",
            }}
          />
        )}
        <div className={styles.memberNameAgeGender}>
          <span className={styles.memberName}>{member.first_name}</span>
          &nbsp;
          <span>
            {" | " +
              (member?.customer_age ?? "") +
              (member?.customer_gender
                ? member.customer_gender[0].toUpperCase()
                : "")}
          </span>
        </div>
        <span
          className={styles.memberEdit}
          // onClick={() => setEditMember(true)}
          id={"item-" + product.id + "-member-" + member.id + "-edit"}
        >
          edit
        </span>
      </div>

      <ConfirmModal
        confirmMsg={`Remove <em>${
          member.first_name
        }</em> for <em>${getPackageName(packageName)}</em>?`}
        openConfirmModal={showConfirmModal}
        setOpenConfirmModal={setShowConfirmModal}
        setConfirmModalRes={setConfirmDelete}
        showCircularProgress={confirmDelete && showConfirmModal}
      />

      <AddEditMemberDrawer
        open={editMember}
        setOpen={setEditMember}
        head={"Edit Patient Details"}
        submitButtonText={"Save"}
        memberDetails={member}
        product={productForMapping}
      />
    </>
  );
};

export default MemberCard;
