import Image from "next/legacy/image"
import { useSelector } from "react-redux"
import { useRouter } from "next/router"
import { getCity } from "../../../src/slice/citySlice"
import styles from "./noData.module.css"

const DataNotAvailable = () => {
  const router = useRouter();
  const city = useSelector(getCity);

  return (
    <div className={styles.cont}>
      <span className={styles.noDataTxt}>There is no data here!</span>
      <Image
        src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/bec88682-c841-4986-8587-0ac505ed3b69.png"
        height={320}
        width={545}
        alt="No Data"
        className={styles.graph}
      />
      <button
        className={styles.packageButton}
        onClick={() => {
          router.push(`/${city?.toLowerCase()?.replaceAll('_','-')?.replaceAll(' ','-')}/package`)
        }}
      >
        Explore Packages
      </button>
    </div>
  )
}

export default DataNotAvailable;