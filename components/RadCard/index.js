import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'
import { IoMdTime } from 'react-icons/io'
import { MdLocationPin } from 'react-icons/md'
import * as styles from './RadCard.module.css'

const RadCard = (props) => {
    const router = useRouter();

  return (
    <div className={styles.card}>
        <div className={styles.cardTop}>
            <div className={styles.head}>Redcliffe Labs Authorized Collection Center</div>
            <div className={styles.subHead}>{props?.data['Outlet']?.alternative_name}</div>
        </div>
        <div className={styles.cardBottom}>
            <div className={styles.cardData}>
                <div className={styles.cardCont}>
                    <MdLocationPin />
                    <div>
                        Address
                        <div>
                            { (props?.data['Outlet']?.address + props?.data['Outlet']?.address_2 + props?.data['Outlet']?.location+props?.data['Outlet']?.city)?.length>50 ? ((props?.data['Outlet']?.address + " " + props?.data['Outlet']?.address_2 + " " + props?.data['Outlet']?.location + " " + props?.data['Outlet']?.city)?.trim(50) + "..."):(props?.data['Outlet']?.address + " " + props?.data['Outlet']?.address_2 + " " + props?.data['Outlet']?.location + " " + props?.data['Outlet']?.city) }
                        </div>
                    </div>

                </div>
                <div className={styles.cardCont}>
                    <IoMdTime />
                    <div>
                        Timings
                        <div>
                            08:00AM - 08:00PM
                        </div>
                    </div>

                </div>
            </div>
                <div className={styles.button}>
                    <Link href={props?.data['Outlet']?.website}><button className={styles.centre_button}>View details</button></Link>
                </div>
        </div>
    </div>
  )
}
export default RadCard;
