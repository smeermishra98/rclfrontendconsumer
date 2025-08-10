import React from "react";
import ChatGPT from "../../components/ChatGPT";
import Header from "../../components/Header";
import MobileTitleBarV2 from "../../components/MobileTitleBarV2";
import { useDeviceType } from "../../customHooks";

function index() {
  const deviceType = useDeviceType();

  return (
    <>
      {deviceType === "desktop" ? (
        <Header />
      ) : (
        <MobileTitleBarV2 title="RedGPT" style={{ marginBottom: 0 }} />
      )}
      <ChatGPT />
    </>
  );
}

export default index;
