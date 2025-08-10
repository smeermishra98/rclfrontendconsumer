import React from "react";
import Modal from "@mui/material/Modal";
import styles from "./DeleteModal.module.css";
import { deletePrescription } from "../../../src/slice/uploadPrescriptionSlice-v2";
import { useDispatch, useSelector } from "react-redux";

function DeleteModal({ open, setOpen, presId, memberId }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.loginPageSlice.userDetails?.user);

  const handleClose = () => setOpen(false);

  const deletePrescriptionHandler = () => {
    const data = {
      id: presId,
      token: user?.token,
      activeMemberId: memberId,
    };

    dispatch(deletePrescription(data));

    window.gtag("event", "rx_delete_prescription", {
      page_title: "Upload Prescription",
    });
  };

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className={styles.delete__wrapper}>
          <p>Are you sure you want to delete this prescription?</p>

          <div>
            <button onClick={() => deletePrescriptionHandler()}>Yes</button>
            <button onClick={() => handleClose()}>No</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default DeleteModal;
