import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CircularProgress, Drawer } from "@mui/material";
import { capitalizeString, getDrawerAnchor } from "../../shared/utils";
import CloseIcon from "@mui/icons-material/Close";
import RedLocationIcon from "../../assets/svg/location_red.svg";
import EditIcon from "../../assets/svg/edit.svg";
import DeleteIcon from "../../assets/svg/delete-icon.svg";
import { useRouter } from "next/router";
import styles from "./addressInfo.module.scss";
import { LocationDetails } from "./types";
import { getDisplayAddress } from "../CartV2/AddEditAddressV2/getAddressToDisplay";
import {
  addAddress,
  getAddresses,
  resetAddressAdded,
  updateAddress,
} from "../../src/slice/userSlice";

interface IProps {
  openDrawer: boolean;
  setOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  selectedLocation: LocationDetails | null;
  setSelectedLocation: React.Dispatch<
    React.SetStateAction<LocationDetails | null>
  >;
  addressDetailsType: "add" | "edit" | "" | string;
  setAddressDetailsType: React.Dispatch<
    React.SetStateAction<"add" | "edit" | "">
  >;
  setOpenMapDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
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
  existingAddressInfo: any; // variable to hold the address details coming from backend (since the format is different)
  setExistingAddressInfo: React.Dispatch<React.SetStateAction<any>>;
  cityId: any;
  setOpenDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  setAddingNewAddress: React.Dispatch<React.SetStateAction<boolean>>;
}

