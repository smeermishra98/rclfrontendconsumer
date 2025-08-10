import { useEffect } from "react"
import styles from "./dotsLoader.module.css"

const DotsLoader = () => {

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    return () => document.body.style.overflow = 'auto'
  }, [])

  return (
    <div className={styles.backdrop}>
      <div id='loader-dot-1' className={`${styles.dot} ${styles.dot1}`} />
      <div id='loader-dot-2' className={`${styles.dot} ${styles.dot2}`} />
      <div id='loader-dot-3' className={`${styles.dot} ${styles.dot3}`} />
    </div>
  )
}

export default DotsLoader;