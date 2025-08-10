import React, { useState, useEffect } from "react";
import { Dialog } from "@mui/material";

import styles from "./bmi.module.css";

const ProgressModal = ({ setIsModalOpen, isModalOpen, router }) => {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        if(window.screen.width > 767) {
            setIsMobile(false);
        } else {
            setIsMobile(true);
        }
    }, []);

  return (
    <div className={styles.progressModal}>
      <Dialog
        style={{ width: "100%" }}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        PaperProps={{ sx: { width: "100%", maxWidth: !isMobile ? "40%" : "80%" } }}
      >
        <div className={styles.progressModal__head}>
          <h3>You will lose all progress!</h3>
          <p>Are you sure you want to exit?</p>
        </div>

        <div className={styles.progressModal__btns}>
          <button type="button" className={styles["progressModal__btns--no"]} onClick={() => setIsModalOpen(false)}>No</button>
          <button type="button" className={styles["progressModal__btns--yes"]} onClick={() => router.back()}>Yes</button>
        </div>
      </Dialog>
    </div>
  );
};

export default ProgressModal;
