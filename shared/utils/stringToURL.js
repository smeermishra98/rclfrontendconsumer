export const stringToURL = (str = "") => {
  if (typeof str === 'string')
    return str.replaceAll(/\s|_/g, '-').toLowerCase();
  return ''
}