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
    setUserEmailError("Enter a valid email");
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
    return false;
  }
  if (!phoneNumberValidator(userNumber, matchNumber)) {
    setUserNumberError("Enter a Valid Number");
    return false;
  }
  return true
};

export const getFormattedNumber = (number, format = "###-###-####") => {

  let formattedNumber = "";
  let newFormat = format;
  if (format.replaceAll("-", "").length != 10) {
    newFormat = "###-###-####";
  }
  let format_idx = 0;
  let num_idx = 0;
  while (num_idx < number?.length) {
    if (newFormat[format_idx] === "#") {
      formattedNumber += number[num_idx];
      num_idx++;
    } else {
      formattedNumber += "-";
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
  typedCityName = "",
  userNumberError = ""
) => {

  if (
    userNumber !== "" &&
    userNumberError === "" &&
    phoneNumberValidator(userNumber, matchNumber) &&
    userName !== "" &&
    userNameError === "" &&
    userCity !== "" &&
    typedCityName !== ""
  ) {
    // !submitEnable && setSubmitEnable(true);
    return true;
  }
  // submitEnable && setSubmitEnable(false);
  return false;
};
