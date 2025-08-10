import AddEditMemberDrawerV5 from "../../AddEditMemberV5/AddEditMemberDrawerV5";
import { SwipeableDrawer } from "@mui/material";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux"
import { useCart } from "../../../src/providers/cart";

import { selectAddedMember, selectMembers } from "../../../src/slice/userSlice"

import { getDrawerAnchor, getDrawerHeight, getDrawerBorderRadius, ripple } from "../../../shared/utils";
import { RED_CART_V5_MESSAGES } from "../../../shared/variables";

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { RxCross2 } from "react-icons/rx";
import styles from "./AddEditPatients.module.css"

const EditPatients = ({ setOpen, setMemberToEdit, setOpenAddEditMember}) => {
  const { setErrorMessage, setError } = useCart()

  const members = useSelector(selectMembers);

  const patientClickHandler = (e, member) => {
    ripple(e, 250);
    if (member?.is_synced) {
      setErrorMessage(RED_CART_V5_MESSAGES.edit_member_not_allowed)
      setError(true);
    } else {
      setMemberToEdit(member);
      setOpenAddEditMember(true);
    }
  }

  const crossClickHandler = (e) => {
    setOpen(false);
  }

  return (
    <div className={styles.editPatients}>
      <div className={styles.editPatientsHead}>
        <h6>Edit Patient Details</h6>
        <RxCross2 onClick={crossClickHandler} />
      </div>
      <div className={styles.editPatientsList}>
        {members.map((member) => (
          <div
            key={member?.id}
            className={styles.editPatient}
            onClick={(e) => patientClickHandler(e, member)}
          >
            <p>{`${member?.first_name} | ${member?.customer_age} | ${member?.customer_gender}`}</p>
            <KeyboardArrowRightIcon />
          </div>
        ))}
      </div>
    </div>
  )
}

const EditPatientsDrawer = ({ open, setOpen, setMemberToEdit, setOpenAddEditMember }) => {
  return (
    <SwipeableDrawer
      anchor={getDrawerAnchor()}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => {
        setOpen(false)
      }}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight('420px'),
          borderRadius: getDrawerBorderRadius(),
        },
        "&.MuiDrawer-modal": {
          zIndex: "2100",
        },
      }}
    // ModalProps={{ keepMounted: false, disablePortal:true}}
    >
      <EditPatients
        setOpen={setOpen}
        setMemberToEdit={setMemberToEdit}
        setOpenAddEditMember={setOpenAddEditMember}
      />
    </SwipeableDrawer>
  )
}

const AddEditPatients = ({ currentStep }) => {

  const { membersToPackageIds } = useCart()
  const router = useRouter();
  const [openEditPatients, setOpenEditPatients] = useState(false);
  const [openAddEditMember, setOpenAddEditMember] = useState(false);
  const [addPackagesForMember, setAddPackagesForMember] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState(null);
  const members = useSelector(selectMembers);
  const addedMember = useSelector(selectAddedMember)

  useEffect(() => {
    if (currentStep === 1 && members?.length === 0) {
      addPatientHandler(null);
    }
  }, [currentStep, members])

  useEffect(() => {
    if (addPackagesForMember && !addedMember) {
      setAddPackagesForMember(false);
    }
  }, [addedMember])

  const editPatientHandler = (e) => {
    ripple(e, 250);
    setOpenEditPatients(true);
    window?.gtag("event", "rcl_edit_patients_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_edit_patients_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });

  }

  const addPatientHandler = (e) => {
    e && ripple(e, 250);
    (membersToPackageIds.length < 5) && setAddPackagesForMember(true);
    setOpenAddEditMember(true);
    //---------------event-----------------
    window?.gtag("event", "rcl_add_more_patients_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_add_more_patients_click", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });

  }

  return (
    <>
      <div className={styles.buttonsCont} style={{ marginTop: members?.length === 0 ? '0' : '20px' }}>
        <button onClick={editPatientHandler} style={{ display: members?.length === 0 ? 'none' : 'inline-block' }}>
          {/* <EditIcon /> */}
          <span>Edit patients</span>
        </button>
        <button onClick={addPatientHandler} style={{ width: members?.length === 0 ? '100%' : 'calc(100% - 16px)' }}>
          {/* <AddIcon fontSize="14px" /> */}
          <span>+ Add patient</span>
        </button>
      </div >

      <EditPatientsDrawer
        open={openEditPatients}
        setOpen={setOpenEditPatients}
        setMemberToEdit={setMemberToEdit}
        setOpenAddEditMember={setOpenAddEditMember}
      />

      <AddEditMemberDrawerV5
        open={openAddEditMember}
        setOpen={setOpenAddEditMember}
        memberDetails={memberToEdit}
        setMemberDetails={setMemberToEdit}
        head={memberToEdit ? "Edit Details" : "Add Patient"}
        submitButtonText={memberToEdit ? "Update" : "Add Patient"}
        addPackagesForMember={addPackagesForMember}
        // showDelete={true}
      />
    </>
  )
}

export {
  AddEditPatients as default,
  EditPatientsDrawer,
  EditPatients
}