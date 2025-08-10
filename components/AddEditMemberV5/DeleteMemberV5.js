import React, { useEffect } from "react";
import { SwipeableDrawer, CircularProgress } from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
// import { useCart } from "../../src/providers/cart";

import {
  deleteMember,
  selectDeleteMemberResponse,
  resetDeleteMemberResponse,
} from "../../src/slice/userSlice";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
} from "../../shared/utils";

import { RxCross2 } from "react-icons/rx";
import styles from "./DeleteMemberV5.module.css";

const DeleteMemberV5 = ({
  setOpenDelete,
  setOpenAddEditMember,
  memberDetails,
}) => {
  const dispatch = useDispatch();
  // const { cart, removePackagesFromMember, loading } = useCart();
  const delMemberLoading = useSelector((state) => state.user?.memberLoading);
  const userToken = useSelector(
    (state) => state.loginPageSlice?.userDetails?.user?.token
  );

  const delMemberResponse = useSelector(selectDeleteMemberResponse);

  const resetDeleteMember = () => {
    dispatch(resetDeleteMemberResponse());
    setOpenAddEditMember(false);
    setOpenDelete(false);
  };

  useEffect(() => {
    if (delMemberResponse?.status === "Deleted") {
      resetDeleteMember();

      // let packagesToRemove = [];
      // cart.forEach((cartItem) => {
      //   if (cartItem.members.some((member) => member.id === memberDetails?.id))
      //     packagesToRemove.push(cartItem?.product?.id)
      // })
      // packagesToRemove?.length ? removePackagesFromMember(packagesToRemove, memberDetails?.id) : resetDeleteMember()
    }
  }, [delMemberResponse]);

  // useEffect(() => {
  //   if (!loading && delMemberResponse) {
  //     resetDeleteMember();
  //   }
  // }, [loading])

  const deleteHandler = () => {
    const data = {
      token: userToken,
      id: memberDetails?.id,
    };

    dispatch(deleteMember(data));
  };

  return (
    <div className={styles.delete__member__modal__wrapper}>
      <div className={styles.top}>
        <h2>Delete member</h2>

        <div className={styles.close}>
          <RxCross2
            onClick={() => {
              setOpenDelete(false);
            }}
          />
        </div>
      </div>

      <div className={styles.seperate}></div>

      <div className={styles.bottom}>
        <p>Are you sure you want to delete this member?</p>

        <div className={styles.btn__wrapper}>
          <button onClick={() => deleteHandler()} disabled={delMemberLoading}>
            {delMemberLoading ? (
              <CircularProgress
                size={15}
                thickness={6}
                style={{ color: "#0E3F6C" }}
              />
            ) : (
              "Yes"
            )}
          </button>
          <button
            onClick={() => {
              setOpenDelete(false);
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};

const DeleteMemberDrawerV5 = ({
  openDelete,
  setOpenDelete,
  setOpenAddEditMember,
  memberDetails,
}) => {
  return (
    <SwipeableDrawer
      anchor={getDrawerAnchor()}
      open={openDelete}
      onOpen={() => setOpenDelete(true)}
      onClose={() => {
        setOpenDelete(false);
      }}
      sx={{
        "& .MuiDrawer-paper": {
          // height: getDrawerHeight(),
          borderRadius: getDrawerBorderRadius(),
        },
        "&.MuiDrawer-modal": {
          zIndex: "2100",
        },
      }}
    >
      <DeleteMemberV5
        setOpenDelete={setOpenDelete}
        setOpenAddEditMember={setOpenAddEditMember}
        memberDetails={memberDetails}
      />
    </SwipeableDrawer>
  );
};

export { DeleteMemberV5 as default, DeleteMemberDrawerV5 };
