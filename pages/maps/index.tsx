
import { useState } from "react";
import { NextPage } from "next";
// import GoogleMaps from "../../components/GoogleMaps";

declare global {
  interface Window {
    google: any;
  }
}

const Maps: NextPage = () => {
  // @ts-ignore
    const [openDrawer, setOpenDrawer] = useState<boolean>(false);

    return <>
        <button type="button" onClick={() => setOpenDrawer(true)}>Show</button>
        {/* <GoogleMaps openDrawer={openDrawer} setOpenDrawer={setOpenDrawer} /> */}
    </>;
};

export default Maps;
