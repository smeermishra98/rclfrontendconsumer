// CSS
import styles from "./testimonialsCard.module.css";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
// react libraries
import Image from "next/legacy/image";
import { getCity } from "../../../../src/slice/citySlice";

const TestimonialsNew = (userData) => {
  const city = useSelector(getCity);
  const Capitalize = (word) => {
    return `${word.substring(0, 1).toUpperCase()}${word.substring(1)}`;
  };
  const router = useRouter();
  let userImg = userData.testimonialData?.image;
  let commonUserImg =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/9b79107d-f8a2-487c-a205-c08011979e2e.svg";
  let starImg =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/585d9c29-7833-445e-8b8b-c0c658540790.svg";
  return (
    <div className={styles.tcard}>
      <div className={styles.user}>
        <div className={styles.userPic}>
          <Image
            src={userImg ? userImg : commonUserImg}
            width={33}
            height={33}
            layout="responsive"
            alt="User Image"
          />
        </div>
        <div className={styles.userName}>
          <span>{userData?.testimonialData?.author_name}</span>
          <span>
            {userData.testimonialData?.age
              ? userData.testimonialData?.age
              : ""}
            {/* {Capitalize(city)} */}
          </span>
        </div>
      </div>
      <div className={styles.stars}>
        <div className={styles.star}>
          <Image
            src={starImg}
            width={19}
            height={18}
            layout="responsive"
            alt="Rating Star"
          />
        </div>
        <div className={styles.star}>
          <Image
            src={starImg}
            width={19}
            height={18}
            layout="responsive"
            alt="Rating Star"
          />
        </div>
        <div className={styles.star}>
          <Image
            src={starImg}
            width={19}
            height={18}
            layout="responsive"
            alt="Rating Star"
          />
        </div>
        <div className={styles.star}>
          <Image
            src={starImg}
            width={19}
            height={18}
            layout="responsive"
            alt="Rating Star"
          />
        </div>
        <div className={styles.star}>
          <Image
            src={starImg}
            width={19}
            height={18}
            layout="responsive"
            alt="Rating Star"
          />
        </div>
      </div>
      <div className={styles.userSaid}>
        <p>{userData?.testimonialData?.description}</p>
      </div>
    </div>
  );
};

export default TestimonialsNew;
