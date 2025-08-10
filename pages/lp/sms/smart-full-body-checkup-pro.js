import React from "react";
import SMSLp from "../../../components/smsLp";
import { getTestimonials } from "../../../src/slice/HomePageSlice";
import { getLpCityData } from "../../../src/slice/LpPageSlice";
import { store } from "../../../src/store";
import * as styles from './index.module.css';
const Smart_full_body_checkup_pro = (props) => {
  return (
     <SMSLp {...props} comboOffer='' footerTel='9289014411' styles={styles} testPrice={{oldPrice:1499,offerPrice:699}}/>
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
export default Smart_full_body_checkup_pro;
