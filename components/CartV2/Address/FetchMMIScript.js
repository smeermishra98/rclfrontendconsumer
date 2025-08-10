import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectUserDetails } from "../../../src/slice/LoginPageSlice";
import { getMMIToken, selectMMIToken, selectScriptsLoaded, setScriptsLoaded, getMMITokenNoAuth } from "../../../src/slice/mapMyIndiaSlice";

const FetchMMIScript = () => {
  const dispatch = useDispatch()
  const MMIToken = useSelector(selectMMIToken)
  const userDetails = useSelector(selectUserDetails)
  const scriptsLoaded = useSelector(selectScriptsLoaded)

  useEffect(() => {
    if (MMIToken && (scriptsLoaded?.map === false || scriptsLoaded?.plugins === false)) {
      let mapPluginsScript = document.createElement('script')
      mapPluginsScript.src = `https://apis.mappls.com/advancedmaps/api/${MMIToken}/map_sdk_plugins?v=3.0&libraries=placePicker,search,getPinDetails`
      mapPluginsScript.async = true;
      mapPluginsScript.onload = () => { dispatch(setScriptsLoaded({ plugins: true })) }

      let mapScript = document.createElement('script')
      mapScript.src = `https://apis.mappls.com/advancedmaps/api/${MMIToken}/map_sdk?v=3.0` //&layer=vector
      mapScript.async = true;
      mapScript.onload = () => { dispatch(setScriptsLoaded({ map: true })) }

      document.head.appendChild(mapPluginsScript);
      document.head.appendChild(mapScript);
    }
  }, [MMIToken])

  useEffect(() => {
    if (userDetails?.user?.token) {
      !MMIToken && dispatch(getMMIToken())
    } else {
      dispatch(getMMITokenNoAuth())
    }
  }, [userDetails])

  return (
    null
  )
}

export default FetchMMIScript