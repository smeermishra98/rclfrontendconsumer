import React from "react";

import dynamic from "next/dynamic";
const Referral = dynamic(() => import("../../components/Referral/Referral"), {
  ssr: false,
});

function index() {
  return (
    <>
      <Referral />
    </>
  );
}

export default index;
