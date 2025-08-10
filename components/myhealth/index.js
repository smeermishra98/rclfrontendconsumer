import React from "react";
import Image from 'next/legacy/image'
import healthpic from "./healthpic.png"
import healthlogo from "./healthlogo.png"
import * as styles from "./index.module.css";
// import Header from '../../components/Header'
// import 

const Myhealth = () => {
    const handleReadAllBlog = () => {
        window.location.href = "https://redcliffelabs.com/myhealth/";
      };
    return (
        <>

            <div className={styles.container}>
                <div className={styles.display}>
                    <div className={styles.mobile}><Image src={healthpic}/></div> 
                    <div className={styles.side}>

                        <div className={styles.leftside}>
                            <div className={styles.container2}>

                                <div className={styles.heading}>
                                    {/* <h1><span>My</span>health</h1> */}
                                    <Image src={healthlogo} />
                                </div>
                                <div className={styles.content}>
                                    <span>Myhealth is your one-stop destination to find answers to all your <br />health-related queries. My Health allows you to enlighten and <br /> broaden your understanding about different health topics, including <br /> your vital organs, your lifestyle, your nutrition and much more </span>
                                </div>
                                <div className={styles.btn}>
                                    <button onClick={handleReadAllBlog} className={styles.readbtn}>Read All Blogs</button>
                                </div>
                            </div>
                        </div>
                        <div className={styles.rightside}>

                            <Image src={healthpic}
                                width={504}
                                height={468}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Myhealth;