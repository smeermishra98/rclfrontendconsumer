import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ShimmerCard from "../shimmerCard/shimmerCard";
import LocationRed from "../../assets/svg/location_red.svg";
import { useRouter } from "next/router";
import styles from "./styles.module.scss";
import { LocationDetails } from "./types";
import { CircularProgress } from "@mui/material";
import { getGeofenceAreaLatLng } from "../../src/slice/userSlice";
import { RED_CART_ERROR_MESSAGES } from "../../shared/variables";

interface IProps {
  selectedLocation: LocationDetails;
  locationLoading: boolean;
  permissionDeniedMsg: boolean;
  isEditing: boolean;
  selectedAddress: string;
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>;
  setOpenAddressDetailsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenSelectMMILocationDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  setAddressDetailsType: React.Dispatch<React.SetStateAction<string>>;
  setCityId: React.Dispatch<React.SetStateAction<string>>;
  locationInfo: {
    title: string;
    description: string;
  }
  setLocationInfo: React.Dispatch<React.SetStateAction<{
    title: string;
    description: string;
  }>>
  center: {
    lat: number;
    lng: number
  }
  addressDetailsType: string;
  addingNewAddress: boolean;
}

const SelectedLocation: React.FC<IProps> = ({
  selectedLocation,
  locationLoading,
  permissionDeniedMsg,
  selectedAddress,
  setErrorMessage,
  setOpenAddressDetailsDrawer,
  setOpenSelectMMILocationDrawer,
  setCityId,
  setIsEditing,
  isEditing,
  setAddressDetailsType,
  locationInfo,
  setLocationInfo,
  center,
  addressDetailsType,
  addingNewAddress
}) => {
  // console.log("selectedLocation", selectedLocation);

  const dispatch = useDispatch();
  const router = useRouter();
  const {
    geofenceLoading,
    geofenceArea,
    error,
  } = useSelector((state: any) => state.user);

  const btnDisabled = ((selectedLocation === null && addressDetailsType === "add" && !isEditing)) || locationLoading;

  let locationTitle: string = "";

  const addressChunks = selectedAddress?.split(", ");

  for (let i = 0; i < addressChunks?.length; i++) {
    const cur = addressChunks[i];

    if (cur?.length >= 3) {
      locationTitle = cur;
      break;
    }
  }

  useEffect(() => {
    if (error) {
      setErrorMessage(RED_CART_ERROR_MESSAGES.geo_fence);
    }
  }, [error]);

  useEffect(() => {
    if (geofenceArea && geofenceArea?.status) {
      setAddressDetailsType(prev => prev !== "add" && isEditing ? "update" : "add");
      setOpenAddressDetailsDrawer(true);
      setCityId(geofenceArea?.cityid);
      setOpenSelectMMILocationDrawer(false);
    }
  }, [geofenceArea]);

  const verifyLocation = async () => {
    try {
      dispatch(
        // @ts-ignore
        getGeofenceAreaLatLng({
          lat: selectedLocation?.geometry?.location?.lat() ?? center.lat,
          lng: selectedLocation?.geometry?.location?.lng() ?? center.lng,
        })
      );
    } catch (err: any) {
      console.error(err);
    }
  };

  //--------------------Event----------------------------------

  const pickAddressLocationEvent = () => {
    if (selectedAddress) {
      window?.gtag("event", "rcl_edit_address_location_pick", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`,
        
      });

      window?.Moengage?.track_event("rcl_edit_address_location_pick", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`
      });
    } else {
      window?.gtag("event", "rcl_add_address_location_pick", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`
      });

      window?.Moengage?.track_event("rcl_add_address_location_pick", {
        screen_name: `https://redcliffelabs.com/${router?.asPath}`
      });
    }
  }

  return (
    <>
      <h3>Select Pick Up Location</h3>
      <div className={styles.map__location__selected}>
        <div className={styles.map__location__selected__icon}>
          <LocationRed style={{ width: "100%", height: "100%" }} />
        </div>
        {locationLoading ? (
          <div className={styles.map__location__shimmer}>
            {Array.from(Array(3), (x) => null).map((val, index) => (
              // @ts-ignore
              <ShimmerCard
                key={index}
                cardHeight={"10px"}
                cardWidth={"70%"}
                cardBorderRadius={"5px"}
                forceShimmer={true}
              />
            ))}
          </div>
        ) : (
          <>
            {permissionDeniedMsg && !selectedLocation ? (
              <p>Search location or allow location permission</p>
            ) : (
              <>
                <p>{locationInfo?.title ? locationInfo.title : (selectedAddress && locationTitle)}</p>
                <p>{locationInfo?.description ? locationInfo?.description : selectedAddress ?? ""}</p>
              </>
            )}
          </>
        )}
      </div>
      <div className={styles.map__fullAddress}>
        <button
          type="button"
          style={
            btnDisabled
              ? { opacity: 0.5, filter: "grayscale(1)", cursor: "not-allowed" }
              : {}
          }
          disabled={btnDisabled}
          onClick={()=>{pickAddressLocationEvent(),verifyLocation()}}
        >
          {geofenceLoading ? (
            <CircularProgress color="inherit" size="16px" />
          ) : (
            " Enter Complete Address"
          )}
        </button>
      </div>
    </>
  );
};

export default SelectedLocation;
