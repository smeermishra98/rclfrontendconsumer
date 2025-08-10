import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import CancelledOrder from '../../components/bookingVerifyCancelledOrder/cancelledOrder';
import AppLayout from '../../layout/appLayout';
import { Smsconfirmbooking } from '../../src/slice/bookingConfirm';
import { store } from '../../src/store';
import styles from '../../styles/bookingInfo.module.css';
function BCO() {
  const router = useRouter()

  const [textView, setTextView] = useState(true)
  const [cancelled, setCancelled] = useState();
  const [smsViewData, setsmsViewData] = useState({})

  const [buttonDisable, setbuttonDisable] = useState(false)
  const { citySelect } = useSelector((state) => state.city);

  const city = citySelect ?? "delhi"

  const handlesubmit = () => {
    if (router?.query?.idSlug) {
      const packageDetails = store.dispatch(Smsconfirmbooking({ id: router?.query?.idSlug, type: 'confirmed' }))
    }
    setTextView(false)
    setbuttonDisable(true)
  }
  const handleRedirect = () => {
    router.push(`/${city.toLowerCase()}/package`)
  }

  useEffect(() => {

    if (smsViewData) {
      if (smsViewData?.booking_status === "cancelled" || smsViewData?.pickup_status == "cancelled") {
        setCancelled(true)
      } else {
        setCancelled(false)
      }
    }


  }, [smsViewData])

  useEffect(() => {
    let packageDetails
    if (router?.query?.idSlug && router?.query?.idSlug !== "undefined") {
      packageDetails = store.dispatch(
        Smsconfirmbooking({ id: router?.query?.idSlug, type: 'view' }),
      )
      packageDetails.then((res) => {
        setsmsViewData(res.payload)
      })

      setCancelled(false)
    }
  }, [router?.query?.idSlug])


  return (
    <AppLayout>
      <div className={`${styles.successView} bg_light`}>
        <div hidden={textView} className={styles.successViewText}>
          <h1>Your booking has been confirmed !</h1>
        </div>

        {
          cancelled ?
            <CancelledOrder
              details={smsViewData}
            />
            : <div className={styles.successViewButton}>
              {!buttonDisable ? <button
                disabled={buttonDisable}
                onClick={handlesubmit}
                className="btn-secondary"
              >
                Press to Confirm Booking
              </button> : <button
                onClick={handleRedirect}
                className="btn-secondary"
              >
                Explore Health Package
              </button>}
            </div>
        }

      </div>
    </AppLayout>
  )
}
export default BCO
