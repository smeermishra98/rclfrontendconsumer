import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import axios from "axios";
import Head from "next/head";
import Image from "next/legacy/image";
import React, { useEffect, useState } from "react";
import { scrollToTop as scroll } from "shared/utils";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import styles from "./ourdoctor.module.css";

const OurDoctors = ({ data }) => {
  const [count, setCount] = useState(data.length);
  const [page, setPage] = useState(1);
  let [currentPost, setCurrentPost] = useState([]);
  const handlePagiChange = (event, value) => {
    setPage(value);
    scroll();
  };
  useEffect(() => {
    let totalCount = data.length;
    let pageSize = 8;
    let indexOfLastPost = page * pageSize;
    let indexOfFirstPost = indexOfLastPost - pageSize;
    const aa = data.slice(indexOfFirstPost, indexOfLastPost);
    setCurrentPost(aa);

    if (totalCount && pageSize) {
      setCount(Math.ceil(totalCount / pageSize));
    } else {
      setCount(Math.ceil(totalCount / pageSize));
    }
  }, [page]);

  return (
    <>
      <Head>
        <title>
          Meet Our Experienced Team of Doctors | Redcliffe Labs
        </title>
        <meta
          name="description"
          content="Redcliffe Labs is a hub of experienced & specialized doctor's which add more than sufficient in offering Doctor's Consultation."
        />
      </Head>
      <Header />
      <div className={styles.headerBanner}>
        <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/aab384fe-cdb7-45b3-bd51-5cf08b41c64a.png" />
        <h3>Our Doctors, Clinicians and Scientific Team</h3>
      </div>
      <div className={styles.main_container}>
        <div className={styles.container}>
          <div className={styles.grid_box}>
            {currentPost?.map((item, index) => {
              return (
                <div key={index} className={styles.grid_docotr_card}>
                  <div className={styles.card_upper_section}>
                    <div className={styles.doctor_image}>
                      <Image
                        className={styles.doctor_img}
                        src={
                          item?.attributes?.profile_picture?.data.attributes.url
                        }
                        width={120}
                        height={135}
                        alt="doctor image"
                      />
                    </div>
                    <div className={styles.doctor_bio}>
                      <h2>{item?.attributes?.name}</h2>
                      <p>{item?.attributes?.designation}</p>
                    </div>
                  </div>
                  <div className={styles.card_lower_section}>
                    <p>{item?.attributes?.about}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.Pagination_section}>
            <Stack spacing={2}>
              <Pagination
                count={count}
                className="pagination"
                page={page}
                size="medium"
                onChange={handlePagiChange}
              />
            </Stack>
          </div>
        </div>
      </div>
      <Footer />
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
      `${process.env.CMS_URL}/api/our-doctors/?populate=%2A&sort[0]=order%3Aasc`,
      options
    );

    return data;
  };

  const data = await getCmsData();
  return {
    props: data,
  };
}

export default OurDoctors;
