import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getMapMyIndiaAccessToken } from "../../src/slice/BookingSlice";
const position = [51.505, -0.09];

const TrackPhlebo = () => {
  const [mapMyIndiaLiveResponse, setMapMyIndiaLiveResponse] = useState([]);
  let mapData;

  const dispatch = useDispatch();
  const acToken = useSelector((state) => state.BookingSlice.LoadingAccessToken);


  // need to run this script
  const loadExternalScript = (token, call) => {
    var mapurl =
      `https://apis.mapmyindia.com/advancedmaps/api/` +
      token +
      `/map_sdk?layer=vector&v=3.0/`;
    const scriptElement = document.createElement("script");
    document.head.appendChild(scriptElement);
    scriptElement.onload = () => {
      return call(true);
    };
    scriptElement.id = "mapScript";
    scriptElement.src = mapurl;
    scriptElement.async = true;
    scriptElement.defer = true;
  };

  // var marker = new Mappls.Marker({
  //   map: tempMap,
  //   position: {"lat": 28.610574 , "lng": 77.369384},
  //   width: 35,
  //   height: 20,
  // })

  useEffect(() => {
    if (typeof window !== "undefined" && window) {
      if (acToken?.accesstoken !== undefined && acToken?.status === "success") {
        loadExternalScript(acToken?.accesstoken, (data) => { // after this the code is not working

          if (data) {
            if (window?.hasOwnProperty("MapmyIndia")) {
              mapData = window["MapmyIndia"].Map("tempMap", {
                center: [28.627941, 77.37493],
                zoom: 15,
                zoomControl: true,
              });
              mapData.on("load");
            }
          }
        });
      }
    }


  }, [acToken?.accesstoken]);
  // const getToken = () => {
  //   if(acToken?.status === 'success') {
  //     setAccessToken(acToken?.accesstoken)
  //   }

  // }

  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem("user"));
    const token = userDetails && userDetails?.token;
    dispatch(getMapMyIndiaAccessToken(token));
  }, []);
  
  return (
    <>
      <div>TrackPhlebo</div>
      <div id="tempMap" style={{ width: "95%", height: "700px" }}></div>
    </>
  );
};

export default TrackPhlebo;
