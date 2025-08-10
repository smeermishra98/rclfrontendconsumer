import React from "react";
import Image from "next/legacy/image";
import { useRouter } from "next/router";

// styles
import styles from "./personaliseProductCard.module.css";

// External Assests
import BlueBGArrowIcon from "../../../assets/svg/darkBlueBGArrowIcon.svg";

const PersonaliseProductCard = ({ filtteredPrescriptions }) => {
  const router = useRouter();

  // handle redirection to my prescrition page
  const pushToMyPrescription = (data) => {
    router.query.prescription_id = data?.id;
    router.push(
      `/uploadprescription/prescribed-tests?prescription_id=${data?.id}`
    );
  };

  const funcUploadAgain = () => {
    const element = document.getElementById("choose_form");
    const ele__chooseFrom_mob = document.getElementById("choose_form__mobile");

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      ele__chooseFrom_mob.classList.add(styles.chooseFrom__highlight);
      setTimeout(() => {
        ele__chooseFrom_mob.classList.remove(styles.chooseFrom__highlight);
      }, [2500]);
    }
  };

  let waitingIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/bd07d23e-5a8b-4f0c-8708-804aaf34e7df.png";

  const getExpirationDays = (str) => {
    let todayDate = new Date();
    let expirationDate = new Date(str);
    let diffInTime = Math.round(
      (todayDate - expirationDate) / (1000 * 60 * 60 * 24)
    );
    return diffInTime;
  };

  return (
    <>
      <div className={styles.personalize__card__wrapper} id="personalize_card">
        {filtteredPrescriptions?.map((data, index) => {
          return getExpirationDays(data.created_at) <= 7 &&
            data?.name?.trim() ? (
            <div className={styles.personaliseProductCard} key={index}>
              <div className={styles.personaliseProductCard__text}>
                <span className={styles.personaliseProductCard__userName}>
                  {data?.name ?? "Guest"}
                </span>
                <p className={styles.personaliseProductCard__commonText}>
                  {data?.gudmed_status !== "Recieved from vendor" ? (
                    "“Please wait...your test will be ready soon. check here again soon”"
                  ) : data?.prescription_test?.length > 0 ? (
                    "“We've found the right tests for you.”"
                  ) : data?.error_msg ? (
                    <q>{data?.error_msg}</q>
                  ) : (
                    "“There were no tests in your prescription.”"
                  )}
                </p>
              </div>
              {data?.gudmed_status !== "Recieved from vendor" &&
              data?.prescription_test?.length < 1 ? (
                <div className={styles.personaliseProductCard__waiting}>
                  <Image
                    src={waitingIcon}
                    alt="loading..."
                    width={27}
                    height={41}
                    layout="responsive"
                  />
                </div>
              ) : (
                <div
                  className={styles.personaliseProductCard__btn}
                  onClick={() => {
                    data?.prescription_test?.length > 0
                      ? pushToMyPrescription(data)
                      : funcUploadAgain();
                  }}
                >
                  <span className={styles.personaliseProductCard__btnText}>
                    {data?.prescription_test?.length > 0
                      ? "Check Now"
                      : "Upload Again"}
                  </span>
                  <BlueBGArrowIcon
                    className={styles.personaliseProductCard__btnArrow}
                  />
                </div>
              )}
            </div>
          ) : null;
        })}
      </div>
    </>
  );
};

export default PersonaliseProductCard;
