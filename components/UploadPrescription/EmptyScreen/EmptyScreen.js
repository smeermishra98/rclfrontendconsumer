import React from "react";
import styles from "./EmptyScreen.module.css";
import Image from "next/image";
import { useRouter } from "next/router";

function EmptyScreen({ height, width, head }) {
  let emptyIcon =
    "https://staticcdn.redcliffelabs.com/media/gallary-file/None/958fde36-5a3b-4a46-bb01-b43f480143b6.png";

  const router = useRouter();

  return (
    <div className={styles.empty__screen__container}>
      <Image
        src={emptyIcon}
        height={height}
        width={width}
        alt="No Prescription"
      />

      <p> {head} </p>

      <button
        onClick={() => {
          router.push("/uploadprescription");
          // Track Moengage event
          window.Moengage?.track_event("rcl_upload_prescription_click", {
            version: "v5",
          });
        }}
      >
        Upload Prescription
      </button>
    </div>
  );
}

EmptyScreen.defaultProps = {
  height: 40,
  width: 40,
  head: "There are no prescriptions! ",
};

export default EmptyScreen;
