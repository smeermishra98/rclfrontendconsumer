import Image from "next/legacy/image"
import { useDispatch } from "react-redux"
import { useRouter } from "next/router"
import styles from "./banner.module.css"

const HistoricalTrendBanner = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const bannerClickHandler = () => {
    router.push('/dashboard/patient-history')
    // const user = JSON.parse(localStorage.getItem("user"))
    // const token = user && user.token;
    // if (token) {
    //   router.push('/dashboard/patient-history')
    // } else {
    //   dispatch(setloginSliderstate(true));
    // }
  }

  return (
    <div className={styles.banner}>
      <Image
        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/5e2b4f1f-5f90-4a28-b213-16b24157af50.png"
        loading="lazy"
        width={480}
        height={225}
        onClick={bannerClickHandler}
      />
    </div>
  )
}

export default HistoricalTrendBanner;