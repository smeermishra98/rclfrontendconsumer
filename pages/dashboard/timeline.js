import React from "react";
import DashboardMenu from "../../components/Dashboard/DashboardMenu";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import MyTimeline from "../../components/Dashboard/MyTimeline";

const Timeline = () => {
  return (
    <>
      <Header />
      <div className="container   AIS my-3 d_flex d_JFS">
        <div className="desktopView">
          <DashboardMenu />
        </div>
        <MyTimeline />
      </div>
      <Footer />
    </>
  );
};
export default Timeline;
