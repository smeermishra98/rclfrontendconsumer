import React from "react"
import * as CallStyles from "./CallUs.module.css"
import { useRouter } from "next/router"

const CallUs = () => {
  const router = useRouter();

  return (
    <div className={`${CallStyles.container}`}>
      <a href="tel:+918988988787" className={CallStyles.content}>
        <span
          className={CallStyles.text}
        >
          Call us at
        </span>
        <span
          className={CallStyles.number}
        >
          {router.pathname.includes("/imaging") ? "898 898 0101" : "898 898 8787"}
        </span>
      </a>
    </div>
  )
}

export default CallUs;