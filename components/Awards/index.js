import { useEffect, useRef, useState } from "react";
import Footer from "../Footer";
import Header from "../HeaderV5/Header.js";
import styles from "./Awards.module.scss";
import axios from "axios";
import Image from "next/image.js";
import { useDeviceType } from "../../customHooks";
import "react-multi-carousel/lib/styles.css";
import CommonCarousel from "../CommonCarousel/CommonCarousel.js";
import LinkIcon from "../../assets/svg/Awards-icon.svg";
import { useRouter } from "next/router.js";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

function Awards() {
  const responsive = {
    mobile: {
      breakpoint: { max: 480, min: 0 },
      items: 1,
    },
  };
  const deviceType = useDeviceType();
  const yearsRefs = useRef({});
  const [active, setActive] = useState("All");
  const [awards, setAwards] = useState();
  const [years, setYears] = useState([]);
  const [gallery, setGallery] = useState([]);
  const yearSectionOffset = -150;

  const [scrollHeight, setScrollHeight] = useState(10);
  const [expanded, setExpanded] = useState(false);
  const [id, setId] = useState(-1);
  const [userAgent, setUserAgent] = useState("");
  const router = useRouter();

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  useEffect(() => {
    setUserAgent(getUserAgent(window.navigator.userAgent));
  }, []);

  const toggleExpansion = (ids) => {
    if (ids === id) {
      setId(-1);
      setExpanded(false);
      return;
    }
    setId(ids);
    setExpanded(true);
  };

  useEffect(() => {
     
    const handleScroll = () => {
      const scroll = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
        let scrolled=0;
        if(scroll>80)
          scrolled = (scroll / height) * 100+20;
        if(scroll > 300){
          scrolled = (scroll / height) * 100+22;
        }
        if(scroll > 500){
          scrolled = (scroll / height) * 100+24;
        }
        if(scroll > 800){
          scrolled = (scroll / height) * 100+27;
        }
        if(scroll > 1000){
          scrolled = (scroll / height) * 100+30;
        }
        if(scroll > 1200){
          scrolled = (scroll / height) * 100+32;
        }
        if(scroll > 1400){
          scrolled = (scroll / height) * 100+35;
        }
        if(scroll > 1600){
          scrolled = (scroll / height) * 100+38;
        }
      if(scrolled === 0){
        setScrollHeight(21)
      }
      else if (scrolled >= 19 && scrolled <= 99.9) {
        setScrollHeight(scrolled);
      } else if (scrolled >= 100 ) {
        setScrollHeight(100);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    axios
      .get(`${process.env.CMS_URL}/api/slugs`, {
        params: {
          filters: {
            slug: {
              $eq: "awardpage",
            },
          },
        },
        headers: {
          Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        const data = response?.data?.data[0]?.attributes?.awards;
        const bottomBanner = data.map((obj) => obj.bottom_banner).flat();
        setGallery(bottomBanner);

        setAwards(
          data.slice().sort((a, b) => parseInt(b.date) - parseInt(a.date))
        );
        const yearsSet = new Set();
        data.forEach((item) => {
          // Assuming 'date' is the key containing the date information
          const year = new Date(item.date).getFullYear();
          yearsSet.add(year);
        });

        // Convert set to array
        const yearsArray = Array.from(yearsSet);

        // Update state with unique years
        setYears(yearsArray);
      })
      .catch((error) => {
        console.error("Error fetching API:", error);
      });
  }, []);
  const scrollToYear = (year) => {
    if (year === "All") {
      // Scroll to the top of the container
      setActive("All");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (yearsRefs.current[year]) {
      // Scroll to the specific year section with the offset
      const offsetTop = yearsRefs.current[year].offsetTop - yearSectionOffset;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
      setActive(year);
    }
  };

  return (
    <>
      {userAgent === "Android App" || userAgent === "IOS App" ? null : (
        <Header />
      )}
      <main>
        <div className={styles.header}>
          <div>
            <h1>Awards & Recognitions</h1>
            <p>
              Redcliffe Labs is honored to be recognized by leading global
              organizations for our commitment to excellence and innovation.
            </p>
          </div>
        </div>

        <div className={styles.container}>
          {deviceType === "mobile" ? null : (
            <div className={styles.progress_container}>
              <div
                id="progressbar"
                className={styles.progress_bar}
                style={{ height: `${scrollHeight}%` }}
              ></div>
              <div
                className={styles.circle}
                style={{ top: `calc(${scrollHeight}% - 6px)` }}
              ></div>
            </div>
          )}

          <div className={styles.main_container}>
            <div className={styles.awards} id="container">
              {years?.map((year, index) => {
                return (
                  <div
                    className={styles.card}
                    key={index}
                    ref={(ref) => (yearsRefs.current[year] = ref)}
                  >
                    <div className={styles.year}>
                      <p>{`Awards - "${year}"`}</p>
                    </div>

                    <div className={styles.card_outer}>
                      {awards
                        .filter((item) => item.date == year)
                        .map((award) => {
                          return (
                            <div
                              key={award.id}
                              className={styles.card_container}
                            >
                              <div className={styles.img_container}>
                                <Image
                                  style={{
                                    borderRadius: "15px",
                                    border:
                                      "1px solid rgba(217, 217, 217, 0.6)",
                                  }}
                                  className={styles.main_img}
                                  src={award.Image}
                                  width={190}
                                  height={186}
                                  alt="Picture of the author"
                                />
                              </div>
                              <div className={styles.content}>
                                <p className={styles.category}>
                                  {award.category}
                                </p>
                                <p className={styles.title}>
                                  {award.Title}
                                  
                                  {award.awards_link.length > 0 ? <LinkIcon
                                    className={styles.icon}
                                    onClick={() =>
                                      userAgent === "Android App" ||
                                      userAgent === "IOS App"
                                        ?  window.MyJSClient.openAwardShare(
                                          award.awards_link
                                          )
                                        : router.push(award.awards_link)
                                    }
                                  />: null}
                                </p>

                                {deviceType === "mobile" ? (
                                  <p className={styles.data}>
                                    {award.data.length > 120 ? (
                                      <>
                                        {award.id === id
                                          ? award.data
                                          : award.data.slice(0, 100) +
                                            "..."}{" "}
                                        <button
                                          onClick={() =>
                                            toggleExpansion(award.id)
                                          }
                                        >
                                          {expanded && award.id === id
                                            ? "Read less"
                                            : "Read more"}
                                        </button>{" "}
                                      </>
                                    ) : (
                                      award.data
                                    )}
                                  </p>
                                ) : (
                                  <p className={styles.data}>
                                    {award.data.length > 200 ? (
                                      <>
                                        {award.id === id
                                          ? award.data
                                          : award.data.slice(0, 100) +
                                            "..."}{" "}
                                        <button
                                          onClick={() =>
                                            toggleExpansion(award.id)
                                          }
                                        >
                                          {expanded && award.id === id
                                            ? "Read less"
                                            : "Read more"}
                                        </button>{" "}
                                      </>
                                    ) : (
                                      award.data
                                    )}
                                  </p>
                                )}

                                {award.facilatorLogos !== "" ? (
                                  <div className={styles.facilator}>
                                    <div className={styles.logos}>
                                      <Image
                                        className={styles.img_logo}
                                        src={award.facilatorLogos}
                                        width={60}
                                        height={28}
                                        alt="Picture of the author"
                                      />
                                    </div>
                                    <p className={styles.facilator_name}>
                                      {award.facilator}
                                    </p>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={userAgent === "Android App" || userAgent === "IOS App" ? styles.mobile : styles.sort_container }>
              {deviceType === "mobile" ? null : (
                <p className={styles.sort_year}>Sort by Year</p>
              )}
              <div className={styles.years}>
                <p
                  onClick={() => scrollToYear("All")}
                  className={
                    active === "All" ? styles.active : styles.nonActive
                  }
                >
                  All
                </p>
                {years?.map((year, index) => (
                  <div
                    key={index}
                    onClick={() => scrollToYear(year)}
                    className={
                      active === year ? styles.active : styles.nonActive
                    }
                  >
                    {year}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Gallery */}
      <section className={`${styles.topSection_web} ${styles.topSection_mob}`}>
        <h2 className={styles.tophealthpackage_heading}>
          Presence at Prominent Places
        </h2>
        <div className={styles.tophealthpackage_container}>
          {deviceType === "desktop" ? (
            <>
              <CommonCarousel top={-23} right={0} dots={true} noOfCards={3}>
                {gallery.map((data, index) => (
                  <Image
                    key={index}
                    src={data}
                    width={500}
                    height={500}
                    alt={data.Title}
                    className={styles.Image}
                  />
                ))}
              </CommonCarousel>
            </>
           
          ) : (
            gallery.map((data, index) => (
              <Image
                key={index}
                src={data}
                width={500}
                height={500}
                alt={data.Title}
                className={styles.Image}
              />
            ))
          )}
        </div>
      </section>
      {userAgent === "Android App" || userAgent === "IOS App" ? null : (
        <Footer />
      )}
    </>
  );
}

export default Awards;