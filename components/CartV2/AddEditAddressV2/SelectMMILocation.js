import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useCart } from "../../../src/providers/cart";

import Head from "next/head";
import { Drawer, CircularProgress } from "@mui/material";
import ShimmerCard from "../../shimmerCard/shimmerCard";

import {
  getMMISuggestedLocations,
  selectMMISuggestedLocations,
  selectMMIToken,
  selectMMILoading,
  resetMMISuggestedLocations,
  selectScriptsLoaded,
} from "../../../src/slice/mapMyIndiaSlice";
import {
  getGeofenceAreaLatLng,
  resetError,
  resetGeofenceArea,
  selectGeofenceArea,
  selectGeofenceLoading,
  selectUserError,
} from "../../../src/slice/userSlice";

import {
  getAddressHead,
  getAddressSubhead,
} from "./getAddressToDisplay";
import {
  getDrawerAnchor,
  getDrawerBorderRadius,
  getDrawerHeight,
  ripple,
  isMobile
} from "../../../shared/utils";
import {
  LOCALITY_TIMEOUT_ID,
  RED_CART_ERROR_MESSAGES,
  RED_MMI_ADDRESS,
} from "../../../shared/variables";
import AlertSnackBar from '../../CartV2/AlertSnackbar/AlertSnackbar'

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import DetectLocationIcon from "../../../assets/svg/detect-location.svg";
import LocationIcon from "../../../assets/svg/addressLocation.svg";
import CrossIcon from "../../../assets/svg/crossIcon.svg";
import SearchIcon from "../../../assets/svg/search-grey.svg";
import styles from "./SelectMMILocation.module.css";
import axios from "axios";
import { PrefixApi } from "../../../src/slice/PrefixApi";

const MAX_ZOOM = 17;
const MIN_ZOOM = 5;
const INITIAL_ZOOM = 12;
const INITIAL_CENTER = { lat: 28.612933, lng: 77.229525 };

let map = {};
let picker = {};
let placeDetails = {};
let currentLocationLoading = false;
let MMIGeolocationIntervalId = "";
let MMIGeolocationintervalCount = 0;
let selectedSuggestion = null;
let initialLocationDetected = false;
let lockSelectedLocation = false;
let detectLocationCalled = false;

