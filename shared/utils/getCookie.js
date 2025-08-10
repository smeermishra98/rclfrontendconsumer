export function getCookie(name) {
  const cookieArr = document.cookie.split(";");
  for (let i = 0; i < cookieArr.length; i++) {
    const cookie = cookieArr[i].trim();
    if (cookie.startsWith(`${name}=`)) {
      const value = cookie.substring(name.length + 1);
      return value
    }
  }
  return ""
}
