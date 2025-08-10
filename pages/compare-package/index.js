import React, { useEffect, useState } from "react";
import { useDeviceType } from "../../customHooks";
import Header from "../../components/HeaderV5/Header";
import ComparisonHeader from "../../components/PackageComparison/ComparisonHeader/ComparisonHeader";
import Table from "../../components/PackageComparison/Table/ComparisonTable";
// import Footer from "../../components/FooterV5/Footer";
import BottomSelector from "../../components/PackageComparison/PackageSelectorStrip/BottomSelector";

function PackageComparison() {
  const deviceType = useDeviceType();

  const [userAgent, setUserAgent] = useState("");

  const getUserAgent = (ua) => {
    if (ua === "RedcliffeLabsAndroidApp" || ua === "RedcliffeLabs/1.0.47") {
      return "Android App";
    } else if (ua === "RedcliffeLabsIOSApp") {
      return "IOS App";
    } else {
      return "Web";
    }
  };

  useEffect(() => {
    setUserAgent(getUserAgent(window.navigator.userAgent));
  }, []);
  
  return (
    <div>
      {(deviceType === "mobile" && userAgent === "Web") ? (
        <>
          <ComparisonHeader />
        </>
      ) : (
        <>
          {userAgent === "Web" && <Header />}
        </>
      )}
      <Table userAgent={userAgent} />
      <BottomSelector userAgent={userAgent} />
      {/* <Footer /> */}
    </div>
  );
}

export default PackageComparison;
