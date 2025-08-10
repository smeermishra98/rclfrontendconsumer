import React from 'react'
import Link from "next/link";
import styles from "./index.module.css";

const PageHeading = ({ text, link }) => {
    return (
        <div className={styles.HeroWrapper} image={'/assest/img/page-title-bg.png'}>
            
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2>{text}</h2>
                    <ul>
                        <li>
                            <Link href='/'>
                                Home
                            </Link>
                        </li>
                        <li>{link}</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}


export default PageHeading
