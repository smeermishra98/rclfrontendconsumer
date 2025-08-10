import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import { useEffect, useState } from "react";
import styles from "./InfoBar.module.css";
import CloseIcon from '@mui/icons-material/Close';

const InfoBar = ({ SetupdateMessage, payableAndPaidAmountDiff }) => {
  const [message, setMessage] = useState("");

  useEffect(() => { 
    payableAndPaidAmountDiff >=0
      ? setMessage(`Price has been updated for additional changes in the booking`)
      : setMessage(`<a href="tel:8988980606"> Please call </a> our experts to initiate refund process.`)
  }, [payableAndPaidAmountDiff]);

  return (
    <div className={styles.InfoBox}>
      <div className={styles.InfoBar}>
        <InfoRoundedIcon
          className={styles.infoIcon}
        />
        <p dangerouslySetInnerHTML={{
          __html: message
        }}></p>
        <span>
          <CloseIcon
            className={styles.CloseIcon}
            style={{ cursor: "pointer" }}
            onClick={() => SetupdateMessage(false)}
          />
        </span>
      </div>

    </div>
  );
};

export default InfoBar;