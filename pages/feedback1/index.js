import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";
import * as styles from "./feedback1.module.css";

const Feedback2 = (props) => {
  const router = useRouter();
  //   const history = useHistory();
  return (
    <>
      <div className={styles.feedbackMain2}>
        <Image
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/54ef4a5f-403f-4dad-b3cb-e8a6bef34793.png"
          alt="FeedbackImageAlt"
          width={250}
          height={250}
        />
        <span>
          {props?.alreadyExists
            ? "Your feedback has already been submitted "
            : "Thank you for your feedback"}
        </span>

        <button type="button" onClick={() => router.push("/")}>
          BACK TO HOMEPAGE
        </button>
      </div>
    </>
  );
};
export default Feedback2;
