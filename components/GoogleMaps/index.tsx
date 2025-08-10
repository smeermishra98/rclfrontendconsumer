import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { Location, LocationDetails } from "./types";
import dynamic from "next/dynamic";
import DynamicScript from "./DynamicScript";
import styles from "./styles.module.scss";
import { getDrawerAnchor } from "../../shared/utils";
import SelectedLocation from "./SelectedLocation";
import AlertSnackbar from "../CartV2/AlertSnackbar/AlertSnackbar";
import GpsIcon from "../../assets/svg/gps_red.svg";
import SearchIcon from "../../assets/svg/search_icon.svg";
import CrossIcon from "../../assets/svg/crossIcon.svg";
import { CircularProgress } from "@mui/material";
import { useDeviceType } from "../../customHooks";
import { getDisplayAddress } from "../CartV2/AddEditAddressV2/getAddressToDisplay.js";
import { resetGeofenceArea } from "../../src/slice/userSlice";
import { useCart } from "../../src/providers/cart";

const Drawer = dynamic(() => import("@mui/material/Drawer"));

interface IProps {
  openDrawer: boolean;
  setOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  selectedLocation: LocationDetails | null;
  setSelectedLocation: React.Dispatch<React.SetStateAction<LocationDetails>>;
  setOpenAddressDetailsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setCityId: React.Dispatch<React.SetStateAction<string>>;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  setAddingNewAddress: React.Dispatch<React.SetStateAction<boolean>>;
  setAddressDetailsType: React.Dispatch<React.SetStateAction<string>>;
  isEditing: boolean;
  addingNewAddress: boolean;
  locationInfo: {
    title: string;
    description: string;
  };
  setLocationInfo: React.Dispatch<
    React.SetStateAction<{
      title: string;
      description: string;
    }>
  >;
  addressDetailsType: string;
  setExistingAddressInfo: React.Dispatch<React.SetStateAction<any>>;
}

const customMarker = () => {
  const div = document.createElement("div");
  div.id = "marker";
  div.innerHTML = `<div class="marker">
    <p>Sample pickup location</p>
    <div class="gmap-pin" />
  </div>`;
  return div;
};