const SelectMMILocation = ({
  setOpenSelectMMILocation,
  setOpenAddressDetails,
  selectedLocation,
  setSelectedLocation,
  addressDetails,
  setAddressDetails,
  shareLocation,
  hash,
  phone
}) => {
  const { setErrorMessage, setError, errorMessage } = useCart();

  const dispatch = useDispatch();

  const [searchText, setSearchText] = useState("");
  const [showLoader, setShowLoader] = useState(false);

  const MMIToken = useSelector(selectMMIToken);
  const MMISuggestedLocations = useSelector(selectMMISuggestedLocations);
  const MMILoading = useSelector(selectMMILoading);
  const scriptsLoaded = useSelector(selectScriptsLoaded);
  const geofenceArea = useSelector(selectGeofenceArea);
  const geofenceLoading = useSelector(selectGeofenceLoading);
  const userError = useSelector(selectUserError);

  const resetDetectButton = () => {
    currentLocationLoading = false;
    let detectLocationButton = document.getElementById(
      "checkout-map-detect-location"
    );
    if (detectLocationButton) detectLocationButton.disabled = false;
    let detectLocationButtonSpan = document.getElementById(
      "checkout-map-detect-location-span"
    );
    if (detectLocationButtonSpan) {
      detectLocationButtonSpan.innerText = "Detect Location";
    }
    setShowLoader(false); //!initialLocationDetected &&
  };

  const mapIdleCallback = (event) => {
    if (picker?.getLocation && !lockSelectedLocation) {
      let data = picker?.getLocation();
      let lat = data?.data?.lat;
      let lng = data?.data?.lng;
      if (RED_MMI_ADDRESS.initialLocation) {
        setSelectedLocation({ ...selectedLocation });
        RED_MMI_ADDRESS.initialLocation = false;
      } else if (selectedSuggestion) {
        setSelectedLocation({ ...selectedSuggestion, lat, lng });
        selectedSuggestion = null;
      } else if (!detectLocationCalled) {
        (async () => {
          await navigator.permissions
            .query({ name: "geolocation" })
            .then((geolocation) => {
              if (geolocation.state !== "denied") {
                detectLocationHandler();
                detectLocationCalled = true;
              }
            })
            .finally(() => {
              setSelectedLocation({ ...data?.data });
            });
        })();
      } else setSelectedLocation({ ...data?.data });
      // setShowLoader(false)
      resetDetectButton();

      // -------------------------Enable/Disable Zoom Buttons------------------------------------
      let currentZoom = map.getZoom();
      if (currentZoom === MAX_ZOOM) {
        let zoomInBtn = document.getElementsByClassName("map-zoom-in")?.item(0);
        zoomInBtn?.classList?.add(styles.disabled);
      } else if (currentZoom === MIN_ZOOM) {
        let zoomOutBtn = document
          .getElementsByClassName("map-zoom-out")
          ?.item(0);
        zoomOutBtn?.classList?.add(styles.disabled);
      } else {
        let zoomInBtn = document.getElementsByClassName("map-zoom-in")?.item(0);
        zoomInBtn?.classList?.remove(styles.disabled);
        let zoomOutBtn = document
          .getElementsByClassName("map-zoom-out")
          ?.item(0);
        zoomOutBtn?.classList?.remove(styles.disabled);
      }
    }
  };

  const initCheckoutMap = () => {
    try {
      map = new mappls.Map("checkout-map-container", {
        center: selectedLocation
          ? { lat: selectedLocation.lat, lng: selectedLocation.lng }
          : INITIAL_CENTER,
        fullscreenControl: false,
        traffic: false,
        clickableIcons: false,
        indoor: false,
        zoom: INITIAL_ZOOM,
        maxZoom: MAX_ZOOM,
        minZoom: MIN_ZOOM,
        zoomControl: isMobile() ? false : true,
        geolocation: true,
        rotateControl: false,
        scaleControl: false,
        // geolocationControlOptions: { position: 'top-left' }, //top-right, bottom-left, bottom-right
        // geolocation_callback: function (data) {
        //   // console.log("geolocation data", data);
        //   initialLocationDetected = true
        //   resetDetectButton();
        // },
      });
      setShowLoader(true);

      map.addListener("idle", mapIdleCallback);

      // map.addListener('dragstart', () => { });

      map.addListener("movestart", () => {
        setShowLoader(true);
        // console.log("movestart")
      });

      // map.addListener('moveend', () => { })

      map.addListener("load", function () {
        var placePickerOptions = {
          map: map,
          header: false,
          closeBtn: false,
          // pinImage: 'https://maps.mappls.com/images/to.png',
          pinImage:
            "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fe29689d-91b3-4af2-85d9-5ea723f455ef.png",
          pinHeight: 50,
          // region: 'India',
        };
        mappls.placePicker(placePickerOptions, function (data) {
          picker = data;
          // setTimeout(() => {
          // picker?.setLocation({ lat: 28.42424, lng: 77.232323 });
          // console.log("mE", mE)
          // mE.eM({
          //   map: map,
          //   pin: "8NBLF2",
          //   fitbounds: true
          // });
          // mappls.pinMarker({
          //   map: map,
          //   pin: "mmi000",
          //   // popupHtml: place,
          //   // popupOptions: {
          //   //   openPopup: true
          //   // }
          //   fitbounds: true,
          // })
          // }, [10000])
          // console.log("picker", picker)
        });

        // mappls.getPinDetails({ map: map, pin: 'SSBSAT' }, (data) => {
        //   placeDetails = data
        //   console.log("pin data", placeDetails)
        //   placeDetails.fitbounds({ maxZoom: 16 });
        //   placeDetails.remove()
        // });

        // var placeSearchOptions = {
        //   tokenizeAddress: true,
        //   width: 300,
        //   height: 300,
        //   clearButton: false,
        //   blank_callback: () => { console.log("Cleared Search"); },
        //   region: 'IND',
        //   searchChars: 3,
        //   geolocation: false,
        // }
        // mappls.search(document.getElementById("checkout-map-search"), placeSearchOptions, (data) => { console.log(data) });
      });
    } catch { }
  };

  useEffect(() => {
    // console.log('useEffect called');
    initialLocationDetected = false;
    lockSelectedLocation = false;
    detectLocationCalled = false;
  }, []);

  useEffect(() => {
    // console.log("scriptsLoaded", scriptsLoaded);
    if (scriptsLoaded?.map && scriptsLoaded?.plugins) initCheckoutMap();
  }, [scriptsLoaded]);

  // useEffect(() => {
  //   map?.remove();
  // }, [])

  // const mapZoomHandler = (change) => {
  //   if (map?.getZoom) {
  //     map.setZoom(map.getZoom() + change)
  //   }
  // }

  const handleSelectedSuggestion = (e, location) => {
    ripple(e, 200);
    selectedSuggestion = { ...location };
    try {
      mappls.getPinDetails(
        {
          map: map,
          pin: location?.eLoc,
          icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z/C/HgAGgwJ/lK3Q6wAAAABJRU5ErkJggg==",
          markerPopup: false,
          infoDiv: false,
          fitbounds: false,
          divId: "checkout-map-marker",
        },
        (data) => {
          placeDetails = data;
          // console.log("pin data", placeDetails);
          placeDetails.fitbounds({ maxZoom: 16 });
        }
      );
      // picker?.setLocation({ lat: geofenceArea.latitude, lng: geofenceArea.longitude });
    } catch { }
    dispatch(resetMMISuggestedLocations());
  };

  useEffect(() => {
    if (!geofenceLoading && (geofenceArea || userError)) {
      // console.log("geofenceArea", geofenceArea);
      if (geofenceArea?.status && geofenceArea?.cityid) {
        const newSelectedLocation = {
          ...selectedLocation,
          cityId: geofenceArea?.cityid,
          addressId: addressDetails?.id,
        };
        lockSelectedLocation = true;
        setSelectedLocation({ ...newSelectedLocation });
        setAddressDetails(null);
        setOpenAddressDetails(true);
        setOpenSelectMMILocation(false);
        // dispatch(resetGeofenceArea());
        // picker?.setLocation({ lat: geofenceArea.latitude, lng: geofenceArea.longitude });
      } else {
        setError(true);
        if (userError?.message.includes("timeout"))
          setErrorMessage(RED_CART_ERROR_MESSAGES.network_error);
        else setErrorMessage(RED_CART_ERROR_MESSAGES["geo_fence"]);
        dispatch(resetError());
      }
      dispatch(resetGeofenceArea());
    }
  }, [geofenceLoading]);

  const getMMIGeolocation = () => {
    let elems = document.getElementsByClassName("mapboxgl-ctrl-geolocate");
    if (initialLocationDetected) {
      elems?.item(0)?.click();
      // console.log("getMMILocation Once");
    } else {
      MMIGeolocationIntervalId = setInterval(() => {
        if (currentLocationLoading && MMIGeolocationintervalCount < 5) {
          // console.log("getMMILocation Interval");
          elems?.item(0)?.click();
          MMIGeolocationintervalCount++;
        } else {
          // console.log("getMMILocation Interval End");
          clearInterval(MMIGeolocationIntervalId);
          MMIGeolocationintervalCount = 0;
          initialLocationDetected = true;
          resetDetectButton();
        }
      }, [1000]);
    }
  };

  const setDetectLocation = () => {
    currentLocationLoading = true;
    let detectLocationButton = document.getElementById(
      "checkout-map-detect-location"
    );
    if (detectLocationButton) detectLocationButton.disabled = true;

    let detectLocationButtonSpan = document.getElementById(
      "checkout-map-detect-location-span"
    );
    if (detectLocationButtonSpan) {
      detectLocationButtonSpan.innerText = "Detecting..."; //Getting Location...
    }
    setShowLoader(true);
  };

  const detectLocationHandler = (e) => {
    if (!currentLocationLoading) {
      // console.log("detect clicked")
      e && ripple(e, 250);
      dispatch(resetMMISuggestedLocations());
      setDetectLocation();
      // navigator.permissions.query({ name: 'geolocation' }).then((result) => {
      //   if (result.state === 'granted') {
      //     getMMIGeolocation()
      //   } else if (result.state === 'prompt') {
      //     navigator.geolocation.getCurrentPosition(() => {
      //       getMMIGeolocation()
      //     }, () => {
      //       setErrorMessage("Please Grant Location Permission")
      //       resetDetectButton()
      //     });
      //   } else if (result.state === 'denied') {
      //     setErrorMessage("Please Grant Location Permission")
      //     resetDetectButton()
      //   }
      //   // result.addEventListener('change', () => {
      //   //   if (result.state === 'granted') {
      //   //     getMMIGeolocation()
      //   //   } else if (result.state === 'denied') {
      //   //     setErrorMessage("Please Grant Location Permission")
      //   //     resetDetectButton()
      //   //   }
      //   // });
      // });

      if (navigator.geolocation) {
        // console.log("Geolocation services Available");
        navigator.geolocation.getCurrentPosition(
          (position) => {
            console.log("Granted");
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            // map?.panTo({ lat: latitude, lng: longitude });
            // map?.jumpTo({ center: [longitude, latitude] });
            map?.flyTo({ center: [longitude, latitude] });
            // getMMIGeolocation();
          },
          () => {
            // console.log("Rejected");
            setErrorMessage("Please Grant Location Permission");
            resetDetectButton();
          },
          {
            enableHighAccuracy: true,
            maximumAge: 300000,
            timeout: 20000,
          }
        );
      } else {
        // console.log("Geolocation is not supported by this browser.");
        setErrorMessage("Location Services not supported");
        resetDetectButton();
      }
    }
  };

  const handleSearchChange = (newValue) => {
    setSearchText(newValue);
    dispatch(resetMMISuggestedLocations());
    setError(false);
    if (
      errorMessage === RED_CART_ERROR_MESSAGES.geo_fence ||
      errorMessage === RED_CART_ERROR_MESSAGES.no_MMI_Suggestions
    )
      setErrorMessage("");

    if (LOCALITY_TIMEOUT_ID.timeoutID) {
      clearTimeout(LOCALITY_TIMEOUT_ID.timeoutID);
      LOCALITY_TIMEOUT_ID.timeoutID = "";
    }
    if (newValue?.length >= 3) {
      LOCALITY_TIMEOUT_ID.timeoutID = setTimeout(
        (newValue) => {
          dispatch(
            getMMISuggestedLocations({
              searchText: newValue,
              MMIToken: MMIToken,
            })
          ); //location: selectedLocation ? (selectedLocation?.lat + "," + selectedLocation?.lng) : ""
          LOCALITY_TIMEOUT_ID.timeoutID = "";
        },
        [1000],
        newValue
      );
    }
  };

  const isDefaultLocation = () => {
    return (
      selectedLocation?.lat == INITIAL_CENTER.lat &&
      selectedLocation?.lng == INITIAL_CENTER.lng
    );
  };

  const addAddressDetailsHandler = async (e) => {
    if(shareLocation) {
      //sending the selected location to backend
      //after that we will open the wa.me link to particular redcliffe chat
      const { lat, lng } = selectedLocation;
      const { data } = await axios.put(`${PrefixApi}communication/verify-location/?hashid=${hash}`, { lat, lng });
      if(data?.success) {
        window.open(`https://wa.me/+91${phone}?text=I have added my address`, "_self")
      }
      return;
    }
    ripple(e, 250);
    // console.log('selectedLocation', selectedLocation);
    if (isDefaultLocation()) {
      setErrorMessage(RED_CART_ERROR_MESSAGES.select_location);
      return;
    }
    dispatch(
      getGeofenceAreaLatLng({
        lat: selectedLocation?.lat,
        lng: selectedLocation?.lng,
      })
    );
  };

  const backClickHandler = () => {
    setOpenSelectMMILocation(false);
    if (addressDetails) {
      setOpenAddressDetails(true);
    }
  };


  return (
    <>
      <Head>
        <style>{`
        ${Array.from(Array(10), (x) => null)
            .map((ele, index) => `#mLogo${index}`)
            .toString()} {display:none}
        ${Array.from(Array(50), (x) => null)
            .map((ele, index) => `#cst_mid${index}`)
            .toString()} {display:none} 
        #mmiPickerBot {display:none !important} 
        .mapboxgl-ctrl-geolocate {height: 1px !important;width: 1px !important;overflow: hidden !important;opacity: 0 !important;padding: 0 !important;border: none !important;}
        `}</style>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1 interactive-widget=overlays-content"
        />
      </Head>
      <div className={styles.cont}>
        <div id="checkout-map-container" className={styles.mapCont}></div>
        <button
          id="checkout-map-detect-location"
          className={styles.mapDetectLocation}
          onClick={detectLocationHandler}
          // disabled={true}
        >
          <DetectLocationIcon />
          <span id="checkout-map-detect-location-span">Detect Location</span>
        </button>
        {/* <div className={styles.mapZoomControls}>
          <span onClick={() => mapZoomHandler(1)}><AddIcon /></span>
          <span onClick={() => mapZoomHandler(-1)}> <RemoveIcon /></span>
        </div> */}
        <div className={styles.mapSelectedLocationCont}>
          <h6>Select Pick Up Location</h6>
          <div className={styles.mapSelectedLocation}>
            <LocationIcon />
            <div id="map-selected-address">
              {showLoader ? (
                <div className={styles.selectedAddressShimmer}>
                  {Array.from(Array(3), (x) => null).map((val, index) => (
                    <ShimmerCard
                      key={index}
                      cardHeight={"15px"}
                      cardWidth={"70%"}
                      cardBorderRadius={"5px"}
                      forceShimmer={true}
                    />
                  ))}
                </div>
              ) : isDefaultLocation() ? (
                <p>Search location or allow location permission</p>
              ) : (
                <>
                  <span>{getAddressHead(selectedLocation)}</span>
                  <p>{getAddressSubhead(selectedLocation)}</p>
                </>
              )}
            </div>
          </div>
          <button
            type="button"
            className={`${styles.submitButton} ${showLoader || isDefaultLocation() ? styles.disabledEffect : ""}`}
            onClick={addAddressDetailsHandler}
            // disabled={!!geofenceArea}
            disabled={showLoader || isDefaultLocation()}
          >
            {geofenceLoading && selectedLocation ? (
              <CircularProgress
                size={15}
                thickness={6}
                style={{ color: "white" }}
              />
            ) : !!geofenceArea ? (
              RED_CART_ERROR_MESSAGES.geo_fence
            ) : (
             shareLocation ? "Complete booking via whatsapp" : "Enter Complete Address"
            )}
          </button>
        </div>
        <div
          className={styles.mapSearchCont}
          // className={styles.locationCont}
        >
          <div
            className={styles.searchInputCont}
            style={{
              borderBottom:
                MMISuggestedLocations?.length && searchText
                  ? "1px solid #a7a7a7"
                  : "none",
              borderRadius: (MMISuggestedLocations?.length && searchText) ? '15px 15px 0 0' : '15px 15px 15px 15px'
            }}
          >
            {!shareLocation && <ChevronLeftIcon
              fontSize="large"
              className={styles.backIcon}
              onClick={backClickHandler}
            />}
            <input
              className={styles.search}
              type="text"
              placeholder="Search your location" //, street name
              value={searchText}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            {(LOCALITY_TIMEOUT_ID.timeoutID || MMILoading) && searchText ? (
              <CircularProgress
                size={15}
                style={{ color: "#a7a7a7" }}
                thickness={6}
              />
            ) : !searchText ? (
              <SearchIcon className={styles.searchIcon} />
            ) : (
              <CrossIcon
                className={styles.crossIcon}
                onClick={() => setSearchText("")}
              />
            )}
          </div>
          {/* <div className={styles.detectLocation} >
              <DetectLocationIcon />
              <span>Use your current location</span>
              <ChevronRightIcon />
            </div> */}
          {MMISuggestedLocations?.length && searchText ? (
            <div
              id="checkout-address-suggest-cont"
              className={styles.locationSuggestions}
            >
              {MMISuggestedLocations
                // .filter((location) => (!location?.type?.match(/(city)|(district)|(subdistrict)|(state)|(pincode)/i)))
                .map((location) => (
                  <div
                    key={location.eLoc}
                    className={styles.suggestion}
                    onClick={(e) => {
                      handleSelectedSuggestion(e, location);
                      // dispatch(getGeofenceArea({ eloc: location.eLoc }))
                    }}
                  >
                    {/* {getAddressToDisplay(location?.addressTokens)} */}
                    <span>{location?.placeName}</span>
                    <p>{location?.placeAddress}</p>
                  </div>
                ))}
            </div>
          ) : null}
        </div>
        <AlertSnackBar message={errorMessage} setMessage={setErrorMessage} autoHideTime={3000} />
      </div>
    </>
  );
};

const SelectMMILocationDrawer = ({
  openSelectMMILocation,
  setOpenSelectMMILocation,
  setOpenAddressDetails,
  addressDetails,
  setAddressDetails,
  selectedLocation,
  setSelectedLocation,
  shareLocation,
  hash,
  phone
}) => {
  return (
    <Drawer
      open={openSelectMMILocation}
      // onOpen={() => setOpenSelectMMILocation(true)}
      onClose={() => {
        if(!shareLocation) setOpenSelectMMILocation(false)
      }}
      anchor={getDrawerAnchor()}
      sx={{
        "& .MuiDrawer-paper": {
          height: getDrawerHeight("100vh"),
          borderRadius: getDrawerBorderRadius("0", "0"),
        },
      }}
      // ModalProps={{ keepMounted: false, disablePortal: true }}
    >
      <SelectMMILocation
        setOpenSelectMMILocation={setOpenSelectMMILocation}
        setOpenAddressDetails={setOpenAddressDetails}
        addressDetails={addressDetails}
        setAddressDetails={setAddressDetails}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        shareLocation={shareLocation}
        hash={hash}
        phone={phone}
      />
    </Drawer>
  );
};

SelectMMILocationDrawer.defaultProps = {
  shareLocation: false,
  hash: '',
  phone: ""
}

SelectMMILocation.defaultProps = {
  shareLocation: false,
  hash: '',
  phone: ""
}

export { SelectMMILocation as default, SelectMMILocationDrawer };
