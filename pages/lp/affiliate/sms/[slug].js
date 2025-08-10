import LPpage from "../../../../components/Lp";
import { getLpCityData } from "../../../../src/slice/LpPageSlice";
import { store } from "../../../../src/store";

function LpAffiliateSMS(props) {
  return <LPpage {...props}/>
}
export async function getServerSideProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library

  const cities = await store.dispatch(getLpCityData())

  const res = await fetch(
    `https://api.redcliffelabs.com/api/v1/package/data/?lpslug=${context.params.slug}`
  );
  const lpdata = await res.json();
  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      data: store.getState().LpPageSlice,
      lpdata,
    },
  };
}
export default LpAffiliateSMS