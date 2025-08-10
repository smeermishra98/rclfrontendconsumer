import AppLayout from '../../layout/appLayout'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { Smsconfirmbooking } from '../../src/slice/bookingConfirm'
import { store } from '../../src/store'
function BCN() {
  const router = useRouter()
  useEffect(() => {
    if (router?.query?.idSlug) {
      store.dispatch(
        Smsconfirmbooking({ id: router?.query?.idSlug, type: 'cancelled' }),
      )
    }
  }, [router?.query?.idSlug])
  return (
    <AppLayout>
      <div style={{margin:"2rem"}}>
        <div
        style={{    display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "red",}}>
        <h1>Alert : </h1>
        </div>
        <div style={{    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "red",}}>
        <h1>Booking has been Cancelled !</h1>
      </div>
      </div>
      <div style={{margin:"6rem"}}>

      </div>
    </AppLayout>
  )
}
export default BCN
