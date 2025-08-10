import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { selectUserDetails } from "../src/slice/LoginPageSlice"

export const useLoggedIn = (): boolean | undefined => {

  const [loggedIn, setLoggedIn] = useState<boolean | undefined>(undefined);
  const userDetails = useSelector(selectUserDetails);

  // console.log("loggedIn", loggedIn)

  useEffect(() => {
    try {
      if (userDetails?.user?.token || (JSON.parse(localStorage.getItem('user') || "{}"))?.token) {
        setLoggedIn(true);
      } else {
        setLoggedIn(false);
      }
    } catch { setLoggedIn(false) }
  }, [userDetails])

  return loggedIn;
}