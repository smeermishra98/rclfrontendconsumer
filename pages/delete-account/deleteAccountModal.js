import React from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import styles from "./deleteModal.module.css";
import { useRouter } from "next/router";
import { CircularProgress } from "@mui/material";
const DeleteAccountModal = ({
  open,
  closeModal,
  deviceType,
  deletePersonAccount,
  route,
  deleteAccountReq
}) => {
  const router = useRouter();
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
   
    bgcolor: "background.paper",
    boxShadow: 24,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "15px",
  };
  return (
    <Modal
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      open={open}
      onClose={closeModal}
      onOpen={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <div className={styles.modal_container}>
          <h5>Are you sure you want to delete your account?</h5>
          <h6>
            Deleting your account will remove all of your information from our
            database. This cannot be undone.
          </h6>
          <div>
            <button disabled={deleteAccountReq} onClick={() => router.push("/")}>
              No, keep my account
            </button>
            <button disabled={deleteAccountReq} onClick={() => deletePersonAccount()}>
              {deleteAccountReq ? <CircularProgress size="20px" /> : "Yes, delete permanently"}
            </button>
          </div>
        </div>
      </Box>
    </Modal>
  );
};

export default DeleteAccountModal;
