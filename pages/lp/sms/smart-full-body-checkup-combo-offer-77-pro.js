import React from "react";
import * as styles from './index.module.css'
import { store } from "../../../src/store";
import { getLpCityData } from "../../../src/slice/LpPageSlice";
import { getTestimonials } from "../../../src/slice/HomePageSlice";
import SMSLp from "../../../components/smsLp";
const Smart_full_body_checkup_combo_offer_77Pro = (props) => {
  return (
     <SMSLp {...props} comboOffer='( Combo for 2 )' footerTel='9289014411' styles={styles} testPrice={{test:77,oldPrice:2499,offerPrice:999,des:'CBC, Liver Function Test, Kidney Function Test, Lipid profile, Glucose Fasting, Urine(R/M)'}}/>
  );
};
export async function getStaticProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  await store.dispatch(getLpCityData())
  await store.dispatch(getTestimonials())
  const r = context?.resolvedUrl?.replace('/lp/sms/','')
  const res = await fetch(
    `https://api.redcliffelabs.com/api/v1/package/data/?lpslug=${'smart-full-body-checkup'}`
  );
  const lpdata = await res.json();
  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      data: {...store.getState().LpPageSlice,...store.getState().homepageSlice},
      lpdata,
    },
  };
}
export default Smart_full_body_checkup_combo_offer_77Pro;
