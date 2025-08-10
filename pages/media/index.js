import React, { useEffect, useState } from "react";
import styles from "./media.module.css";
import Header from "../../components/Header";
// import Image from "next/image";
// import { mediaData } from "../../shared/utils/mediadata";
import Head from "next/head";
// External Assests
import CommonCarousel from "../../components/CommonCarousel/CommonCarousel";
// import Box from "@mui/material/Box";
// import Modal from "@mui/material/Modal";
import axios from "axios";
import moment from "moment";
import { useRouter } from "next/router";

const Media = ({ data }) => {
  const [screenwidth, setScreenwidth] = useState("");
  // const [open, setOpen] = useState(false);
  // const [image, setImage] = useState({ src: "", url: "" });
  const [seeMore, setSeeMore] = useState(false);

  // const onOpenModal = () => setOpen(true);
  // const onCloseModal = () => setOpen(false);

  const router = useRouter();
  // const getCmsData = async () =>{

  //   const options = {
  //     headers : {
  //       Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`
  //     }
  //   }
  //   const res = await axios.get(`${process.env.CMS_URL}/api/medias`,options);

  //   return res;
  // }
  // useEffect(()=>{
  //   getCmsData().then((data) => {

  //   })
  // },[])

  useEffect(() => {
    setScreenwidth(screen.width);
  }, []);


  const closeIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="31.788"
      height="31.788"
      viewBox="0 0 31.788 31.788"
    >
      <g
        id="Icon_ionic-ios-close-circle-outline"
        data-name="Icon ionic-ios-close-circle-outline"
        transform="translate(-3.375 -3.375)"
      >
        <path
          id="Path_19503"
          data-name="Path 19503"
          d="M24.243,22.517,20.216,18.49l4.027-4.027a1.221,1.221,0,0,0-1.727-1.727l-4.027,4.027-4.027-4.027a1.221,1.221,0,0,0-1.727,1.727l4.027,4.027-4.027,4.027a1.181,1.181,0,0,0,0,1.727,1.213,1.213,0,0,0,1.727,0l4.027-4.027,4.027,4.027a1.227,1.227,0,0,0,1.727,0A1.213,1.213,0,0,0,24.243,22.517Z"
          transform="translate(0.779 0.779)"
        />
        <path
          id="Path_19504"
          data-name="Path 19504"
          d="M19.269,5.515A13.749,13.749,0,1,1,9.541,9.541a13.663,13.663,0,0,1,9.727-4.027m0-2.14A15.894,15.894,0,1,0,35.163,19.269,15.891,15.891,0,0,0,19.269,3.375Z"
        />
      </g>
    </svg>
  );

  // const onClickModal = () => {
  //    onOpenModal();
  // };

  return (
    <>
      <Head>
        <title>Media News - Get Latest & Quick Updates - Redcliffe Labs</title>
        <meta
          name="description"
          content="Get most recent and breaking information on health and fitness. Visit our website right away to learn more about our most recent announcements, news, and media relations."
        />
        <link
          rel="canonical"
          href={`https://redcliffelabs.com${router.asPath}`}
        />
      </Head>
      <Header />

      {/* Section 1 */}
      <div className={styles.media_bgImage}>
        <div className={`${styles.media_sec1} container`}>
          <div className={styles.media_sec1Header}>
            <div className={styles.media_sec1Text}>
              <p className={styles.media_sec1Heading}>
                Redcliffe Labs in Media
              </p>
              <p className={styles.media_sec1Para}>
                For our Latest News,
                <br /> Announcements & Media Relations
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className={styles.media_bgGray}>
        <div className={`${styles.media_sec2} container`}>
          <p className={styles.media_sec2Heading}>Media & Insights</p>
          {screenwidth > 480 ? (
            <div className={styles.carousel__wrapper} >
              <CommonCarousel
                top={-38} right={30}
              // customArrowsDesign={'two'}
              >
                {data.map((attributes, index) => {
                  return (
                    <div
                      key={index}
                      className={`${styles.mediaCard} fdf`}
                    // onClick={() => {
                    // onClickModal();
                    // setImage({
                    //   src: attributes.attributes.banner.data.attributes.url,
                    //   // src: attributes.attributes.banner.data.attributes.url,
                    //   url: attributes.attributes.coverage_link,
                    // });
                    // }}
                    >
                      <a
                        href={attributes?.attributes?.coverage_link !== "" ? attributes?.attributes?.coverage_link : false}
                        target="_blank"
                        rel="nofollow noreferrer"
                      >
                        <div className={styles.mediaCard_text}>
                          <p className={styles.mediaCard_date}>
                            {moment(attributes.attributes.date).format(
                              "D MMMM,yyyy"
                            )}
                          </p>
                          <p className={styles.mediaCard_heading}>
                            {/* {mediaValues.title} */}
                            {attributes.attributes.heading}
                          </p>

                          <p className={styles.mediaCard_para}>
                            {attributes.attributes.sub_heading}
                          </p>
                          <p className={styles.mediaCard_para}>
                            {attributes.attributes.description}
                          </p>
                        </div>
                        <div className={styles.mediaCard_btn}>
                          <button>Read More</button>
                        </div>
                      </a>
                    </div>
                  );
                })}
              </CommonCarousel>
            </div>
          ) : (
            <div className={styles.mediaCard_containerMobile}>
              {data.map((attributes, index) => {
                if (index > 1) {
                  return (
                    <div
                      className={
                        seeMore
                          ? `${styles.mediaCard}`
                          : `${styles.mediaCard} ${styles.viewAll}`
                      }
                    // key={mediaValues.id}
                    // onClick={() => {
                    //   onClickModal();
                    //   setImage({
                    //     src: attributes.attributes.banner.data.attributes.url,
                    //     url: attributes.attributes.coverage_link,
                    //   });
                    // }}
                    >
                      <a
                        href={attributes?.attributes?.coverage_link !== "" ? attributes?.attributes?.coverage_link : false}
                        target="_blank"
                        rel="nofollow noreferrer"
                      >
                        <div className={styles.mediaCard_text}>
                          <p className={styles.mediaCard_date}>
                            {moment(attributes.attributes.date).format(
                              "D MMMM,yyyy"
                            )}
                          </p>
                          <p className={styles.mediaCard_heading}>
                            {attributes.attributes.heading}
                          </p>
                          <p className={styles.mediaCard_para}>
                            {attributes.attributes.sub_heading}
                          </p>
                          <p className={styles.mediaCard_para}>
                            {attributes.attributes.description}
                          </p>
                        </div>
                        <div className={styles.mediaCard_btn}>
                          <button>Read More</button>
                        </div>
                      </a>
                    </div>
                  );
                } else {
                  return (
                    <div
                      className={styles.mediaCard}
                    // key={mediaValues.id}
                    // onClick={() => {
                    //   onClickModal();
                    //   setImage({
                    //     src: attributes.attributes.banner.data.attributes.url,
                    //     url: attributes.attributes.coverage_link,
                    //   });
                    // }}
                    >
                      <a
                        href={attributes?.attributes?.coverage_link !== "" ? attributes?.attributes?.coverage_link : false}
                        target="_blank"
                        rel="nofollow noreferrer"
                      >
                        <div className={styles.mediaCard_text}>
                          <p className={styles.mediaCard_date}>
                            {moment(attributes.attributes.date).format(
                              "D MMMM,yyyy"
                            )}
                          </p>
                          <p className={styles.mediaCard_heading}>
                            {attributes.attributes.heading}
                          </p>
                          <p className={styles.mediaCard_para}>
                            {attributes.attributes.sub_heading}
                          </p>
                          <p className={styles.mediaCard_para}>
                            {attributes.attributes.description}
                          </p>
                        </div>
                        <div className={styles.mediaCard_btn}>
                          <button>Read More</button>
                        </div>
                      </a>
                    </div>
                  );
                }
              })}

              <div className={styles.viewAll_btn}>
                <button onClick={() => setSeeMore(!seeMore)}>
                  {seeMore ? "View Less" : "View All"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Section 3*/}
      <div className={styles.media_bgBlue}>
        <div className={`${styles.media_sec3} container`}>
          <div className={styles.media_sec3Footer}>
            {/* <p className={styles.media_sec3Heading}>For Media</p> */}
            <p className={styles.media_sec3Para}>
              Reach out to us for all queries related to the company and our
              Communications Team we will get back to you as soon as possible.
            </p>
            <a
              className={styles.media_sec3Email}
              href="mailto:pr@redcliffelabs.com"
            >
              pr@redcliffelabs.com
            </a>
          </div>
        </div>
      </div>

      {/* <Modal
        open={open}
        onClose={onCloseModal}
        className={styles.mediaModal}
        // closeIcon={closeIcon}
      >
        <Box className={styles.media_modalBox}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="31.788"
            height="31.788"
            viewBox="0 0 31.788 31.788"
            className={styles.closeIcon}
            onClick={onCloseModal}
          >
            <g
              id="Icon_ionic-ios-close-circle-outline"
              data-name="Icon ionic-ios-close-circle-outline"
              transform="translate(-3.375 -3.375)"
            >
              <path
                id="Path_19503"
                data-name="Path 19503"
                d="M24.243,22.517,20.216,18.49l4.027-4.027a1.221,1.221,0,0,0-1.727-1.727l-4.027,4.027-4.027-4.027a1.221,1.221,0,0,0-1.727,1.727l4.027,4.027-4.027,4.027a1.181,1.181,0,0,0,0,1.727,1.213,1.213,0,0,0,1.727,0l4.027-4.027,4.027,4.027a1.227,1.227,0,0,0,1.727,0A1.213,1.213,0,0,0,24.243,22.517Z"
                transform="translate(0.779 0.779)"
              />
              <path
                id="Path_19504"
                data-name="Path 19504"
                d="M19.269,5.515A13.749,13.749,0,1,1,9.541,9.541a13.663,13.663,0,0,1,9.727-4.027m0-2.14A15.894,15.894,0,1,0,35.163,19.269,15.891,15.891,0,0,0,19.269,3.375Z"
              />
            </g>
          </svg>
          <a
            href={image?.url !== "" ? image?.url : false}
            target="_blank"
            rel="nofollow noreferrer"
          >
            <div className={styles.modal__img__wrapper}>
              <Image
                src={image?.src}
                // src={'https://cms-lp.s3.ap-south-1.amazonaws.com/Screenshot_8_1d8fab3fe9.png'}
                width={550}
                height={550}
                alt={"alt"}
             
              />
            </div>
          </a>
        </Box>
      </Modal> */}
    </>
  );
};

export async function getServerSideProps() {
  const getCmsData = async () => {
    const options = {
      headers: {
        Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };
    const { data } = await axios.get(
      `${process.env.CMS_URL}/api/medias/?populate=%2A&sort[0]=date%3Adesc`,
      options
    );

    return data;
  };

  const data = await getCmsData();
  return {
    props: data,
  };
}
export default Media;
