import React, { useRef } from 'react'
import { useState, useEffect } from 'react'
import Modal from 'react-responsive-modal'
import styles from '../health-checkup-packages/Packages.module.css'
import { getAllImagingPackageList } from '../../../src/slice/imagingSlice'
import { store } from '../../../src/store'
import PackageList from '../../../components/PackageList'
import { useSelector, useDispatch } from 'react-redux'
import AppLayout from '../../../layout/appLayout'
import Loader from '../../lp/sms/Loader/Loader'
import { getCityList } from '../../../src/slice/citySlice'
import { addToCart } from '../../../components/Header/headerSlice'
import { useRouter } from 'next/router'
import { selectloginSlider, selectVerifySlider,setloginSliderstate,selectOnCloseDisableLoginSlider} from '../../../src/slice/LoginPageSlice'
const packageCategories = [
  {
    id: 1,
    name: 'All',
  },
  {
    id: 2,
    name: 'MRI',
  },
  {
    id: 3,
    name: 'PET',
  },
  {
    id: 4,
    name: 'USG',
  },
  {
    id: 5,
    name: 'CT',
  },
  {
    id: 6,
    name: 'MAM',
  },
  {
    id: 7,
    name: 'DEXA',
  },
  {
    id: 8,
    name: 'CAR',
  },
  {
    id: 9,
    name: 'NEU',
  },
  {
    id: 10,
    name: 'NUC',
  },
]
const HealthCheckupPackages = () => {
  const router = useRouter()
  const myRef = useRef()
  const dispatch = useDispatch()
  const cities = useSelector((state) => state?.city?.navCities)
  const loginSlider = useSelector(selectloginSlider);
  const verifySlider = useSelector(selectVerifySlider);
  const onCloseLoginSliderDeactive = useSelector(selectOnCloseDisableLoginSlider);
  const [open, setOpen] = useState(false)
  const onCloseModal = () => setOpen(false)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)
  const [userCity, setUserCity] = useState('')
  const [activePack, setActivePack] = useState('All')
  const [displayCityList, setDisplayList] = useState(true)
  const [activeSlide, setactiveSlide] = useState(1)
  const [loader, setLoader] = useState(true)
  const [cartData, setCartData] = useState({})
  const [addressList, setAddressList] = useState([])
  const [radioVal, setRadioVal] = useState({})
  const [btnSlideActive, setbtnSlideActive] = useState({
    next: false,
    prev: true,
  })
  const [imaginePackages, setimaginePackages] = useState({})
  useEffect(() => {
    dispatch(getCityList())
  }, [])
  useEffect(() => {
    store.dispatch(getAllImagingPackageList({ page: page })).then((res) => {
      setimaginePackages(res.payload)
      setPageCount(Math.ceil(res.payload?.count / res.payload?.page_size))
      setLoader(false)
    })
  }, [])

  const handlePackage = (pack) => {
    setActivePack(pack)
    setLoader(true)
    store
      .dispatch(
        getAllImagingPackageList({
          type: pack === 'All' ? '' : pack,
          page: page,
        }),
      )
      .then((res) => {
        setPageCount(Math.ceil(res.payload?.count / res.payload?.page_size))
        setimaginePackages(res.payload)
        setLoader(false)
      })
  }
  const handleBookNow = (list, type) => {
    setOpen(true)
    setCartData(list)
    store
      .dispatch(getAllImagingPackageList({ packageName: list.slug }))
      .then((res) => {
        console.log(res)
        setAddressList(res.payload)
      })
  }
  const handleSlide = (e, slide, scroll) => {
    e.preventDefault()
    if (slide < 1 || slide === packageCategories?.length) {
      if (slide === packageCategories?.length) {
        setbtnSlideActive({
          ...btnSlideActive,
          next: true,
        })
      } else {
        setbtnSlideActive({
          ...btnSlideActive,
          prev: true,
        })
      }
      return
    }
    setbtnSlideActive({
      next: false,
      prev: false,
    })
    if (scroll) {
      document.getElementById('allPackage').scrollLeft += 40
    } else {
      document.getElementById('allPackage').scrollLeft -= 40
    }
    setactiveSlide(slide)
  }
  const handleCityChange = (e) => {
    setUserCity(e.target.value)
    setDisplayList(true)
  }
  const setInputcity = (val) => {
    setUserCity(val)
    setDisplayList(false)
  }
  const onSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('hospAddr', JSON.stringify(radioVal?.center_address))
    if (Object.keys(radioVal)?.length) {
      const userDetails = JSON.parse(localStorage.getItem('user'))
      const token = userDetails && userDetails?.token
      if (token) {
        store.dispatch(
          addToCart({
            package: cartData?.id,
          }),
        )
      } else {
      dispatch(setloginSliderstate(true));
      }
    }
    onCloseModal()
  }

  return (
    <AppLayout>
      <div className={styles.backgroundColor}>
        <div className={styles.AllNewPackages}>
          <div className={styles.allpackagesheading}>
            <h1>Our Top Tests</h1>
          </div>
          <div className={styles.scrollBtn}>
            <button
              type="button"
              onClick={(e) => handleSlide(e, activeSlide - 1, false)}
              className={styles.scrollLeftDiv}
              disabled={btnSlideActive?.prev}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 1024 1024"
                className={styles.rightIcon}
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm104 316.9c0 10.2-4.9 19.9-13.2 25.9L457.4 512l145.4 105.2c8.3 6 13.2 15.6 13.2 25.9V690c0 6.5-7.4 10.3-12.7 6.5l-246-178a7.95 7.95 0 0 1 0-12.9l246-178a8 8 0 0 1 12.7 6.5v46.8z"></path>
              </svg>
            </button>
            <button
              type="button"
              onClick={(e) => handleSlide(e, activeSlide + 1, true)}
              className={styles.scrollRightDiv}
              disabled={btnSlideActive?.next}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 1024 1024"
                className={styles.rightIcon}
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm154.7 454.5l-246 178c-5.3 3.8-12.7 0-12.7-6.5v-46.9c0-10.2 4.9-19.9 13.2-25.9L566.6 512 421.2 406.8c-8.3-6-13.2-15.6-13.2-25.9V334c0-6.5 7.4-10.3 12.7-6.5l246 178c4.4 3.2 4.4 9.8 0 13z"></path>
              </svg>
            </button>
          </div>

          <div
            className={`${styles.AllpackagesDiv} ${styles.AllpackagesDiv2}`}
            id="allPackage"
            ref={myRef}
          >
            {packageCategories?.map((d, i) => {
              return (
                <div
                  className={styles.packagesName}
                  key={d.id + i}
                  id={'slide' + d.id}
                >
                  <span
                    className={`${styles.packageSpan} ${
                      activePack === d.name ? styles.fontColoR : null
                    }`}
                    onClick={() => handlePackage(d?.name)}
                  >
                    {d.name} {d.name === 'All' ? 'Tests' : 'Packages'}
                  </span>
                </div>
              )
            })}
          </div>

          {loader ? (
            <Loader />
          ) : (
            <div className={styles.PackageList}>
              <div className={styles.packageListofOurPacakages}>
                {imaginePackages?.results?.map((d, i) => {
                  return (
                    <PackageList
                    key={i}
                      styles={styles}
                      handleBookNow={handleBookNow}
                      list={d}
                    />
                  )
                })}
              </div>
            </div>
          )}
        </div>
        <Modal
          open={open}
          onClose={onCloseModal}
          center
          styles={{ maxwidth: '500px!important' }}
        >
          <form onSubmit={onSubmit}>
            <div className={styles.AddressDiv}>
              <div className={styles.header}>
                <div className={styles.pinDiv}>Enter City</div>
                <div className={`${styles.citySelect} ${styles.cityDiv}`}>
                  <span className={styles.locIcon}>
                    {' '}
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path fill="none" d="M0 0h24v24H0z"></path>
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"></path>
                    </svg>{' '}
                  </span>
                  <input
                    type="text"
                    style={{ border: 'none' }}
                    onChange={handleCityChange}
                    value={userCity}
                  />
                </div>
                <div
                  className={
                    userCity !== ''
                      ? `${styles.cityList} `
                      : `${styles.displayNone}`
                  }
                  id="cityList"
                >
                  {userCity !== '' && cities?.cities
                    ? cities?.cities
                        .filter((name) => {
                          if (userCity == '') {
                            return name
                          } else if (
                            name.toLowerCase().includes(userCity.toLowerCase())
                          ) {
                            return name
                          }
                        })
                        .map((values, index) => {
                          if (index < 2) {
                            return (
                              <>
                                <div
                                  onClick={() => setInputcity(values)}
                                  key={index}
                                  className={
                                    displayCityList
                                      ? `${styles.cityListVal}`
                                      : `${styles.displayNone}`
                                  }
                                >
                                  <span>{values}</span>
                                </div>
                              </>
                            )
                          }
                        })
                    : null}
                </div>
              </div>
            </div>
            <div className={styles.imagingAddressDiv}>
              {addressList?.length ? (
                <div className={styles.packageListofOurPacakages}>
                  <div className={styles.availableCentre}>
                    Redcliffe partner centres
                    <div className={styles.selectCentre}>
                      Select from our world class centres
                    </div>
                    {addressList?.map((d, i) => (
                      <label
                        className={`${styles.Package_card} ${styles.bgOrdinary}`}
                        key={d.id}
                      >
                        <div className={styles.packageBottom}>
                          <div className={styles.Package_cardTitle}>
                            <span className={styles.packageblue}></span>
                          </div>
                          <div className={styles.Package_cardList}>
                            Addesss
                            <span>
                              {d?.center_address?.center_address?.address}
                            </span>
                          </div>
                          <div
                            className={`${styles.Package_cardPrice} ${styles.priceDiv}`}
                          >
                            Price
                            <span className={styles.price}>
                              &#8377; {d?.offer_price}
                            </span>
                          </div>
                        </div>
                        <div className={styles.radio}>
                          <div className={styles.oTop}>
                            <div style={{ textAlign: 'end', padding: '2rem' }}>
                              <input
                                type="radio"
                                name="adress"
                                value={radioVal}
                                onClick={() => {
                                  setRadioVal(d)
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            <div className={styles.btn}>
              <button disabled="" className={styles.disBtn}>
                Submit
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </AppLayout>
  )
}

export default HealthCheckupPackages
