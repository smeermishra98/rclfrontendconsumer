import { useEffect } from "react"
import styles from "./shimmerPageLoader.module.css"

const ShimmerPageLoader = ({ routeChange }) => {

  useEffect(() => {
    if (routeChange)
      document.body.style.overflow = 'hidden'

    return () => {
      if (routeChange)
        document.body.style.overflow = 'auto'
    }
  }, [])

  return (
    <div className={styles.cont}>
      <div className={`${styles.blockCont} ${styles.block1} ${styles.shimmerEffect}`} />
      {Array.from(Array(2), x => null).map((val, index) => (
        <div key={index} className={`${styles.blockCont} ${styles.block2} ${styles.shimmerEffect}`} />
      ))}
      <div className={styles.sqrsCont}>
        {Array.from(Array(3), x => null).map((val, index) => (
          <div key={index} className={`${styles.sqrBlock} ${styles.shimmerEffect}`} />
        ))}
      </div>
      {Array.apply(null, Array(5)).map((val, index) => (
        <span key={index} className={`${styles.blockCont} ${styles.block3} ${styles.shimmerEffect}`} />
      ))}
    </div>
  )
}

ShimmerPageLoader.defaultProps = {
  routeChange: true,
}

export default ShimmerPageLoader;