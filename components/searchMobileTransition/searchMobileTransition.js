import { useEffect, useState } from "react";
import ShimmerCard from "../shimmerCard/shimmerCard";
import { scrollToTop } from "../../shared/utils";
import styles from "./searchMobileTransition.module.css"

const SearchMobileTransition = () => {

  const [showShimmers, setShowShimmers] = useState(false);

  useEffect(() => {

    let headerBottomBar = document.getElementById('mobile-header-bottom-bar');
    if (headerBottomBar) {
      headerBottomBar.style.
        setProperty('--search-mobile-header-bottom-offset', headerBottomBar.getBoundingClientRect().top + "px")
      headerBottomBar.classList.add(styles.headerBottomBar);

      document.getElementById('mobile-header-search-bar').classList.add(styles.searchBar);

      document.getElementById('mobile-header-upload-pres').classList.add(styles.uploadPres);

      document.getElementById('mobile-header-search-icon').classList.add(styles.searchIcon);

      let mobileBottomNavBar = document.getElementById('mobile-bottom-nav-bar');
      if (mobileBottomNavBar) {
        mobileBottomNavBar.classList.add(styles.fadeOut);
      }

      setTimeout(() => {
        setShowShimmers(true);
      }, 250);
    } else {
      setShowShimmers(true);
    }
    scrollToTop();
  }, [])

  return (
    <div className={styles.wrapper} >
      {showShimmers &&
        <div className={styles.shimmersCont}>
          <div className={styles.categoriesShimmerCont}>
            {Array.apply(null, Array(3)).map((val, index) => (
              <ShimmerCard
                key={"search-shimmer-category-" + index}
                cardHeight={'32px'}
                cardWidth={'110px'}
                cardBorderRadius={'16px'}
                forceShimmer={true}
              />
            ))}
          </div>
          <div className={styles.countShimmer}>
            <ShimmerCard
              cardHeight={'20px'}
              cardWidth={'170px'}
              cardBorderRadius={'4px'}
              forceShimmer={true}
            />
          </div>
          <div className={styles.cardsShimmerCont}>
            {Array.apply(null, Array(5)).map((val, index) => (
              <ShimmerCard
                key={"search-shimmer-package-card-" + index}
                cardHeight={'105px'}
                cardWidth={'90vw'}
                cardBorderRadius={'5px'}
                forceShimmer={true}
              />
            ))}
          </div>
        </div>}
    </div>

  )
}

export default SearchMobileTransition;