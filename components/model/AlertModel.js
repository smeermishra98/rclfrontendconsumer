import React from 'react'
import { useRouter } from 'next/router'

import styles from "./Alert.module.css"

 function AlertModel({close ,BackForm }) {

    function closeform() {
        close()
        BackForm()
    }
    const router = useRouter();
    return (
        <div className={`${styles.alertBox} activeClass   bg_white  d_flex flex_colmn d_JCC d_AIC`}>
            <p className={styles.para1}>You will lose all progress!</p>
            <p className={styles.para2}>Are you sure you want to exit ?</p>

            <div className={styles.btnDiv}>
                <button onClick={()=> router.back()} className={styles.primaryButton}>Yes</button>
                <button onClick={closeform} className={styles.nextButton}>No</button>
            </div>
        </div>
    )
}

export default AlertModel