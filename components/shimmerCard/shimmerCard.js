import Image from "next/legacy/image"
import { useEffect, useState } from "react"

import RedcliffeLogo from "../../assets/images/redcliffe-logo-blue.webp"
import { RED_SCREEN_SIZES } from "../../shared/variables"
import styles from "./shimmerCard.module.css"

const ShimmerCard = ({ cardHeight, cardWidth, cardBorderRadius, forceShimmer, style }) => {

  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    window.screen.width > RED_SCREEN_SIZES.XS_MAX_WIDTH && setIsMobile(false);
  }, [])

  return (
    <>
      {(!forceShimmer && isMobile) ? (
        <div className={styles.shimmerNewCont}>
          <div className={styles.shimmerEffectNew} />
          <div className={styles.logoCont}>
            <Image src={RedcliffeLogo} alt="logo" />
          </div>
        </div>
      ) : (
        <div
          className={styles.shimmerEffect}
          style={style  ?? {
            height: cardHeight ?? (isMobile ? '20rem' : '40rem'),
            width: cardWidth ?? 'min(1200px, 90vw)',
            borderRadius: cardBorderRadius ?? "10px",
          }}
        />
      )}
    </>
  )
}

ShimmerCard.defaultProps = {
  // cardHeight: "10rem",
  // cardWidth: "5rem",
  // cardBorderRadius: '5px',
  forceShimmer: false,
}

export default ShimmerCard;