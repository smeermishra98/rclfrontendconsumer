export const getAddressHead = (location) => {
  if (location?.placeName || location?.placeAddress)
    return location?.placeName
  else if (location?.address_line1) {
    return location?.address_line1?.slice(0, location?.address_line1?.indexOf(','))
  }
  else {
    let addr = getAddressToDisplay(location)
    return addr?.slice(0, addr?.indexOf(','))
  }
}

export const getAddressSubhead = (location) => {
  if (location?.placeName || location?.placeAddress)
    return location?.placeAddress
  else if (location?.address_line1) {
    return location?.address_line1?.slice(location?.address_line1?.indexOf(',') + 1)
  }
  else {
    let addr = getAddressToDisplay(location)
    return addr?.slice(addr?.indexOf(',') + 1)
  }
}

export const getDisplayAddress = (selectedLocation) => {
  let addressStr = "";
  let locationTitle = "";
  try {
    if (selectedLocation) {
      const addressComponents = selectedLocation?.address_components;
      if (addressComponents?.length > 0) {
        
        for (let i = 0; i < addressComponents.length; i++) {
          const current = addressComponents[i];
          if (
            !current?.types?.includes("country") &&
            !current?.types?.includes("plus_code")
          ) {
            addressStr += `${current?.short_name}, `;
          }
        }

        // removing the extra space and "," at the end
        addressStr = addressStr.trim().slice(0, -1);

        const addressChunks = addressStr?.split(", ");

        for (let i = 0; i < addressChunks?.length; i++) {
          const cur = addressChunks[i];

          if (cur?.length >= 3) {
            locationTitle = cur;
            break;
          }
        }
      }
    }
  } catch(err) {
    console.warn(err);
  }
  return { addressStr, locationTitle }
}


export const getAddressToDisplay = (location, seperator = ", ") => {
  let addr = ""
  addr += (location?.poi ? location.poi + seperator : "")
  if (location?.street && location?.street?.toLowerCase() !== "unnamed road")
    addr += (location.street + seperator)
  addr += (location?.village ? location.village + seperator : "")
  addr += (location?.subSubLocality ? location.subSubLocality + seperator : "")
  addr += (location?.subLocality ? location.subLocality + seperator : "")
  addr += (location?.locality ? location.locality + seperator : "")
  addr += (location?.city ? location.city + seperator : "")
  // addr += (location?.subDistrict ? location.subDistrict + seperator : "")
  // addr += (location?.district ? location.district + seperator : "")
  addr += (location?.state ? location.state + seperator : "")
  addr += (location?.pincode ? location.pincode + seperator : "")
  return addr.slice(0, -2);
}