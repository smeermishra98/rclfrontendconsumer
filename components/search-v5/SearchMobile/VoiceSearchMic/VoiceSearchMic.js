import React from "react";
import styles from "./VoiceSearchMic.module.scss";

import { Modal, Box, Fade, Backdrop } from "@mui/material";

const VoiceSearchMic = () => {
  return <div className={styles.voiceSearchMic}></div>;
};

const VoiceSearchMicModal = ({ openVoiceSearchModal, setOpenVoiceSearchModal }) => {
  return (
    <Modal
      open={openVoiceSearchModal}
      onClose={() => setOpenVoiceSearchModal(false)}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={openVoiceSearchModal}>
        <Box className={styles.centre}>
          <VoiceSearchMic />
        </Box>
      </Fade>
    </Modal>
  );
};

export { VoiceSearchMicModal as default, VoiceSearchMic };
