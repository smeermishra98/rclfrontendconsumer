import React from "react"
import Modal from '@mui/material/Modal';

const AlertModal = ({ alertMessage, setAlertMessage }) => {

  return (
    <Modal
      open={alertMessage && true}
      onClose={() => setAlertMessage("")}
      mid
    >
      <div
        style={{
          padding: "2rem",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: 'translate(-50%, -50%)',
          minHeight: "10rem",
          minWidth: "10rem",
          width: "70vw",
          maxWidth: "100rem",
          background: "white",
          textAlign: "center",
          borderRadius: "5px",
        }}
      >
        <p
          style={{
            lineHeight: "2.4rem",
            fontSize: "2.2rem",
            fontWeight: "500",
            fontFamily: "Jost",
            marginBottom: "2rem",
            wordBreak: "break-word",
          }}
        >
          {alertMessage}
        </p>
        <button
          type="button"
          onClick={() => setAlertMessage("")}
          style={{
            padding: "1rem 2rem",
            color: "white",
            backgroundColor: "#e5184e",
            fontSize: "2.5rem",
            borderRadius: "8px",
            fontWeight: "600",
            border: "none",
            boxShadow: "2px 2px 3px #00000047"
          }}
        >
          OK
        </button>
      </div>
    </Modal>
  )
}

AlertModal.defaultProps = {
  open: true,
  setOpen: () => { },
  alertMessage: "Something Went Wrong",
}

export default AlertModal;