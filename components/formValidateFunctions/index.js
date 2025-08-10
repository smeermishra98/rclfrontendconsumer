//HANDEL USERNAME CHANGE
export const verifyUserName = (
  newUserName,
  setUserName,
  setUserNameError,
  userName = ""
) => {
  setUserName(newUserName);
  const characterRegex = /^([A-Za-z]+[ ]?)+$/;
  if (newUserName !== "") {
    if (!newUserName.match(characterRegex)) {
      setUserNameError("Invalid User Name");
    } else {
      setUserNameError("");
    }
  } else {
    setUserNameError("");
  }
};
export const verifyString = (design, setDesignation, setDesignationError) => {
  setDesignation(design);
  const characterRegex = /^([A-Za-z]+[ ]?)+$/;
  if (design !== "") {
    if (!design.match(characterRegex)) {
      setDesignationError("Invalid Designation");
    } else {
      setDesignationError("");
    }
  } else {
    setDesignationError("");
  }
};
export const verifyCity = (design, setCity, setCityError) => {
  setCity(design);
  const characterRegex = /^([A-Za-z]+[ ]?)+$/;
  if (design !== "") {
    if (!design.match(characterRegex)) {
      setCityError("Invalid City");
    } else {
      setCityError("");
    }
  } else {
    setCityError("");
  }
};
//HANDEL PHONENUMBER CHANGE
export const verifyUserNumber = (
  newUserNumber,
  setUserNumber,
  setUserNumberError,
  matchNumber = "withoutPrefix",
  userNumber = ""
) => {
  setUserNumber(newUserNumber);
  if (!newUserNumber) {
    setUserNumberError("");
  } else {
    // let phoneno = /^\d{10}$/;
    // if (!newUserNumber.match(phoneno) || parseInt(newUserNumber[0]) < 6) {
    //   setUserNumberError("Enter a valid number");
    //   // return false;
    // } else {
    //   setUserNumberError("");
    // }

    const regex =
      matchNumber === "withPrefix"
        ? /^([+91]{1,3}|0)?[6-9]?[0-9]{0,9}$/
        : /^[6-9][0-9]{0,9}$/;
    if (newUserNumber.match(regex)) {
      setUserNumberError("");
    } else {
      setUserNumberError("Enter a Valid Number");
    }
  }
};

// export const verifyUserEmail = (
//   newUserEmail,
//   setUserEmail,
//   setUserEmailError,
//   userEmail = ""
// ) => {
//   setUserEmail(newUserEmail);
//   // const emailRegex = /^$/
// }

export const verifyUserEmailOnBlur = (userEmail, setUserEmailError) => {
  const regex =
    /^(?=[A-Z0-9@._%+-]{6,254}$)[A-Z0-9._%+-]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,8}[A-Z]{2,63}$/i;
  if (userEmail === "") {
    return;
  }
  if (userEmail.match(regex) === null) {
    setUserEmailError("Enter a Valid Email");
    return false;
  }
};

//VALIDATE PHONENUMBER
export const phoneNumberValidator = (number, matchNumber = "withoutPrefix") => {
  const validNumberRegex =
    matchNumber === "withPrefix"
      ? /^(\+91|91|0)?[6-9][0-9]{9}$/
      : /^[6-9][0-9]{9}$/;
  if (number?.match(validNumberRegex) !== null) {
    return true;
  } else {
    return false;
  }
};

//ONBLUR USERNUMBER VALIDATION
export const verifyUserNumberOnBlur = (
  userNumber,
  setUserNumberError,
  matchNumber = "withoutPrefix"
) => {
  if (userNumber === "") {
    return;
  }
  if (!phoneNumberValidator(userNumber, matchNumber)) {
    setUserNumberError("Enter a Valid Number");
  }
};

export const getFormattedNumber = (
  number,
  format = "###-###-####",
  seperator = "-"
) => {

  let formattedNumber = "";
  let newFormat = format;
  if (format.replaceAll(seperator, "").length != 10) {
    newFormat = "###-###-####";
  }
  let format_idx = 0;
  let num_idx = 0;
  while (num_idx < number.length) {
    if (newFormat[format_idx] === "#") {
      formattedNumber += number[num_idx];
      num_idx++;
    } else {
      formattedNumber += seperator;
    }
    format_idx++;
  }
  return formattedNumber;
};

//CHECK WHETHER SUBMIT BUTTON CAN BE ENABLED
export const checkSubmitEnable = (
  userName,
  userNumber,
  userCity,
  // submitEnable,
  // setSubmitEnable,
  matchNumber = "withoutPrefix",
  userNameError = "",
  userNumberError = ""
) => {

  if (
    userNumber !== "" &&
    userNumberError === "" &&
    phoneNumberValidator(userNumber, matchNumber) &&
    userName !== "" &&
    userNameError === "" &&
    userCity !== ""
  ) {
    // !submitEnable && setSubmitEnable(true);
    return true;
  }
  // submitEnable && setSubmitEnable(false);
  return false;
};
