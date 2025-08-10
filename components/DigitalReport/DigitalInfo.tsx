import React, { useEffect } from "react";
import { useRouter } from "next/router";

import styles from "./digital.module.scss";
import Wrapper from "./Wrapper";
import moment from "moment";

interface IProps {
  showAbnormalValues: boolean;
  setShowAbnormalValues: React.Dispatch<React.SetStateAction<boolean>>;
  bookingDetails: any;
}

const DigitalInfo: React.FC<IProps> = ({
  showAbnormalValues,
  setShowAbnormalValues,
  bookingDetails,
}) => {
  const router = useRouter();

  const { abnormal } = router.query;

  useEffect(() => {
    setShowAbnormalValues(abnormal === "1");
  }, [abnormal])

  return (
    <Wrapper className={styles.digital__info}>
      <div className={styles["digital__info--date"]}>
        <p>
          Test Date:{" "}
          <span>
            {bookingDetails?.created_at ? moment(bookingDetails?.created_at).format("Do MMM YYYY") : "---/---/---"}
          </span>
        </p>
      </div>
      <div className={styles["digital__info--switch"]}>
        <p>Abnormal Values Only</p>
        <div
          className={styles["digital__info--btn"]}
          onClick={() =>{
            setShowAbnormalValues((prev) => !prev)
            router.replace({
              query: { ...router.query, abnormal: showAbnormalValues ? 0 : 1 },
            });
          }}
          style={showAbnormalValues ? { borderColor: "#E00646" } : {}}
        >
          <div
            style={
              showAbnormalValues
                ? {
                    transition: "margin-left .3s ease-in-out",
                    marginLeft: "12px",
                    background: "#E00646",
                  }
                : {}
            }
          />
        </div>
      </div>
    </Wrapper>
  );
};

export default DigitalInfo;
