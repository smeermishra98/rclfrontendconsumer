// Capitalize the first letter of a string
export const capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}


// convert to lower case and replace space underscore & hyphen with space
export const getSlug = (str) => {
    // convert to lower case and replace space underscore with hyphen
    return str.toLowerCase().replace(/ /g, '-').replace(/_/g, '-').trim();
}
export const containsUppercase = (str) => {
    return /[A-Z]/.test(str);
  };


