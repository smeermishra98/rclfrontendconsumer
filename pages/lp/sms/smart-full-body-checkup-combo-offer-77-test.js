import React from "react";
import SMSLp from "../../../components/smsLp";
import { getTestimonials } from "../../../src/slice/HomePageSlice";
import { getLpCityData } from "../../../src/slice/LpPageSlice";
import { store } from "../../../src/store";
import * as styles from './index.module.css';
const Smart_full_body_checkup_combo_offer_77 = (props) => {
  return (
     <SMSLp {...props} comboOffer='( Combo for 2 )' footerTel='9311261990' styles={styles} testPrice={{test:77,oldPrice:2499,offerPrice:999,des:'CBC, Liver Function Test, Kidney Function Test, Lipid profile, Glucose Fasting, Urine(R/M)'}}/>
  );
};
export async function getStaticProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  await store.dispatch(getLpCityData())
  await store.dispatch(getTestimonials())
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
export default Smart_full_body_checkup_combo_offer_77;
