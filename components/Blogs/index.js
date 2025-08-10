import moment from "moment";
import Image from "next/legacy/image";
import { useRouter } from "next/router";
import React from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import Carousel from "react-multi-carousel";
import * as styles from "./Blogs.module.css";

const Blogs = (props) => {

  const router = useRouter();
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div className={styles.container}>
      <div className="container">
        <div className="head">
          <div className="heading">Blogs</div>
        </div>
        <div className={styles.cards}>
          <Carousel
            swipeable={true}
            draggable={false}
            showDots={false}
            responsive={responsive}
            infinite={true}
            autoPlay={true}
            autoPlaySpeed={2500}
            transitionDuration={200}
            deviceType={"tablet"}
          >
            {props.props.map((card) => {
              return (
                <div key={card?.id} className={styles.card}>
                  <div className={styles.cardImage}>
                    <Image
                      width={327}
                      height={215}
                      src={
                        card?.image ? card?.image : "https://redcliffelabs.com"
                      }
                      alt=""
                    />
                  </div>
                  <hr />
                  <div className={styles.cardBottom}>
                    <div className={styles.cardTitle}>{card?.blog_name}</div>
                    <div className={styles.authorNdate}>
                      <span className={styles.author}>{card.author_name}</span>
                      <span className={styles.date}>
                        {moment(card.created_at).format("Do MMM  YYYY")}
                      </span>
                    </div>
                    <div className={styles.desc}>
                      {card.description.length < 70
                        ? card.description
                        : `${card.description.substring(0, 70)}...`}
                    </div>
                    <div
                      onClick={() => {
                        router.push(`/blog/${card.slug}`);
                      }}
                      className={styles.readMore}
                    >
                      Read More &nbsp; <HiOutlineArrowNarrowRight />
                    </div>
                  </div>
                </div>
              );
            })}
          </Carousel>
        </div>
      </div>
    </div>
  );
};
export default Blogs;
