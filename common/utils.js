export const validation = (data) => {
  const errors = {};
  for (const property in data) {
    if (!data[property])
      errors[property] = `Please Enter ${
        property?.replace("_", " ") ? property?.replace("_", " ") : property
      }`;
    if (property === "email" && !data[property])
      errors[property] = ValidateEmailAddress(data[property]);
  }
  return errors;
};
//HANDEL USEPHONE FUNCTION BELOW THIS COMMENT 2
export const validatePhoneNumber = (val) => {
  let phoneno = /^\d{10}$/;
  let canditionText = "";
  console.log(val);
  if (!val.match(phoneno) || parseInt(val[0]) < 6) {
    canditionText = "Enter a valid number";
    return canditionText;
  } else {
    return canditionText;
  }
};
export const ValidateEmailAddress = (emailString) => {
  const regex =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  if (!emailString) return "Please enter email";
  if (!regex.test(emailString.trim())) return "Email is not valid";
  // var atSymbol = emailString.indexOf('@')
  // if (atSymbol < 1) return 'Email is not valid'
  // var dot = emailString.indexOf('.')
  // if (dot <= atSymbol + 2) return 'Email is not valid'
  // if (dot === emailString.length - 1) return 'Email is not valid'
  return "";
};
export const onKeyOnlyCharacter = (evt) => {
  var theEvent = evt || window.event;
  var key = theEvent.keyCode || theEvent.which;
  key = String.fromCharCode(key);
  var regex = /^([A-Za-z]+[ ]?)+$/;
  if (!regex.test(key)) {
    theEvent.returnValue = false;
    if (theEvent.preventDefault) theEvent.preventDefault();
  }
};
export const onKeyPress = (evt) => {
  var theEvent = evt || window.event;
  var key = theEvent.keyCode || theEvent.which;
  key = String.fromCharCode(key);
  var regex = /^[0-9\b]+$/;
  if (!regex.test(key)) {
    theEvent.returnValue = false;
    if (theEvent.preventDefault) theEvent.preventDefault();
  }
  if (theEvent.target.value.length > 9) {
    theEvent.returnValue = false;
    if (theEvent.preventDefault) theEvent.preventDefault();
  }
};
export const Scroll = () => {
  window.scroll({
    top: 0,
    behavior: "smooth",
  });
};

export const ScrollToposition = (screen) => {
  screen
    ? window.scroll({
        top: 3200,
        left: 0,
        behavior: "smooth",
      })
    : window.scroll({
        top: 2550,
        left: 0,
        behavior: "smooth",
      });

  console.log(screen);
};
export const FetchHeader = () => {
  const userDetails = JSON.parse(localStorage.getItem("user"));
  const token = userDetails && userDetails?.token;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Token ${token}`,
  };
  return {
    headers,
  };
};
export const lpBannerImage = (packDetail) => {
  let classSet = { class: "", image: "" };
  let checkW = typeof window !== "undefined";
  if (checkW && window.location?.pathname.includes("lp/antenatal-test")) {
    classSet = {
      class: "lpWomen",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/01558fcb-e2ea-4b52-a5a4-ac15d23613df.webp",
    };
  } else if (
    checkW &&
    window.location?.pathname.includes("lp/cancer-screening-female")
  ) {
    classSet = {
      class: "lpWomen",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/01558fcb-e2ea-4b52-a5a4-ac15d23613df.webp",
    };
  } else if (
    checkW &&
    window.location?.pathname.includes("lp/women-smart-health-package")
  ) {
    classSet = {
      class: "lpWomen",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/01558fcb-e2ea-4b52-a5a4-ac15d23613df.webp",
    };
  } else if (packDetail?.recommended_gender == "female") {
    classSet = {
      class: "lpWomen",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/01558fcb-e2ea-4b52-a5a4-ac15d23613df.webp",
    };
  } else {
    classSet = {
      class: "lpDefault",
      image:
        "https://staticcdn.redcliffelabs.com/media/gallary-file/None/2d61ce31-3f00-4c63-b14b-d172e7ec8298.webp",
    };
  }
  return classSet;
};

export const HandelCardId = (cards) => {
  let idArray = [];

  cards.map((values) => {
    idArray.push(values?.package?.id);
  });
  const splitArray = idArray.toString();
  return splitArray;
};

export async function Hash256(string) {
  if (string) {
    const utf8 = new TextEncoder().encode(string);
    const hashBuffer = await crypto.subtle.digest("SHA-256", utf8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((bytes) => bytes.toString(16).padStart(2, "0"))
      .join("");
    return hashHex;
  }
  return ""
}
