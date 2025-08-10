import React, { useState, useEffect } from "react";
import { useCart } from "../../src/providers/cart";
import dynamic from "next/dynamic";

const AddonPackage = dynamic(() => import("./AddOn/Addon"));

function UpSell() {
  let { upgradePackage, addOnPackage } = useCart();
  // open state for addons for package
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (addOnPackage && addOnPackage?.length > 0) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [upgradePackage, addOnPackage]);

  return <AddonPackage open={show} setOpen={setShow} />;
}

export default UpSell;
