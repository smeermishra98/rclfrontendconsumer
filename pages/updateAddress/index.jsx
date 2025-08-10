import { unwrapResult } from "@reduxjs/toolkit";
import PropTypes from "prop-types";
import React, { useEffect, useState, useRef } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { mappls } from "mappls-web-maps";
import {
    getAuthTokenForMapMyIndia,
    getAutoSuggestion,
    checkValidateAddress,
    reverseGeoLocationApi,
    getElocFromLatLng,
    getUserPreFilledAddress,
    postFinalAddress,
} from "../../src/slice/openAddressSlice";
import * as styles from "./UpdateAddress.module.css";
import { BsChevronDown, BsSearch, BsChevronUp } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import { useRouter } from "next/router";
import Image from "next/legacy/image";

export const index = (props) => {
    const [accessToken, setaccessToken] = useState("");
    const [currentLocation, setcurrentLocation] = useState({});
    const [SuggestionList, setSuggestionList] = useState([]);
    const [SelectedPlace, setSelectedPlace] = useState({});
    const [placeAddress, setPlaceAddress] = useState("");
    const [placeAddressToApi, setplaceAddressToApi] = useState("");
    const [lat, setlat] = useState();
    const [long, setlong] = useState();
    const [showErrModal, setShowErrModal] = useState(false);
    const [disableBut, setDisableBut] = useState(false)
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [show, setShow] = useState(false);
    const [hashid, setHashid] = useState("");
    const [error, setError] = useState(false);
    const addressData = useSelector(
        (state) => state?.openAddressSlice.userAddress
    );

    const [addressLine1, setAddressLine1] = useState('');
    const [addressLine2, setAddressLine2] = useState('');
    const [houseNumber, setHouseNumber] = useState('');

    const inputRef = useRef();

    const dispatch = useDispatch();
    const router = useRouter();
    const styleMap = { width: "99%", height: "60vh", display: "inline-block" };
    let mapplsClassObject = new mappls();
    let mapObject;
    let markerObject;

    const getToken = async () => {
        const resp = await dispatch(getAuthTokenForMapMyIndia());
        const dataresp = await unwrapResult(resp);
        setaccessToken(dataresp?.accesstoken);
        return dataresp?.accesstoken;
    };

    const loadMapScript = (token,lat,long) => {
        mapplsClassObject.initialize(token, () => {
            mapObject = mapplsClassObject.Map({
                id: "map-container",
                properties: {
                    center: [lat, long],
                    traffic: false,
                    zoom: 15,
                    geolocation: true,
                    geolocation_callback: async function (data) {
                        setlong(data?.coords?.longitude);
                        setlat(data?.coords?.latitude);
                        const dataT = {
                            lng: data?.coords?.longitude,
                            lat: data?.coords?.latitude,
                            token,
                        };
                        const respEloc = await dispatch(getElocFromLatLng(dataT));
                        const datarespEloc = await unwrapResult(respEloc);
                        if (datarespEloc?.status) {
                            setDisableBut(false)
                            const resp = await dispatch(reverseGeoLocationApi(dataT));
                            const response = await unwrapResult(resp);
                            setPlaceAddress(response?.results[0]?.formatted_address);
                            setplaceAddressToApi(response?.results[0]?.formatted_address)
                            const newObj = {
                                type: "SUBSUBLOCALITY",
                                placeAddress: response?.results[0]?.formatted_address,
                                eLoc: "",
                                placeName: response?.results[0]?.street,
                                alternateName: "",
                                addressTokens: {
                                    houseNumber: response?.results[0]?.houseNumber,
                                    houseName: response?.results[0]?.houseName,
                                    poi: response?.results[0]?.poi,
                                    street: response?.results[0]?.street,
                                    subSubLocality: response?.results[0]?.subLocality,
                                    subLocality: response?.results[0]?.subSubLocality,
                                    locality: response?.results[0]?.locality,
                                    village: response?.results[0]?.village,
                                    subDistrict: response?.results[0]?.subDistrict,
                                    district: response?.results[0]?.district,
                                    city: response?.results[0]?.city,
                                    state: response?.results[0]?.state,
                                    pincode: response?.results[0]?.pincode,
                                },
                            };
                            setSelectedPlace(newObj);
                        } else {
                            setShowErrModal(true);
                            setDisableBut(true)
                        }
                    },
                    clickableIcons: false,
                },
            });
            markerObject = mapplsClassObject.Marker({
                map: mapObject,
                position: { lat: lat, lng: long },
            });
            markerObject.setDraggable({});
            markerObject.addListener("dragend", async function (e) {
                const data = {
                    lng: e?.target?._lngLat?.lng,
                    lat: e?.target?._lngLat?.lat,
                    token,
                };
                setlong(e?.target?._lngLat?.lng);
                setlat(e?.target?._lngLat?.lat);
                const respEloc = await dispatch(getElocFromLatLng(data));
                const datarespEloc = await unwrapResult(respEloc);
                if (datarespEloc?.status) {
                    setDisableBut(false)
                    const resp = await dispatch(reverseGeoLocationApi(data));
                    const response = await unwrapResult(resp);
                    setPlaceAddress(response?.results[0]?.formatted_address);
                    setplaceAddressToApi(response?.results[0]?.formatted_address)
                    const newObj = {
                        type: "SUBSUBLOCALITY",
                        placeAddress: response?.results[0]?.formatted_address,
                        eLoc: "",
                        placeName: response?.results[0]?.street,
                        alternateName: "",
                        addressTokens: {
                            houseNumber: response?.results[0]?.houseNumber,
                            houseName: response?.results[0]?.houseName,
                            poi: response?.results[0]?.poi,
                            street: response?.results[0]?.street,
                            subSubLocality: response?.results[0]?.subLocality,
                            subLocality: response?.results[0]?.subSubLocality,
                            locality: response?.results[0]?.locality,
                            village: response?.results[0]?.village,
                            subDistrict: response?.results[0]?.subDistrict,
                            district: response?.results[0]?.district,
                            city: response?.results[0]?.city,
                            state: response?.results[0]?.state,
                            pincode: response?.results[0]?.pincode,
                        },
                    };
                    setSelectedPlace(newObj);
                } else {
                    // alert("Area not servicesable")
                    setShowErrModal(true);
                    setDisableBut(true)
                }
            });
        });
    };

    const getPreFilledAddress = async () => {
        const data = {
            hashid: router?.query?.hash,
        };
        const resp = await dispatch(getUserPreFilledAddress(data));
        const addressByUser = await unwrapResult(resp);
        return addressByUser
    };

    useEffect(() => {
        setAddressLine1(placeAddress);
        // setAddressLine2("");
        // setHouseNumber("");
    }, [placeAddress]);

    useEffect(() => {

        if (router?.query?.hash) {
            setHashid(router?.query?.hash);
            getToken().then((token) => {
                getPreFilledAddress().then((addressData) => {
                    if (addressData?.address_line1) {
                        setplaceAddressToApi(addressData.address_line1)
                        setAddressLine1(addressData.address_line1)
                        setShow(true);
                    }
                    if (addressData?.address_line2) {
                        setAddressLine2(addressData.address_line2);
                    }
                    if (addressData?.house_number) {
                        setHouseNumber(addressData.house_number);
                    }
                    loadMapScript(token,addressData?.customer_verified_latitude ?? addressData?.latitude,addressData?.customer_verified_longitude ?? addressData?.longitude);
                })
            });
        }
    }, [router.query]);

 const changeLatLong = (lat,long) => {
        if (accessToken) {
            mapObject = mapplsClassObject.Map({
                id: "map-container",
                properties: {
                    center: [lat, long],
                    traffic: false,
                    zoom: 15,
                    geolocation: true,
                    geolocation_callback: async function (data) {
                        setlong(data?.coords?.longitude);
                        setlat(data?.coords?.latitude);
                        const dataTY = {
                            lng: data?.coords?.longitude,
                            lat: data?.coords?.latitude,
                            token: accessToken,
                        };
                        const respEloc = await dispatch(getElocFromLatLng(dataTY));
                        const datarespEloc = await unwrapResult(respEloc);
                        if (datarespEloc?.status) {
                            setDisableBut(false)
                            const resp = await dispatch(reverseGeoLocationApi(dataTY));
                            const response = await unwrapResult(resp);
                            setPlaceAddress(response?.results[0]?.formatted_address);
                            setplaceAddressToApi(response?.results[0]?.formatted_address)
                            const newObj = {
                                type: "SUBSUBLOCALITY",
                                placeAddress: response?.results[0]?.formatted_address,
                                eLoc: "",
                                placeName: response?.results[0]?.street,
                                alternateName: "",
                                addressTokens: {
                                    houseNumber: response?.results[0]?.houseNumber,
                                    houseName: response?.results[0]?.houseName,
                                    poi: response?.results[0]?.poi,
                                    street: response?.results[0]?.street,
                                    subSubLocality: response?.results[0]?.subLocality,
                                    subLocality: response?.results[0]?.subSubLocality,
                                    locality: response?.results[0]?.locality,
                                    village: response?.results[0]?.village,
                                    subDistrict: response?.results[0]?.subDistrict,
                                    district: response?.results[0]?.district,
                                    city: response?.results[0]?.city,
                                    state: response?.results[0]?.state,
                                    pincode: response?.results[0]?.pincode,
                                },
                            };
                            setSelectedPlace(newObj);
                        } else {
                            // alert("Area not servicesable")
                            setShowErrModal(true);
                            setDisableBut(true)
                        }
                    },
                    clickableIcons: false,
                    draggable: true,
                },
            });
            markerObject = mapplsClassObject.Marker({
                map: mapObject,
                position: { lat: lat, lng: long },
            });
            markerObject.setDraggable({});
            markerObject.addListener("dragend", async function (e) {
                const data = {
                    lng: e?.target?._lngLat?.lng,
                    lat: e?.target?._lngLat?.lat,
                    token: accessToken,
                };
                setlong(e?.target?._lngLat?.lng);
                setlat(e?.target?._lngLat?.lat);
                const respEloc = await dispatch(getElocFromLatLng(data));
                const datarespEloc = await unwrapResult(respEloc);
                if (datarespEloc?.status) {
                    setDisableBut(false)
                    const resp = await dispatch(reverseGeoLocationApi(data));
                    const response = await unwrapResult(resp);
                    setPlaceAddress(response?.results[0]?.formatted_address);
                    setplaceAddressToApi(response?.results[0]?.formatted_address)
                    const newObj = {
                        type: "SUBSUBLOCALITY",
                        placeAddress: response?.results[0]?.formatted_address,
                        eLoc: "",
                        placeName: response?.results[0]?.street,
                        alternateName: "",
                        addressTokens: {
                            houseNumber: response?.results[0]?.houseNumber,
                            houseName: response?.results[0]?.houseName,
                            poi: response?.results[0]?.poi,
                            street: response?.results[0]?.street,
                            subSubLocality: response?.results[0]?.subLocality,
                            subLocality: response?.results[0]?.subSubLocality,
                            locality: response?.results[0]?.locality,
                            village: response?.results[0]?.village,
                            subDistrict: response?.results[0]?.subDistrict,
                            district: response?.results[0]?.district,
                            city: response?.results[0]?.city,
                            state: response?.results[0]?.state,
                            pincode: response?.results[0]?.pincode,
                        },
                    };
                    setSelectedPlace(newObj);
                } else {
                    // alert("Area not servicesable")
                    setShowErrModal(true);
                    setDisableBut(true)
                }
            });
        }

    }

    const modalHandler = () => {
        setShowErrModal(false);
        inputRef.current.focus();
        setSuggestionList([]);
    };

    const submitHandler = async () => {
        if (disableBut) {
            setShowErrModal(true);
        } else if (
            addressLine1?.trim()?.length > 0 &&
            addressLine2?.trim()?.length > 0 &&
            houseNumber?.trim()?.length > 0
        ) {
            const data = {
                body: {
                    // email: Email, //email
                    address_line1: placeAddressToApi, // locality auto fill
                    house_number: houseNumber, //house number/flat number
                    address_line2: addressLine2, //Apartment
                    // street_name: Landmark, // landmark
                    lat: lat ? lat : addressData?.latitude , // customer latitude
                    long: long ? long : addressData?.longitude, // customer longitude
                    // city: cityObj?.cityid, // city id
                },
                hashid,
            };
            const resp = await dispatch(postFinalAddress(data));
            const dataResp = await unwrapResult(resp);
            if (dataResp?.success) {
                // alert("");
                setError(false);
                setShowSuccessModal(true);

                setTimeout(() => {
                    window.location.href = `https://api.whatsapp.com/send/?phone=%2B918988980606`;
                }, 5000);
            } else if (dataResp?.detail) {
                alert(`${dataResp?.detail}`);
            } else if (dataResp?.errors) {
                alert(`${dataResp?.errors}`);
            } else {
                setError(true);
            }
        } else {
            setError(true);
        }
    };

    return (
        <>
            <div className={styles.MainConatiner}>
                <div id="map-container" style={styleMap}></div>

                <span className={styles.pinText}>Move the pin to your exact location.</span>
                <div
                    className={styles.user__address__input}
                    style={{
                        boxShadow: SuggestionList?.length > 0 && "3px 3px 10px #00000034",
                    }}
                >
                    <div className={styles.user__address__input__div}>
                        <BsSearch size={18} color={"#2B2B2B"} />
                        <input
                            placeholder="Search Location/Apartment/Area"
                            value={placeAddress}
                            ref={inputRef}
                            onChange={async (e) => {
                                const body = {
                                    token: accessToken,
                                    value: e.target.value,
                                };
                                setPlaceAddress(e.target.value);
                                const Suggestionresp = await dispatch(getAutoSuggestion(body));
                                const suggestions = await unwrapResult(Suggestionresp);
                                setSuggestionList(
                                    suggestions?.suggestedLocations?.filter((item) => {
                                        return (
                                            item?.type !== "CITY" &&
                                            item?.type !== "STATE" &&
                                            item?.type !== "PINCODE"
                                        );
                                    })
                                );
                            }}
                        />
                    </div>

                    {SuggestionList?.length > 0 && (
                        <div className={styles.address__results__wrapper}>
                            <p>Results</p>

                            {SuggestionList.slice(0, 4)?.map((item) => {
                                return (
                                    <>
                                        <div
                                            className={styles.suggested__mono__address}
                                            onClick={async () => {
                                                const data = {
                                                    eloc: item?.eLoc,
                                                };
                                                const resp = await dispatch(checkValidateAddress(data));
                                                const dataResp = await unwrapResult(resp);

                                                if (dataResp?.errors) {
                                                    // alert(`${dataResp?.errors}`);
                                                    setDisableBut(true)
                                                    setShowErrModal(true);
                                                } else {
                                                    setDisableBut(false)
                                                    setSelectedPlace(item);
                                                    setPlaceAddress(item?.placeAddress);
                                                    setplaceAddressToApi(item?.placeAddress)
                                                    changeLatLong(dataResp?.latitude,dataResp?.longitude)
                                                    setSuggestionList([]);
                                                }
                                            }}
                                        >
                                            <p>{item?.placeAddress}</p>
                                        </div>
                                    </>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className={styles.user__update__address__block}>
                    <p onClick={() => setShow(!show)}>
                        Update Address
                        <span>{!show ? <BsChevronDown /> : <BsChevronUp />}</span>
                    </p>

                    <div
                        style={{
                            display: show ? "block" : "none",
                        }}
                    >
                        <div
                            className={styles.update__address__mono__input}
                            onClick={() => inputRef.current.focus()}
                        >
                            <input
                                type="text"
                                placeholder="Enter city/state/area"
                                readonly
                                disabled={true}
                                value={addressLine1}
                            />
                        </div>

                        <div className={styles.update__address__mono__input}>
                            <input
                                type="text"
                                value={houseNumber}
                                placeholder="Enter house number"
                                onChange={(e) => setHouseNumber(e.target.value)}
                            />
                        </div>
                        <div className={styles.update__address__mono__input}>
                            <input
                                type="text"
                                placeholder="Enter locality"
                                value={addressLine2}
                                onChange={(e) => { setAddressLine2(e.target.value) }}
                            />
                        </div>
                    </div>

                    <span>This will help us to collect your sample on time.</span>

                    <p
                        className={styles.error__msg}
                        style={{
                            opacity: error ? 1 : 0,
                        }}
                    >
                        Please enter all details.
                    </p>

                    <button onClick={() => submitHandler()}>Submit</button>
                </div>
            </div>

            {showErrModal && (
                <div className={styles.address__error__modal__wrapper}>
                    <div className={styles.address__error__modal}>
                        <div
                            className={styles.modal__close__btn}
                            onClick={() => setShowErrModal(false)}
                        >
                            <MdClose size={20} color={"#2b2b2b"} />
                        </div>

                        <h4>Sorry!</h4>
                        <p>
                            We don't provide our services in the selected area, please select
                            a different location.
                        </p>

                        <button onClick={() => modalHandler()}>Change Location</button>
                    </div>
                </div>
            )}

            {showSuccessModal && (
                <div className={styles.address__error__modal__wrapper}>
                    <div className={styles.location__success__modal}>
                        <div
                            className={styles.modal__close__btn}
                            onClick={() => setShowSuccessModal(false)}
                        >
                            <MdClose size={20} color={"#2b2b2b"} />
                        </div>
                        <Image
                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/d2e803cc-2b27-4985-9b64-0db56bfb0720.svg"
                            width={52}
                            height={42}
                            layout="intrinsic"
                        />

                        <p>
                            Your location is updated <br /> successfully.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

index.propTypes = {};

const mapStateToProps = (state) => ({});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(index);
