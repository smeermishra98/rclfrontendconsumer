import React from "react"
import * as styles from "./callUs.module.css"
import { useRouter } from "next/router"

const CallUs = () => {
  const router = useRouter();

  return (
    <div className={`${styles.container}`}>
      <a href="tel:+918988988787" className={styles.content}>
        <span
          className={styles.text}
        >
          Call us at
        </span>
        <span
          className={styles.number}
        >
          {router.pathname.includes("/imaging") ? "898 898 0101" : "898 898 8787"}
        </span>
      </a>
    </div>
  )
}

export default CallUs;