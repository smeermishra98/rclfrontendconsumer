import React, { useState } from "react";
import InfoIcon from "@mui/icons-material/Info";

import styles from "./readings.module.scss";
import moment from "moment";
import Modal from "../../Modal/Modal";

interface IProps {
  parameterData: any;
}

const ReadingsTable: React.FC<IProps> = ({ parameterData }) => {
  const [showModal, setShowModal] = useState<boolean>(false);

  parameterData = parameterData.slice().sort((a: any, b: any) => {
    return a.booking_date.localeCompare(b.booking_date);
  }, [])

  parameterData = parameterData?.reverse();

  return (
    <>
      <div className={styles.readings}>
        {/* table head */}
        <div className={styles.readings__head__item}>
          <p>Date</p>
        </div>
        <div className={styles.readings__head__item}>
          <p className={styles.readings__head__item__value}>Value</p>
        </div>
        <div className={styles.readings__head__item}>
          <p>Normal Range</p>
          <div className={styles.readings__head__item__icon}>
            <InfoIcon
              onClick={() => setShowModal(true)}
              style={{ fill: "#7A7A7A" }}
            />
          </div>
        </div>

        {parameterData?.slice(0,6).map((item: any) => {
          return (
            <>
              <div className={styles.readings__data__item}>
                <p className={styles.readings__data__bookingDate}>
                  {moment(item?.booking_date).format("Do MMM YYYY")}
                </p>
              </div>
              <div className={styles.readings__data__item}>
                <p
                  className={styles.readings__data__value}
                  style={{
                    color: item?.is_highlighted ? "#E00646" : "#31CCB0",
                  }}
                >
                  {item?.parameter_value} { /* {item?.unit !== "-" ? item?.unit : ""} */ }
                </p>
              </div>
              <div className={styles.readings__data__item}>
                <p className={styles.readings__data__range}>
                  {item?.lower_bound} - {item?.upper_bound} {item?.unit !== "-" ? item?.unit : ""}
                </p>
              </div>
            </>
          );
        })}
      </div>
      <Modal open={showModal} setOpen={setShowModal}>
        <div className={styles.readings__modal}>
          <p>
            You are seeing multiple Normal Ranges as that is dependent on the
            type of machine that was used to assess the sample
          </p>
          <button type="button" onClick={() => setShowModal(false)}>
            Ok, Got it!
          </button>
        </div>
      </Modal>
    </>
  );
};

export default ReadingsTable;