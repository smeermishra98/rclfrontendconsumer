import React from 'react'
import DownloadImg from "../../pages/assets/downloadreport.png"
import Image from 'next/legacy/image'
import * as styles from "./Component.module.css"

function Download() {
    return (
        <div className={`${styles.Download_div} my-1`}>
            <Image
                src={DownloadImg}
                width={25}
                height={24}

                alt="report-status"
            />

            <h2 className='font_weight_600 font_1-2ren mx-2'> FREE E-Report will be sent to your registered email ID</h2>
        </div>
    )
}

export default Download