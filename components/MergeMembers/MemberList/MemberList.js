import React from "react";
import styles from "./MemberList.module.css";
import { Drawer } from "@mui/material";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  isMobile,
} from "../../../shared/utils";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import { selectMembers } from "../../../src/slice/userSlice";
import { useDeviceType } from "../../../customHooks";

function MemberList({
  open,
  setOpen,
  setOpenPrimaryMemberModal,
  checkedState,
  setCheckedState,
  setMessage,

  setAlertOpenModal,
}) {
  const members = useSelector(selectMembers);

  const deviceType = useDeviceType();

  const handleOnChange = (member) => {
    let arr = [...checkedState];

    if (arr.includes(member)) {
      let elIndex = arr.indexOf(member);
      arr.splice(elIndex, 1);
    } else {
      arr.push(member);
    }

    setCheckedState([...arr]);
  };

  const submitHandler = () => {
    if (checkedState?.length < 2) {
      setMessage("Please select 2 members");
    } else {
      setOpen(false);
      setOpenPrimaryMemberModal(true);
    }
  };

  return (
    <>
      <Drawer
        anchor={getDrawerAnchor()}
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => {
          setAlertOpenModal(true);
        }}
        sx={{
          "& .MuiDrawer-paper": {
            borderRadius: getDrawerBorderRadius(),
            overflowY: isMobile() ? "visible" : "scroll",
          },
          "&.MuiDrawer-modal": {
            zIndex: "2100",
            width: deviceType !== "mobile" && "450px",
          },
        }}
        ModalProps={{ keepMounted: false, disablePortal: false }}
      >
        <div className={styles.member__list__wrapper}>
          <div className={styles.top}>
            <h2>Merge Patients</h2>
            <div>
              <RxCross2
                size={18}
                onClick={() => {
                  setAlertOpenModal(true);
                }}
              />
            </div>
          </div>
          
          <div className={styles.seperate}></div>
          <div className={styles.bottom}>
            <h2>Select patients to be merged into one</h2>
            <p>Use the functionality to combine duplicate patient profiles into a single unified record for the same patient</p>

            <div className={styles.members__list}>
              {members?.map((member, index) => (
                <div key={member?.id} className={styles.mono__member}>
                  <p>{member?.first_name} {member?.last_name ?? null} | {member?.customer_age} | {member?.customer_gender}</p>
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
                    type="checkbox"
                    name=""
                    id=""
                    checked={checkedState?.includes(member)}
                    onChange={() => handleOnChange(member)}
                    // disabled={
                    //   !checkedState?.includes(member) &&
                    //   checkedState?.length === 2
                    // }
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                submitHandler();
              }}
            >
              Proceed
            </button>
          </div>
          ;
        </div>
      </Drawer>
    </>
  );
}

export default MemberList;
