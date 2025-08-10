import React, { useState } from "react";

import * as styles from "./patient-testimonials.module.css";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Head from "next/head";

import ScrolltoTop from "../../components/Scrolltotop/ScrolltoTop";

// import sampleIMG from "../../Assets/newAsset/imaging/sam.webp";
// import patientBgBlue from "../../Assets/newAsset/patientTestimonial/layer.svg";

const testimonialArray = [
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5c2f5969-c54a-479d-8b56-c19c823f24dc.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/cbe23d1f-883b-47ee-a8aa-db813dde0ba4.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/bdfe93a8-f71f-47cf-8324-57c8272d65c6.webp",
  },

  {
    id: 1,
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/28f28591-63ab-4ae6-ac7b-6f56b9e2e9ee.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1bfbddd1-91c7-4c15-a61e-72dd08a4e2aa.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/f4d67a74-8946-42c2-ae8d-5bcae839799c.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1af70409-c4c8-49d2-af3c-3126d9e105a0.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fd5f2769-45b8-4d33-bd1b-a397118cd0d4.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/cdeb128a-8aac-4a3b-98da-fb7339567969.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/30fea26e-4549-4ddd-82ff-147523e2ca92.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/73d9bf06-7ce8-4fda-acdd-6ae85c1df17a.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ddc29b9a-27e5-45e5-a6e3-6129e044b45f.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/a82fb1c6-ea95-4411-a904-dde78b410319.webp",
  },
  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/e5d12ae7-d3bd-40d3-96bd-f6cd3b6c05cb.webp",
  },

  {
    img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/c0dc9be5-d54f-4d10-9db0-ff8e44ee287f.webp",
  },
];

const Patienttestimonials = () => {
  const [showVideos, setVideos] = useState(true);
  const [showPhotos, setPhotos] = useState(false);
  const [showTestimonials, setTestimonials] = useState(false);

  const toggleActive = (e) => {

    if (e.target.outerText == "Videos") {
      setPhotos(false);
      setVideos(true);
      setTestimonials(false);
    } else if (e.target.outerText == "Photos") {
      setPhotos(true);
      setTestimonials(false);
      setVideos(false);
    } else {
      setPhotos(false);
      setTestimonials(true);
      setVideos(false);
    }
  };

  return (
    <>
      <Head>
        <title>Redcliffe Labs Reviews, Patient Testimonials & Feedback</title>
        <meta
          name="description"
          content="Don't just go with our words. Check the awesome video feedback, reviews, and ratings shared by our existing customers. We are proud to share their satisfactory experience with us and our services."
        />
      </Head>
      <Header />
      <div className={`${styles.PattientBanner} ${styles.PattientBanner2}`}>
        <h1 className={styles.ourStory}>
          <span>Our</span> <br /> Happy Patients
        </h1>
      </div>

      <div className={styles.togglesections}>
        <ul className={styles.togglelist}>
          <li
            className={showVideos ? styles.currentTestimonial : null}
            onClick={toggleActive}
          >
            Videos
          </li>

          <li
            className={showTestimonials ? styles.currentTestimonial : null}
            onClick={toggleActive}
          >
            Testimonials
          </li>
        </ul>
      </div>

      <div className={styles.testimonialChild}>
        {showVideos ? (
          <div className={styles.testimonial_videos}>
            <h3 className={styles.videos_heading}>Our Patient Videos</h3>

            <div className={styles.videos_section}>
              <iframe
                width="640"
                className={styles.videosWidth}
                height="360"
                src="https://www.youtube.com/embed/hEXF4fFPyxk"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <iframe
                width="640"
                className={styles.videosWidth}
                height="360"
                src="https://www.youtube.com/embed/UEYkIxPCURc"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <iframe
                width="640"
                className={styles.videosWidth}
                height="360"
                src="https://www.youtube.com/embed/2937-gNoXrs"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

              <iframe
                className={styles.videosWidth}
                width="640"
                height="360"
                src="https://www.youtube.com/embed/14p44QjYxEY"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <iframe
                width="640"
                className={styles.videosWidth}
                height="360"
                src="https://www.youtube.com/embed/3yncACyGgFY"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

              <iframe
                className={styles.videosWidth}
                width="640"
                height="360"
                src="https://www.youtube.com/embed/O1JZGHe-qaE"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <iframe
                width="640"
                className={styles.videosWidth}
                height="360"
                src="https://www.youtube.com/embed/2ku7OtNHZYw"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

              <iframe
                width="640"
                className={styles.videosWidth}
                height="360"
                src="https://www.youtube.com/embed/ekh0d8xxnq0"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        ) : null}

        {showPhotos ? (
          <div className={styles.photos_section}>
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
            <div className={styles.photos}>
              <img src={sampleIMG} alt={sampleIMG} width="100%" />
            </div>{" "}
          </div>
        ) : null}

        {showTestimonials ? (
          <div className={styles.testimonials_section}>
            {testimonialArray.map((values, index) => {
              return (
                <div className={styles.testimonialImages} key={index}>
                  <img src={values.img} alt={values.img} width="100%" />
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      <ScrolltoTop />

      <Footer />
    </>
  );
};
export default Patienttestimonials;
