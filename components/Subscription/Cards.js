import React from 'react'
import styles from "./Cards.module.css"
import {useSelector , useDispatch} from "react-redux"
import {setloginSliderstate} from "../../src/slice/LoginPageSlice"
const ordinary = "https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-images/None/f34c730f-cbf9-4893-a5ce-137fda6ee637.png"
const premium = "https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-images/None/bf93cde1-011d-4677-8f43-6e48453ac1cb.png";
const kingPackage = "https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-images/None/88320f91-8add-4901-98da-aaa4fe200335.png"
export const tick = "https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-images/None/ccdb153e-8eff-409a-8534-3d9744262b1e.png"

function Cards({ cardData , modelOpen  , packFunction}) {
  const userDetails = useSelector((state) => state.loginPageSlice);
  const dispatch = useDispatch();
  const { id,
    img,
    name,
    discountPercentage,
    usp,
    benefit,
    offerprice,
    offers,
    introTitle } = cardData;


    const handelGetPack = async (values)=>{
     await packFunction({
       ...values
      })
     
      if(userDetails?.useProfile?.profile?.fullname){
        modelOpen(true);
      }else{
        dispatch(setloginSliderstate(true));
      }
    }
  return (
//className={values.index===3 ? styles.expand:""}
    <div
    className={id===3 ? `${styles.expand} ${styles.cardbody}`: id===4 ?  `${styles.cardbody} bgBlue`:`${styles.cardbody}`}

    >

      <div className={styles.topBadge}>
        <p>SAVE {discountPercentage}%</p>
      </div>
      <div className={styles.MainCard}>
        <div className={styles.cardTopInfoSection}>
          <div className={styles.cardName}>
            <span className='CardType d_flex d_AIC font_2ren'><img src={img} alt="ordinary" height="22px" width="20px" /></span> <span className='mx-1'>{name}</span>
          </div>
          <div>
            <p className={id===4 ? 'font_1-3ren text_white' : `font_1-3ren text_fade`}>{usp}</p>
          </div>
          <div className={id==4 ? styles.premiumBenefit : styles.benefit}>
            <p>Get benefits of ₹{benefit}/-</p>
          </div>
          <div className={`${styles.priceBox} d_flex d_AIE `}>
            <p>
            <span className='font_3ren font_weight_6'>₹{offerprice}</span> <span className={id==4 ?'text_white font_1-3ren  mx-2':' font_1-3ren  mx-1'}> for {id===3 || id ===4 ? 2:1}  year</span>
            </p>
           
          </div>
          <button 
          onClick={()=>handelGetPack(cardData)}
          className= {id===4 ?  `btn btn_neon d_JCC text_white w-100` : `btn bg__blue text_white w-100`}>Get Started</button>
        </div>
        <div className={id===4 ? `text_white ${styles.cardBottomInfo}` : `${styles.cardBottomInfo}`}>
          <p className={id===4 ? `text_white normal_text`:`normal_text`}>{introTitle}</p>

          <ul className='list font_1-2ren text_fade'>
            {
              offers?.map((cardVal, index) => {
                return (<li key={index} className={id===4 ? ' text_white d_flex AIS  my-1':'d_flex AIS  my-1'}> <img src={tick} width="16px" />  <span className='mx-1' >{cardVal}</span></li>)
              })
            }

          </ul>
        </div>
      </div>
    </div>
  )
}

export default Cards