const GoogleMaps: React.FC<IProps> = ({
  openDrawer,
  setOpenDrawer,
  selectedLocation,
  setSelectedLocation,
  setOpenAddressDetailsDrawer,
  setCityId,
  setIsEditing,
  isEditing,
  setAddingNewAddress,
  addingNewAddress,
  setAddressDetailsType,
  locationInfo,
  setLocationInfo,
  addressDetailsType,
  setExistingAddressInfo,
}) => {
  const { setErrorMessage, errorMessage } = useCart();

  const router = useRouter();

  const dispatch = useDispatch<any>();
  const googleMap = useRef<any>(null);
  const map: any = googleMap.current;
  const mapRef = useRef<HTMLDivElement | null>(null);

  if (!mapRef.current) {
    googleMap.current = null;
  }

  const [inputValue, setInputValue] = useState("");
  const [center, setCenter] = useState<{
    lat: number;
    lng: number;
  }>({ lat: 28.633, lng: 77.2194 });
  // const [locationTitle, setLocationTitle] = useState<string>("Rajiv Chowk");
  const [placesSuggestions, setPlacesSuggestions] = useState<Location[] | null>(
    []
  );
  const [gmapLoaded, setGmapLoaded] = useState<boolean>(false);
  // const [selectedLocation, setSelectedLocation] =
  //   useState<LocationDetails | null>(null);

  const [locationLoading, setLocationLoading] = useState<boolean>(false);

  // error msg for the alert snackbar
  // const [errorMessage, setErrorMessage] = useState<string>("");
  // bool to display error msg, if the location is denied
  const [permissionDeniedMsg, setPermissionDeniedMsg] =
    useState<boolean>(false);

  const [selectedAddress, setSelectedAddress] = useState<string>("");

  const [fetchingSuggestions, setFetchingSuggestions] =
    useState<boolean>(false);

  const [detectingLocation, setDetectingLocation] = useState<boolean>(false);

  const isMobile = useDeviceType() === "mobile";

  // console.log("permissionDeniedMsg", permissionDeniedMsg);

  // console.log(placesPrediction, "placesPrediction");

  // fetching places prediction based on the input provided by the user
  const getPlaceSuggestions = (input: string) => {
    try {
      new window.google.maps.places.AutocompleteService().getPlacePredictions(
        { input, componentRestrictions: { country: "in" } },
        (suggestions: Location[]) => {
          setFetchingSuggestions(false);
          setPlacesSuggestions(suggestions);
        }
      );
    } catch (err: any) {
      console.error(err);
    }
  };

  /**
   * @description function to set the map to center
   * If Map is rendered, then set the center of the map
   * If gmap is loaded, then render the map with the center
   * If gmap is not loaded, then set the center in the state
   */
  const setMapToCenter = (latLng: typeof center) => {
    // console.log("setMapToCenter", latLng);
    if (!map) {
      if (!window.google) {
        setCenter(latLng);
      } else {
        renderMap(latLng, 15);
      }
    } else {
      map?.setCenter(latLng);
      // map?.setZoom(15);
    }
  };

  // useEffect(() => {
  //   if (!mapRef.current && addingNewAddress) {
  //     console.log("running 123")
  //     detectBrowserPermissions();
  //   }
  // }, [mapRef, addingNewAddress]);

  // console.log("mapRef", mapRef.current);

  // console.log("gmap", map);

  const getLatLongForPlace = async (
    placeId: string
  ): Promise<LocationDetails | any> => {
    try {
      const Geocoder = new window.google.maps.Geocoder();
      return Geocoder.geocode(
        { placeId },
        function (results: LocationDetails[], status: string) {
          // console.log("status", status);
          if (status == "OK") {
            setPermissionDeniedMsg(false);
            setSelectedLocation(results[0]);
            setInputValue("");
            setPlacesSuggestions([]);
            const latLng = {
              lat: results[0].geometry.location.lat(),
              lng: results[0].geometry.location.lng(),
            };
            // console.log("getLatLongForPlace", latLng);
            setMapToCenter(latLng);
          }
        }
      );
    } catch (err: any) {
      console.error(err);
    }
  };

  const updateCenter = (map: any) => {
    try {
      const { lat, lng } = map?.getCenter();
      setCenter({
        lat: lat(),
        lng: lng(),
      });
      // empting existing address info once the user make some changes to the map
      setExistingAddressInfo({});
      setPermissionDeniedMsg(false);
      setLocationLoading(true);
      getAddressFromLatLong({ lat: lat(), lng: lng() });
    } catch (err: any) {
      console.error("updateCenter error", err);
    }
  };

  const detectBrowserPermissions = () => {
    try {
      if (navigator.permissions) {
        navigator.permissions.query({ name: "geolocation" }).then((result) => {
          if (result.state !== "denied" && !isEditing) {
            setLocationLoading(true);
            detectUserLocation("autodetect");
          } else {
            setPermissionDeniedMsg(true);
            setLocationLoading(false);
            renderMap(center, 5);
          }
        });
      }
    } catch (err: any) {
      console.warn("detectBrowserPermissions", err);
    }
  };

  // function for rendering the map
  const renderMap = async (latLng: typeof center = center, zoom: number) => {
    // console.log("rendering...", latLng);
    try {
      let map = new window.google.maps.Map(mapRef.current, {
        center: latLng,
        zoom: 15,
        zoomControl: isMobile ? false : true,
        disableDefaultUI: true,
        mapId: window.google.maps.MapTypeId.HYBRID,
        clickableIcons: false,
      });
      googleMap.current = map;

      // loading the advance marker library
      await window.google.maps.importLibrary("marker");

      // drawing a custom marker
      const myMarker = new window.google.maps.marker.AdvancedMarkerElement({
        map,
        content: customMarker(),
        position: latLng,
        title: "",
      });
      // updating the marking position to the center of the map, whenever the map positon updates
      window.google.maps.event.addListener(map, "center_changed", () => {
        const position = map?.getCenter();
        myMarker.position = position;
      });

      // updating lat/lng in the state when the map dragging ends
      window.google.maps.event.addListener(map, "dragend", () => {
        updateCenter(map);
        // map?.setZoom(15);
      });

      // removing place suggesstions on map dragging
      window.google.maps.event.addListener(map, "drag", () =>
        setPlacesSuggestions([])
      );

      // updating lat/lng in the state when the map zooming ends
      window.google.maps.event.addListener(map, "zoom_changed", () =>
        updateCenter(map)
      );
    } catch (err: any) {
      console.error(err);
    }
  };

  const getAddressFromLatLong = async (latLng: typeof center) => {
    // console.log("fetching...", latLng);
    try {
      if (latLng && addressDetailsType) {
        new window.google.maps.Geocoder()
          .geocode({
            location: latLng,
          })
          .then((res: any) => {
            const indiaResults = res?.results?.filter(
              (location: LocationDetails) => {
                return location.address_components?.some(
                  (component) =>
                    component.short_name === "IN" &&
                    component.types?.includes("country")
                );
              }
            );
            setLocationLoading(false);
            if (indiaResults?.length > 0) {
              setSelectedLocation(indiaResults[0]);
            } else {
              setSelectedLocation(null);
              setLocationInfo({ title: "", description: "" });
              setSelectedAddress("");
            }
            // console.log("running...", {res: res?.results, indiaResults});
          });
      }
    } catch (err: any) {
      console.warn("getAddressFromLatLong", err);
    }
  };

  // getting user location
  const detectUserLocation = (
    type: "autodetect" | "manual" = "manual",
    errMsg?: string
  ) => {
    try {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // console.log("coordinates", position);
          const latLng = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setDetectingLocation(false);
          setExistingAddressInfo({});
          setMapToCenter(latLng);
          setCenter(latLng);
          getAddressFromLatLong(latLng);

          if (type === "autodetect") {
            // console.log("autodetect", latLng);
            setMapToCenter(latLng);
            map?.setZoom(15);
          }
        },
        (error) => {
          // console.warn("geolocation error", error);
          // checking if the user has denied the location access
          if (error.code === 1) {
            setDetectingLocation(false);
            setPermissionDeniedMsg(true);
            setLocationLoading(false);
            setErrorMessage(errMsg ?? "Permission denied");
          }
        }
      );
    } catch (err: any) {
      console.error("detectUserLocation", err);
    }
  };

  // adding the event listener to render map when the component initalizes
  useEffect(() => {
    setTimeout(() => {
      getAddressFromLatLong(center);
    }, 200);
    if (!gmapLoaded) {
      const callback = () => {
        // rendering the google map with some defauls
        setGmapLoaded(true);
        renderMap(center, 15);
      };
      if (typeof window?.google !== "undefined") {
        callback();
      } else {
        document.addEventListener("googleMapEvent", callback);
        return () => document.removeEventListener("googleMapEvent", callback);
      }
    }
  }, [center]);

  // useEffect(() => {
  //   if (addressDetailsType?.trim()?.length === 0) {
  //     setCenter({ lat: 28.633, lng: 77.2194 });
  //   }
  // }, [addressDetailsType]);

  /*
    - instead of empting selectedLocation on drawer close, we will be emptying it only if the user is adding a new address
  */
  useEffect(() => {
    if (addingNewAddress) {
      setSelectedLocation(null);
      setLocationInfo({ title: "", description: "" });
      // setCenter({ lat: 28.633, lng: 77.2194 });
      detectBrowserPermissions();
    }
  }, [addingNewAddress]);

  // fetching address from google maps api on type of user input
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (inputValue?.length >= 3) {
      setFetchingSuggestions(true);
      timeout = setTimeout(() => getPlaceSuggestions(inputValue), 1000);
    } else if (inputValue?.trim()?.length === 0) {
      setFetchingSuggestions(false);
      setPlacesSuggestions([]);
    }
    return () => clearTimeout(timeout);
  }, [inputValue]);

  // fetching address based on the lat and lng
  // useEffect(() => {

  // }, [center]);

  // generating the address when selected location changes
  useEffect(() => {
    if (selectedLocation) {
      const { addressStr } = getDisplayAddress(selectedLocation);
      if (addressStr) {
        setSelectedAddress(addressStr);
      }

      // @ts-ignore
      if (selectedLocation?.latitude && selectedLocation?.longitude) {
        setAddressDetailsType("backgroundUpdate");
        map?.setCenter({
          // @ts-ignore
          lat: +selectedLocation?.latitude,
          // @ts-ignore
          lng: +selectedLocation?.longitude,
        });
        setCenter({
          // @ts-ignore
          lat: +selectedLocation?.latitude,
          // @ts-ignore
          lng: +selectedLocation?.longitude,
        });
      }
    }
  }, [selectedLocation]);

  useEffect(() => {
    if (!openDrawer) {
      setSelectedAddress("");
      // @ts-ignore
      dispatch(resetGeofenceArea());
      setIsEditing(false);
      setGmapLoaded(false);
      setExistingAddressInfo({});
      setInputValue("")
    }
  }, [openDrawer]);


  return (
    <>
      <Drawer
        anchor={getDrawerAnchor()}
        open={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
          setAddingNewAddress(false);
          setAddressDetailsType("")
        }}
        ModalProps={{
          keepMounted: true,
        }}
        classes={{ paper: styles.map__drawer }}
      >
        <DynamicScript id="map-script">
          {`
              function myMap() {
                // creating a custom google map event and then firing it
                const googleMapEvent = new Event('googleMapEvent');
                document.dispatchEvent(googleMapEvent);
              }
          `}
        </DynamicScript>
        <DynamicScript
          id="google-maps"
          src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&callback=myMap&libraries=places`}
        />
        <div className={styles.map__box}>
          <div className={styles.map__predictions}>
            <div className={styles.map__input}>
              <input
                type="text"
                name="autocomplete"
                id="autocomplete"
                placeholder="Search your location"
                style={
                  placesSuggestions?.length > 0
                    ? {
                        borderBottomLeftRadius: "0",
                        borderBottomRightRadius: "0",
                      }
                    : {}
                }
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <div
                className={styles.map__input__icon}
                onClick={() => {
                  setOpenDrawer(false);
                  if (addingNewAddress) setAddingNewAddress(false);
                }}
              >
                <ArrowBackIosIcon color="inherit"  fontSize="inherit" />
              </div>
              <div className={styles.map__input__icon2}>
                {fetchingSuggestions ? (
                  <CircularProgress
                    size={15}
                    style={{ color: "#a7a7a7" }}
                    thickness={6}
                  />
                ) : !inputValue ? (
                  <SearchIcon className={styles.map__input__searchIcon} />
                ) : (
                  <CrossIcon
                    onClick={() => setInputValue("")}
                    className={styles.map__input__crossIcon}
                  />
                )}
              </div>
            </div>
            {placesSuggestions && placesSuggestions?.length > 0 && (
              <div className={styles.map__predictions__container}>
                {placesSuggestions.map(
                  (suggestion: Location, index: number) => {
                    const locationTitle = suggestion.terms[0].value;
                    return (
                      <div
                        key={index}
                        className={styles.map__predictions__item}
                        onClick={() => {
                          setExistingAddressInfo({});
                          getLatLongForPlace(suggestion.place_id);
                        }}
                      >
                        <p>{locationTitle}</p>
                        <p>{suggestion.description}</p>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>

          {/* this div contains the map */}
          <div ref={mapRef} id="map" className={styles.map__container} />

          <div className={styles.map__location}>
            <SelectedLocation
              selectedLocation={selectedLocation}
              locationLoading={locationLoading}
              permissionDeniedMsg={permissionDeniedMsg}
              selectedAddress={selectedAddress}
              setErrorMessage={setErrorMessage}
              setOpenAddressDetailsDrawer={setOpenAddressDetailsDrawer}
              setOpenSelectMMILocationDrawer={setOpenDrawer}
              setCityId={setCityId}
              isEditing={isEditing}
              setIsEditing={setIsEditing}
              setAddressDetailsType={setAddressDetailsType}
              locationInfo={locationInfo}
              setLocationInfo={setLocationInfo}
              center={center}
              addressDetailsType={addressDetailsType}
              addingNewAddress={addingNewAddress}
            /> 
            <button
              className={styles.map__detect}
              disabled={detectingLocation}
              onClick={() => {
                setLocationLoading(true);
                setPermissionDeniedMsg(false);
                setDetectingLocation(true);
                detectUserLocation(
                  "autodetect",
                  "Please grant location permission"
                );
                setPlacesSuggestions([]);
                setInputValue("");
                // navigator.permissions.query({ name: "geolocation" }).then(res => {
                //   if(res.state === "granted") {
                //     map?.setZoom(15);
                //   }
                // })
                // map?.setZoom(15);
              }}
            >
              <div className={styles.map__detect__icon}>
                <GpsIcon style={{ width: "100%", height: "100%" }} />
              </div>
              <p>{detectingLocation ? "Locating..." : "Locate Me"}</p>
            </button>
          </div>
        </div>
      </Drawer>
      {router?.pathname?.includes("myaddress") && (
        // @ts-ignore
        <AlertSnackbar
          message={errorMessage}
          setMessage={setErrorMessage}
          autoHideTime={3000}
          elemId={"error-msg"}
        />
      )}
    </>
  );
};

export default GoogleMaps;