interface AddressInputProps {
  id: string;
  labelText: string;
  type: string;
  value: string;
  required: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const AddressInput: React.FC<AddressInputProps> = ({
  id,
  labelText,
  type,
  value,
  required,
  onChange,
}) => {
  return (
    <div className={styles.address__input}>
      <label htmlFor={id}>
        {labelText}
        {required ? "*" : ""}
      </label>
      <input
        required={required}
        type={type}
        value={value}
        id={id}
        maxLength={100}
        pattern="^[A-Za-z0-9]+.*$"
        onInvalid={(e) => {
          (e.target as HTMLInputElement).setCustomValidity(
            "Enter a Valid Address"
          );
        }}
        onInput={(e) => {
          let newValue = (e.target as HTMLInputElement).value;
          if (newValue.match(/^[A-Za-z0-9]+.*$/)) {
            (e.target as HTMLInputElement).setCustomValidity("");
          } else {
            (e.target as HTMLInputElement).setCustomValidity(
              "Enter a Valid Address"
            );
            let trimmedValue = newValue?.trim();
            if (trimmedValue !== newValue) {
              // setLandmark(trimmedValue)      //not working if set landmark
              (e.target as HTMLInputElement).value = trimmedValue;
            }
          }
        }}
        title="Only letters, numbers, and spaces are allowed."
        onChange={onChange}
      />
    </div>
  );
};

const AddressInfoDrawer: React.FC<IProps> = ({
  openDrawer,
  setOpenDrawer,
  selectedLocation,
  setSelectedLocation,
  addressDetailsType,
  setAddressDetailsType,
  setOpenMapDrawer,
  isEditing,
  setIsEditing,
  locationInfo,
  setLocationInfo,
  cityId,
  existingAddressInfo,
  setExistingAddressInfo,
  setOpenDeleteModal,
  setAddingNewAddress
}) => {
  const dispatch = useDispatch<any>();
  const router = useRouter();
  const { addressAdded } = useSelector((state: any) => state.user);

  const [saveAs, setSaveAs] = useState<string>("home");
  const [inputValues, setInputValues] = useState({
    address: "",
    floor: "",
    landmark: "",
  });
  const [addressId, setAddressId] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const selectedSaveAsStyle: React.CSSProperties = {
    background: "linear-gradient(223deg, #FFF 0%, #DBF5F9 100%)",
    border: "1px solid #659ac9",
  };

  const inputOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValues((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const addressHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const body = {
      address_line1: `${locationInfo.description}`,
      house_number: inputValues.address,
      address_line2: inputValues.floor,
      city: cityId ?? existingAddressInfo?.id,
      street_name: inputValues.landmark,
      latitude: selectedLocation.geometry.location.lat(),
      longitude: selectedLocation.geometry.location.lng(),
      booking_for: saveAs,
      app: "web_consumer",
    };

    setLoading(true);

    if (addressId) {
      dispatch(
        // @ts-ignore
        updateAddress({
          id: addressId,
          body,
        })
      );
    } else {
      // @ts-ignore
      dispatch(addAddress({ body }));
    }
  };

  const closeDrawer = () => {
    setOpenDrawer(false);
    setAddressDetailsType("");
    setSelectedLocation(null);
    setAddingNewAddress(false);
    setSaveAs("home");
    setInputValues({
      address: "",
      floor: "",
      landmark: "",
    });
    setAddressId(null);
    setExistingAddressInfo({});
  };

  // selecting the "saveAs" variable
  useEffect(() => {
    if (selectedLocation) {
      if (addressDetailsType === "edit") {
        setExistingAddressInfo(selectedLocation);

        // @ts-ignore
        setAddressId(selectedLocation?.id);

        // @ts-ignore
        setSaveAs(selectedLocation?.booking_for?.toLowerCase());

        setInputValues({
          // @ts-ignore
          address: selectedLocation?.house_number,
          // @ts-ignore
          floor: selectedLocation?.address_line2,
          // @ts-ignore
          landmark: selectedLocation?.street_name,
        });
      } else {
        // emptying the input values if the user is updating or adding an address
        if (addressDetailsType === "update" || addressDetailsType === "add") {
          setInputValues({
            address: "",
            floor: "",
            landmark: "",
          });
        }

        // if existing location is not present, we'll use selectedLocation variable to get the display address
        if(Object.keys(existingAddressInfo).length === 0) {
          const { locationTitle: title, addressStr } =
            getDisplayAddress(selectedLocation);
          setLocationInfo({
            title,
            description: addressStr,
          });
        } else {
          setLocationInfo({
            title: existingAddressInfo?.address_line1?.split(", ")[0],
            description: existingAddressInfo?.address_line1
          })
        }
      }
    }
  }, [selectedLocation, addressDetailsType, existingAddressInfo]);

  // resetting some state once the address is added/updated successfully
  useEffect(() => {
    if (addressAdded) {
      setAddressId(null);
      dispatch(resetAddressAdded());
      setLoading(false);
      setOpenDrawer(false);
      dispatch(getAddresses())
      setTimeout(() => {
        document.getElementById("address-div")?.scrollTo({
          top: 0,
          behavior: 'smooth'
        })
      }, 200)
    }
  }, [addressAdded]);

  // console.log("hello_world", {
  //   selectedLocation,
  //   inputValues,
  //   saveAs,
  //   locationInfo,
  //   addressDetailsType,
  //   existingAddressInfo,
  // });

  //----------------------Event---------------  
  const saveAddressEvent = () => {
    window?.gtag("event", "rcl_add_edit_address_save", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });

    window?.Moengage?.track_event("rcl_add_edit_address_save", {
      screen_name: `https://redcliffelabs.com/${router?.asPath}`
    });
  }

  return (
    <>
      <Drawer
        anchor={getDrawerAnchor()}
        open={openDrawer}
        onClose={closeDrawer}
        classes={{ paper: styles.address__drawer }}
      >
        <div className={styles.address__info}>
          <div className={styles.address__head}>
            <p>
              {addressDetailsType !== "add"
                ? "Edit Address"
                : "Enter Address Details"}
            </p>
            <CloseIcon
              onClick={closeDrawer}
              className={styles.address__head__close}
              fontSize="inherit"
            />
          </div>

          <div className={styles.address__selected}>
            <div className={styles.address__selected__container}>
              <div className={styles.address__selected__title}>
                <div className={styles.address__selected__locationIcon}>
                  <RedLocationIcon style={{ width: "100%", height: "100%" }} />
                </div>
                <h3>{locationInfo.title}</h3>
              </div>
              <div
                className={styles.address__selected__editIcon}
                onClick={() => {
                  setOpenDrawer(false);
                  setOpenMapDrawer(true);
                  setIsEditing(true);
                }}
              >
                <EditIcon style={{ width: "100%", height: "100%" }} />
              </div>
            </div>

            <p>{locationInfo.description}</p>
          </div>

          <div className={styles.address__saveAs}>
            <p>Save as*</p>
            <div className={styles.address__saveAs__options}>
              {["home", "parent's", "spouse", "others"].map((item, index) => {
                return (
                  <div
                    style={saveAs === item ? selectedSaveAsStyle : {}}
                    className={styles.address__saveAs__item}
                    key={index}
                    onClick={() => setSaveAs(item)}
                  >
                    <p>{capitalizeString(item)}</p>
                  </div>
                );
              })}
            </div>

            <form onSubmit={addressHandler}>
              <div className={styles.address__saveAs__inputs}>
                <AddressInput
                  id="address"
                  labelText="House No/Flat No."
                  onChange={inputOnChange}
                  type="text"
                  value={inputValues.address}
                  required
                />
                <AddressInput
                  id="floor"
                  labelText="Apartment/Building Name/Colony"
                  onChange={inputOnChange}
                  type="text"
                  value={inputValues.floor}
                  required
                />
                <AddressInput
                  id="landmark"
                  labelText="Landmark"
                  onChange={inputOnChange}
                  type="text"
                  value={inputValues.landmark}
                  required
                />
              </div>

              <div className={styles.address__saveAs__btns}>
                {addressDetailsType !== "add" && !window.location?.href.includes("checkout") && (
                  <div className={styles.address__saveAs__btns__delete} onClick={() => {
                    setOpenDeleteModal(true)
                    setOpenDrawer(false);
                  }}>
                    <DeleteIcon style={{ width: "100%", height: "100%" }} />
                  </div>
                )}
                <button type="submit" onClick={() => {saveAddressEvent()}}>
                  {loading ? (
                    <CircularProgress size={"16px"} color="inherit" />
                  ) : (
                    "Save Address"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default AddressInfoDrawer;
