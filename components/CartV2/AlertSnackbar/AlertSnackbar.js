import { useEffect, useState } from "react";
import styles from "./AlertSnackbar.module.css";

const AlertSnackbar = ({
  message,
  setMessage,
  autoHideTime,
  elemId,
  direction,
  directionOffest,
}) => {
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [autoHideTimeoutId, setAutoHideTimeoutId] = useState("");

  useEffect(() => {
    if (message) {
      setSnackbarMessage(message);
      let ele = document.getElementById("red-alert-snackbar");
      if (ele) {
        // ele.innerText = message
        ele.style.bottom = "85px";
      }

      autoHideTimeoutId && clearTimeout(autoHideTimeoutId);
      let id = setTimeout(() => {
        setMessage("");
        setSnackbarMessage("");
      }, autoHideTime);
      setAutoHideTimeoutId(id);
    } else {
      let ele = document.getElementById("red-alert-snackbar");
      if (ele) {
        ele.style.bottom = "-35px";
        setSnackbarMessage("");
      }
    }
  }, [message]);

  // const handleClose = () => {
  //   let ele = document.getElementById('red-alert-snackbar)
  //   if (ele)
  //     ele.classList.add(styles.snackbarDown)

  //   setTimeout(() => {
  //     setMessage("")
  //   }, [500])
  // }

  // const clickHandler = (e) => {
  //   if (e.target !== e.currentTarget) {
  //     handleClose()
  //   }
  // }

  // useEffect(() => {
  //   setTimeout(() => {
  //     handleClose();
  //   }, autoHideTime)

  //   setTimeout(() => {
  //     document.addEventListener('click', clickHandler)
  //   }, 500)

  //   return () => {
  //     console.log('component unmount');
  //     document.removeEventListener('click', clickHandler);
  //   }
  // }, [])

  return (
    <div
      // id={"red-alert-snackbar-" + elemId}
      id={"red-alert-snackbar"}
      className={`${styles.messageCont}`}
    >
      {snackbarMessage}
    </div>
  );
};

AlertSnackbar.defaultProps = {
  autoHideTime: 5000,
  elemId: "",
};

export default AlertSnackbar;
