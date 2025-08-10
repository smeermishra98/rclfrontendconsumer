import DeskTopHeaderShimmer from "../../Header/desktopHeaderShimmer"
import styles from "./searchDesktopShimmerCard.module.css"

const SearchDesktopShimmerCard = () => {
  return (
    <div className={styles.shimmerCard}>
      <div className={`${styles.shimmerCardTop} ${styles.shimmerEffect}`}></div>
      <div className={styles.shimmerCardUSPContainer}>
        {Array.apply(null, Array(3)).map((val, index) => (
          <span key={index} className={`${styles.shimmerCardUSP} ${styles.shimmerEffect}`} />
        ))}
      </div>
      <div className={`${styles.shimmerCardPrice} ${styles.shimmerEffect}`}></div>
    </div>
  )
}

const SearchDesktopShimmer = ({desktopHeaderShimmer}) => {
  return (
    <>
      {desktopHeaderShimmer &&<DeskTopHeaderShimmer />}
      <div className={styles.shimmerCardsContainer}>
        {Array.apply(null, Array(9)).map((val, index) => (
          <SearchDesktopShimmerCard key={index} />
        ))}
      </div>
    </>
  )
}

SearchDesktopShimmer.defaultProps={
  desktopHeaderShimmer:true
}

export {
  SearchDesktopShimmer as default,
  SearchDesktopShimmerCard
}