import React from "react";
import LpImageing from "../../../../components/lpImaging";
import { getLpCityData } from "../../../../src/slice/LpPageSlice";
import { store } from "../../../../src/store";
function LpImageingGoogle(props) {
  return (
    <LpImageing data={props.data}/>
  );
}
export async function getServerSideProps() {
  await store.dispatch(getLpCityData())
  return {
    props: {
      data: {...store.getState().LpPageSlice},
    },
  };
}
export default LpImageingGoogle