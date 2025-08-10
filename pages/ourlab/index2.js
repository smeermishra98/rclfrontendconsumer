import React from "react";

import { AiOutlineCloseCircle } from "react-icons/ai"

import * as styles from "./index2.module.css";

const OurlabSuccess = ({ close }) => {
    return (
        <>

            <div className={styles.popbox1}>
                <div className={styles.popbox2}>
                    <div className={styles.cuticon} onClick={close}><AiOutlineCloseCircle /></div>
                    <div className={styles.thankimg}>
                        {/* <AiOutlineCloseCircle /> */}
                        <img src="https://redcliffelabsbackenddev.s3.amazonaws.com/media/gallary-images/None/d43d4a96-c0f8-473b-a89f-970c2a860520.png" />
                    </div>
                    <div className={styles.sortlist}>
                        <div className={styles.sortlistcontent}>
                            <p>Thanks for your participation in our brand tune contest.<br /> <b>Our team will contact you in case your entry is <br /> shortlisted!</b></p>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default OurlabSuccess;