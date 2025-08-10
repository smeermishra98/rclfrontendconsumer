import React, { useState } from 'react'
import Cards from '../../components/Subscription/Cards'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { CardsData, faqData } from "../../components/Subscription/data"
import styles from "./subscription.module.css"
import { tick } from "../../components/Subscription/Cards"
import Faq from "../../components/Faq"
import { Paper, Modal } from "@mui/material";
const data = [
  {
    id: 1,
    title: "One-Stop Healthcare Solution ",
    desc: "Now enjoy high-quality healthcare facilities for you and your family"
  },
  {
    id: 2,
    title: "Holistic healthy lifestyle",
    desc: "Holistic healthy lifestyle Curated as per your health needs."
  },
  {
    id: 3,
    title: "Dedicated Personal Care Team ",
    desc: "Medical experts and clinicians available to assist you at every stage"
  },
  {
    id: 4,
    title: "Ease of Access  ",
    desc: "Book test in 1 minute, sample collection in 1 hour and access reports online within 24 hours"
  },
]

import { SuccessModel_2, UserForm } from "../../components/model/sucessModel"
function index() {
  const [success, setSuccess] = useState(false);
  const [payModel , setPaymodel] = useState(false);
 const [Subscription_Pack , setSubscriptionPack] = useState({});
 
  return (
    <>
      <Header />
      <div className=' container '>
        <div className={styles.subscriptionBanner}>
          <div className={styles.content}>
            <span>Plans Pricing</span>
            <h1 className={styles.bannerText}>Super Membership Plan</h1>
            <p className='text_white'>A healthcare club for you and your family</p>

          </div>

        </div>
        <div className={`${styles.cardParent} row  d_JSB `}>
          {
            CardsData?.map((values, index) => {
              return (<Cards key={values.id} cardData={values} modelOpen={setPaymodel}  packFunction={setSubscriptionPack} />)
            })
          }


        </div>
        <div className={styles.bottomBanner}>
          <h3>Diagnostics | Report Consultation | Wellness</h3>
          <p>Enrol now to Redcliffe Labs Club</p>
        </div>
      </div>
      <div className='container my-4'>
        <h3 className='font_2ren text_dark'>Why you should become a member?</h3>
        <div className={`${styles.widthDiv} my-1 d_flex flex_wrap`}>
          {
            data.map((values, index) => {
              return (
                <li
                  key={index}
                  className={`${styles.list} d_flex my-1 AIS normal_text`}>
                  <img
                    src={tick}
                    width="15px"
                    alt="tick"
                    style={{ margin: "0.4rem 1rem" }}
                  />
                  <div>
                    <p className='font_bold'>{values.title} </p>
                    <p>{values.desc}</p>
                  </div>
                </li>
              )
            })
          }



        </div>

      </div>
      <Faq custom={true} data={faqData} />
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={success}
        onClose={() => { setSuccess(false), JSON.stringify(localStorage.setItem("submit", false)) }}
        closeAfterTransition

      >
        {/* <Fade in={open}> */}
        <Paper className={` ${styles.model}  w_33 sm_80  `}>
          <SuccessModel_2  setSuccess={setSuccess} pack={Subscription_Pack} />
        </Paper>


        {/* </Fade> */}
      </Modal>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={payModel}
        onClose={() => { setPaymodel(false), JSON.stringify(localStorage.setItem("submit", false)) }}
        closeAfterTransition

      >
        {/* <Fade in={open}> */}
        <Paper className={` ${styles.model}  w_33 sm_80 bg_light p-2 `}>
          <UserForm  pack={Subscription_Pack} success={setSuccess} setPaymodel={setPaymodel} />
        </Paper>


        {/* </Fade> */}
      </Modal>
      <Footer />

    </>

  )
}

export default index