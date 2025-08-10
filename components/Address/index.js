import { useState, useRef,useEffect } from 'react'
import * as styles from './index.module.css'
import { GrFormClose } from "react-icons/gr";
import axios from "axios";
import { store } from '../../src/store';
import { getMapToken } from '../../src/slice/uploadPrescriptionSlice';

function Address({ closeModel, setPatientMapAddress }) {
  const byUser = useRef('')
  const [state, setState] = useState({
    city: '',
  })
  const [accessToken,setaccessToken] = useState('')
  const [cityList, setCityList] = useState([])
  const [displayCityList, setDisplay] = useState(false)
  useEffect(()=>{
    store.dispatch(getMapToken()).then((res) => {

        setaccessToken(res?.payload?.accesstoken)
      })
  },[])
  
  const locationAutoCompleteSearch = (e) => {
    if (e.target.value?.length > 2 && e.nativeEvent.data != null) {
      setCityList([])
      const urlForMap = `https://atlas.mapmyindia.com/api/places/search/json?query=${e.target.value}&access_token=${accessToken}&tokenizeAddress=true`
      axios
        .get(urlForMap)
        .then((res) => {
          res.data.suggestedLocations.map((item) => {
            setCityList((lst) => [...lst, item.placeAddress])
          })
        })
        .catch((err) => {
          console.log(err)
        })
      setDisplay(true)
    } else {
      setDisplay(false)
    }
    setState({
      ...state,
      city: e.target.value,
    })
  }
  useEffect(() => {
    if (cityList.length == 0 || cityList.lengthq == '') {
      setDisplay(false)
    } else {
      setDisplay(true)
    }
  }, [cityList])
  const selectLocation = (e) => {
    const locaUser = byUser.current?.value
    const userCompleteLocation = `${locaUser} ${state.city}`
    setPatientMapAddress(userCompleteLocation)
    closeModel()
  }
  return (
    <div className={styles.mapDress}>
      <div className={`${styles.float__icon} ${styles.addressModalCrossBtn}`}>
        <GrFormClose onClick={() => closeModel()} />
      </div>
      <div className={styles.map} style={{ height: '250px', width: '100%' }}>
        <div className={styles.uppperDiv}>
          <form onSubmit={selectLocation} className={styles.location__map}>
            <label>Your Location</label>
            <div>
              <input
                type="text"
                placeholder="Enter City"
                onChange={locationAutoCompleteSearch}
                value={state.city}
                required
              />
              <div
                className={
                  displayCityList
                    ? `${styles.cityList} ${styles.cityListAddress}`
                    : styles.displayNone
                }
                id="cityList"
              >
                {state.city?.length && displayCityList
                  ?cityList?.map((values, index) => {
                      return (
                        <>
                          <div
                            onClick={() => {setState({ ...state, city: values });setDisplay(false)}}
                            key={index}
                            className={
                              displayCityList
                                ? `${styles.cityLIstLP} ${styles.cityListLPAddress}`
                                : styles.displayNone
                            }
                          >
                            <span>{values}</span>
                          </div>
                        </>
                      )
                    })
                  : null}
              </div>
            </div>
            <div className={styles.location__map}>
              <label>House No / Floor No.</label>
              <div>
                <input
                  required
                  type="text"
                  ref={byUser}
                  placeholder="Ex: 32, Raj Nagar, Ghaziabad"
                ></input>
                <span className="error"></span>
              </div>
            </div>
            <button className={styles.submitBtnAddress} type="submit">
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
export default Address
