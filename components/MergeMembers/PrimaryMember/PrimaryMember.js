import React from "react";
import styles from "../MemberList/MemberList.module.css";
import { SwipeableDrawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  isMobile,
} from "../../../shared/utils";
import { RxCross2 } from "react-icons/rx";

function PrimaryMember({
  open,
  setOpen,
  setOpenConfirmModal,
  selectMember,
  setSelectMember,
  members,
  setMessage,
  setAlertOpenModal
}) {

  return (
    <>
      <SwipeableDrawer
        anchor={getDrawerAnchor()}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
         setAlertOpenModal(true)
        }}
        sx={{
          "& .MuiDrawer-paper": {
            // height: getDrawerHeight(),
            borderRadius: getDrawerBorderRadius(),
            overflowY: isMobile() ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
          },
        }}
        ModalProps={{ keepMounted: false, disablePortal: false }}
      >
        <div className={styles.member__list__wrapper}>
          <div className={styles.top}>
            <h2>Select Primary Patient</h2>

            <div>
              <RxCross2
                size={18}
                onClick={() => {
                 setAlertOpenModal(true)
                }}
              />
            </div>
          </div>
          <div className={styles.seperate}></div>

          <div className={styles.bottom}>
            <p>Patient with correct credentials</p>

            <div className={styles.members__list}>
              {members?.map((member) => (
                <div key={member?.id} className={styles.mono__member}>
                  <p>{member?.first_name} {member?.last_name ?? null} | {member?.customer_age ?? ""} | {member?.customer_gender ?? ""}</p>
                  {/* <div>
                    <p>
                      {member?.first_name} {member?.last_name ?? null}
                    </p>
                    <div className={styles.vertical__line} />

                    <p>{member?.customer_age}</p>
                    <div className={styles.vertical__line} />

                    <p>{member?.customer_gender}</p>
                  </div> */}
                  <input
                    type="radio"
                    name="primary_member"
                    id=""
                    value={member}
                    checked={selectMember === member}
                    onChange={() => setSelectMember(member)}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                if (selectMember) {
                  setOpen(false);
                  setOpenConfirmModal(true);
                } else {
                  setMessage("Please select a primary member");
                }
              }}
            >
              Merge Patients
            </button>
          </div>
        </div>
      </SwipeableDrawer>
    </>
  );
}

export default PrimaryMember;
