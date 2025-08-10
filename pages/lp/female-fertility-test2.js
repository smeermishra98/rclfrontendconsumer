import React from 'react'
import * as style from './index.module.css'
import { store } from '../../src/store'
import { getLpCityData } from '../../src/slice/LpPageSlice'
import { getTestimonials } from '../../src/slice/HomePageSlice'
import FemaleFertility from '../../components/femaleFertility'
const FemaleFertilityTest2 = (props) => {
  return (
    <FemaleFertility {...props} style={style} titleFrom='Female Fertility Test' offerPrice={{test:5,oldPrice:3700,offerPrice:2150}}/>
  )
}
export async function getStaticProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library
  const cities = await store.dispatch(getLpCityData())
  await store.dispatch(getTestimonials())
  const r = context?.resolvedUrl?.replace('/lp/','')
  const res = await fetch(
    `https://api.redcliffelabs.com/api/v1/package/data/?lpslug=${r}`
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
export default FemaleFertilityTest2