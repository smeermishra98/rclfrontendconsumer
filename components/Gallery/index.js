import React from "react";
import * as styles from "./Gallery.module.css";
import Carousel from "react-multi-carousel";
import { CarouselCustomLeftArrow, CarouselCustomRightArrow } from "../SearchAccordion/CarouselCustomArrows/CarouselCustomArrows"

const Gallery = () => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3001 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1025 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 465 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const videos = [
    "https://www.youtube.com/embed/eAEDIWDSLRY",
    // "https://www.youtube.com/embed/NX6voPldn3o",
    "https://www.youtube.com/embed/NX6voPldn3o",
    "https://www.youtube.com/embed/2-Ne8pwV0VQ?rel=0",
    "https://www.youtube.com/embed/1GAwzyiy1r4?rel=0",
    "https://www.youtube.com/embed/bm8aW3Rv2SY?rel=0",
    "https://www.youtube.com/embed/CrhyyfJpUs8?rel=0",
    //  "https://www.youtube.com/embed/F7cSJj3YdCk?rel=0",
    "https://www.youtube.com/embed/P0MRhFxjD8E?rel=0",
  ];
  return (
    <div className={styles.container}>
      <h4 className={styles.galleryHeading}>Gallery</h4>
      <div className={styles.videoContainer}>
        <Carousel
          swipeable={true}
          draggable={false}
          showDots={false}
          responsive={responsive}
          // ssr={true} // means to render carousel on server-side.
          infinite={false}
          autoPlay={false}
          autoPlaySpeed={4500}
          transitionDuration={300}
          deviceType={"mobile"}
          containerClass={styles.carouselContainer}
          // itemClass={packagesStyles.carouselItem}
          customLeftArrow={<CarouselCustomLeftArrow mobileArrows={true} />}
          customRightArrow={<CarouselCustomRightArrow mobileArrows={true} />}
        >
          {videos.map((val, i) => {
            return (
              <div key={i} className={styles.iframeContainer}>
                <iframe
                  className={styles.iframe}
                  src={val}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            );
          })}
        </Carousel>
      </div>
    </div>
  );
};
export default Gallery;
