import styles from "./desktopHeaderShimmer.module.css"

const DeskTopHeaderShimmer = () => {
  return (
    <div className={styles.shimmerHeaderContainer}>
      <div className={styles.shimmerHeaderTopBar}>
        <span className={`${styles.shimmerHeaderLogo} ${styles.shimmerEffect}`} />
        <div className={styles.shimmerHeaderTopSpansContainer} >
          {Array.apply(null, Array(4)).map((val, index) => (
            <span key={index} className={`${styles.shimmerHeaderTopSpan} ${styles.shimmerEffect}`} />
          ))}
        </div>
      </div>
      <div className={styles.shimmerHeaderNavBar}>
        {Array.apply(null, Array(4)).map((val, index) => (
          <span key={index} className={`${styles.shimmerHeaderNavSpan} ${styles.shimmerEffect}`} />
        ))}
      </div>
    </div>
  )
}

export default DeskTopHeaderShimmer;