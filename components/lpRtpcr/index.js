import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { useGetAllPackagesQuery } from '../../src/services/allPackages'
import { useGetCityListQuery } from '../../src/services/getCityApi'
import FooterLp from '../FooterLp'
import { WhychooseUs } from '../Lpcomponent/component'
import LpForm from '../Lpcomponent/Lpform'
import TopSelling from '../TopSelling'

function LpRtpcr({ styles }) {
  const router = useRouter()
  const [offerPriceTag, setOfferPriceTag] = useState('')
  const { data: CityList, isLoading: cityLoading } = useGetCityListQuery()
  const [open, setOpen] = useState(false)
  const { isLoading, data, isError } = useGetAllPackagesQuery({
    lpslug: 'rtpcr',
  })
  useEffect(()=>{
    const price = router?.pathname.replace('/lp2/rtpcr-','')
    setOfferPriceTag(price)
  },[router?.pathname])
  const inputFocusDiv = useRef()

  const packDetail = data?.results[0]
  return (
    <div className={styles.lp2}>
      <div className={styles.Newlpbg}>
        <div className={styles.lp2Container}>
          <div className={styles.left_sideLpnew}>
            <div className={styles.newBrand}>
              <img
                width="100%"
                src={
                  'https://staticcdn.redcliffelabs.com/media/gallary-file/None/6666d24d-f9ef-44e3-8aa7-5230252a55c7.webp'
                }
                alt={
                  'https://staticcdn.redcliffelabs.com/media/gallary-file/None/6666d24d-f9ef-44e3-8aa7-5230252a55c7.webp'
                }
              ></img>
            </div>
            <div
              className={`${styles.left_625px_New_Adlp2}  ${styles.left_625px_restore}`}
            >
              <img
                src={'https://redcliffelabs.com/static/media/ring.4e634c9e.svg'}
                alt={'https://redcliffelabs.com/static/media/ring.4e634c9e.svg'}
                className={styles.ring}
              />
              <img
                src={
                  'https://redcliffelabs.com/static/media/Ellipse524.6423ff58.svg'
                }
                alt={
                  'https://redcliffelabs.com/static/media/Ellipse524.6423ff58.svg'
                }
                className={styles.bblurr}
              />
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/586240d7-a840-47db-8538-d06eaa5bc41c.webp"
                alt="profileimg"
                width="100%"
                height="100%"
              />
            </div>
          </div>
          <div className={styles.right_sideLp2}>
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/69780ca3-4abe-4f88-a130-7a1f182ec0bd.webp"
              className={styles.whitebanner}
            />
            <div className={styles.right_625px}>
              {/* {packDetail && packDetail.name ? (
              <p className=" lpmainTagHeading">{packDetail.name}</p>
            ) : null} */}

              {packDetail && packDetail.name ? (
                <p className={styles.lpmainTagHeading}>
                  {' '}
                  {packDetail?.name.includes('Checkup') ? (
                    <p style={{ color: '#e5184e' }}>
                      {packDetail?.name.replace('Checkup', ' ')}{' '}
                      <span style={{ fontWeight: '700', color: '#0e416b' }}>
                        Checkup
                      </span>
                    </p>
                  ) : (
                    packDetail?.name
                  )}
                </p>
              ) : null}

              <div className={styles.priceTag}>
                <span style={{ fontSize: '2.5rem' }}>
                  ₹&nbsp;
                  <span style={{ textDecoration: 'line-through' }}>
                    {packDetail?.package_city_prices
                      ? packDetail?.package_city_prices?.package_price
                      : packDetail?.package_price}
                  </span>
                </span>
                <span style={{ fontSize: '3rem', fontWeight: '700' }}>
                  @₹&nbsp;
                  {/* {packDetail && packDetail.offer_price
                  ? packDetail.offer_price
                  : null} */}
                  {offerPriceTag}
                </span>
              </div>
              <div className={styles.scooterDiv}>
                <span className={styles.test_included}>
                  {packDetail && packDetail.parameter
                    ? packDetail.parameter
                    : null}{' '}
                  {packDetail?.parameter == 1
                    ? 'test only'
                    : 'tests  included '}
                </span>

                <span className={styles.freHome}>
                  FREE Home Sample Collection{' '}
                  <img
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-file/None/3518fdb2-3cae-4d8e-a136-b7fbb3631ddf.svg'
                    }
                    width="90px"
                    alt="scooter"
                  />{' '}
                </span>
              </div>
              <div className={styles.NewlpParameters}>
                <h5>Test Parameters</h5>

                <p className={styles.parameterFont}>
                  Now with{' '}
                  {packDetail && packDetail.parameter
                    ? packDetail.parameter
                    : null}{' '}
                  {packDetail?.parameter == 1
                    ? 'test only'
                    : 'tests which includes '}
                </p>

                {/**description */}

                <p className={styles.paraDesc}>
                  {packDetail && packDetail.description
                    ? packDetail.description
                    : null}
                </p>
              </div>

              <div className={`${styles.lpNewForm_final} ${styles.fft}`}>
                <LpForm CityList={CityList} cityLoading={cityLoading} buttonId={"LpTop"}/>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.newCardslp} ${styles.lpCard1024}`}>
          <div className={styles.NewlpDivRow}>
            {packDetail?.tat_time ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp'
                    }
                    alt={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp'
                    }
                    width="100%"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Get Reports in</span>
                  <span className={styles.redHeading}>
                    {packDetail?.tat_time}
                  </span>
                </div>
              </div>
            ) : null}
            {packDetail && packDetail.fasting_time ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp'
                    }
                    width="100%"
                    alt={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp'
                    }
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>
                    {' '}
                    Fasting Requirement
                  </span>
                  <span className={styles.redHeading}>
                    {packDetail.fasting_time}
                  </span>
                </div>
              </div>
            ) : null}
            {/**sample information */}
            {packDetail && packDetail.sample ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-file/None/6666d24d-f9ef-44e3-8aa7-5230252a55c7.webp'
                    }
                    alt={
                      'https://staticcdn.redcliffelabs.com/media/gallary-file/None/6666d24d-f9ef-44e3-8aa7-5230252a55c7.webp'
                    }
                    width="100%"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Sample Collection</span>
                  <span className={styles.redHeading}>{packDetail.sample}</span>
                </div>
              </div>
            ) : null}

            {/**Home collection packDetail.home_collection */}
            {packDetail && packDetail.home_collection ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img
                    width="100%"
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp'
                    }
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Home Collection</span>
                  <span className={styles.redHeading}>Available</span>
                </div>
              </div>
            ) : null}

            {packDetail?.home_collection ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp'
                    }
                    alt={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/3f2cc36c-46ba-4f3b-a0be-9e2a4691f317.webp'
                    }
                    width="100%"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Home Collection</span>
                  <span className={styles.redHeading}>Available</span>
                </div>
              </div>
            ) : null}
            {packDetail?.recommended_age ? (
              <div className={styles.lpcards}>
                <div className={styles.card__imglp}>
                  <img
                    src={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp'
                    }
                    alt={
                      'https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp'
                    }
                    width="100%"
                  />
                </div>
                <div className={styles.card__contentlp}>
                  <span className={styles.mainHeading}>Age Group</span>
                  <span className={styles.redHeading}>
                    {packDetail.recommended_age}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <TopSelling
          footerTel="898 898 8585"
          title="Our Most Booked Packages"
          focus={inputFocusDiv}
        />
        {/*** wHY CHOOSE US */}
        <WhychooseUs />
        {/***FOOTER */}
        {/**BASIC FOOTER */}
        <FooterLp showFixedFooter={true}/>
      </div>
    </div>
  )
}
export default LpRtpcr
