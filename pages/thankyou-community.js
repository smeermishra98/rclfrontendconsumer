import React from "react";
import * as styles from "../styles/community.module.css";
import { useRouter } from "next/router";

function thankyou() {
  const router = useRouter();

  return (
    <div className={styles.community__thankyou__page}>
      <img
        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/cb05131c-3157-4962-9b6f-c00dd4ccf75b.png"
        alt=""
      />

      <h1>Your registration is successful</h1>
      <h5>ThankYou</h5>

      <button onClick={() => router.push("/community-sign-up")}>
        New Registration
      </button>
    </div>
  );
}

export default thankyou;
