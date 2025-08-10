import React, { useEffect, useState } from "react";
import { Modal } from "react-responsive-modal";
//import { img } from "gatsby-plugin-image";
// import { setPopUpNotificationTimeout } from "../../state/actionCreators";

// ------------Images and SVGs Import---------------
import CloseIcon from "../../assets/svg/ionic-ios-close-circle-outline.svg"
import HomeIcon from "../../assets/svg/popup-home-icon.svg"
import ScooterIcon from "../../assets/svg/popup-scooter-icon.svg"
import OfferIcon from "../../assets/svg/popup-offer-icon.svg"
// import logo from "../../assets/images/redcliffe-logo.webp"
// ---------------------End---------------------------------

// import * as styles from "./PopUpNotificationModal.module.css"
import * as styles from "../.././components/PopUpNotificationModal/PopUpNotificationModal.module.css"
import Head from "next/head";

const PopUpNotification = ({ number, setOpen }) => {


    const cards = [
        {
            Icon: HomeIcon,
            head: "3600+",
            para: "Tests Available",
        },
        {
            Icon: ScooterIcon,
            head: "Free",
            para: "Home Sample Collection",
        },
        {
            Icon: OfferIcon,
            head: "Upto 50%",
            para: "Discount on all tests",
        }
    ]

    return (
        <>
            <Head>
                <style type="text/css">{`
html {
font-size:16px !important;
}
`}</style>
            </Head>


            <div className={styles.popUpContainer}>
                <div className={styles.upperDiv}>
                    <div className={styles.upperDivChild}>
                        <img

                            src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/a0b76825-778e-45b6-85bd-a08c39d6a9a8.png"
                            layout="fullWidth"
                            loading="eager"
                            className="w-100"
                        />
                        <div
                            className={styles.divImg}

                        >
                            <img
                                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/119541da-addd-4248-a768-913ca17b433d.png"
                                // src="../../assets/images/redcliffe-logo.webp"
                                className={styles.logoImg}
                            />
                            <div className={styles.para}>
                                Didn&apos;t find <br /> the test you are <br />looking for?
                            </div>
                            <CloseIcon className={styles.closeIcon} onClick={() => setOpen(false)} />
                        </div>
                    </div>
                </div>
                <div className={styles.lowerDiv}>
                    <div className={styles.lowerDivCards}>
                        {cards.map(({ Icon, head, para }, index) => (
                            <div className={styles.lowerDivCard} key={Icon}>
                                <Icon className={styles.lowerDivCardIcon} />
                                <h4 className={styles.lowerDivCardHeading}>{head}</h4>
                                <p className={styles.lowerDivCardPara}>{para}</p>
                            </div>
                        ))}
                    </div>
                    <p className={styles.lowerDivBookTests}>
                        To book tests today!
                    </p>
                    <a href="tel:+918988989393" className={`${styles.lowerDivCall} cur_pointer`}>
                        Call {number}
                    </a>

                </div>
            </div>
        </>
    )
}

PopUpNotification.defaultProps = {
    number: "898 898 9393",
}

let popUpTimeoutId="";
const PopUpNotificationModal = ({ number , time }) => {
    // const [open, setOpen] = useState(false);
    // const [popUpTimeoutId, setPopUpTimeoutId] = useState(NaN);


    // const popUpTimeout = 60000;

    // useEffect(() => {
    //     if (!isNaN(popUpTimeoutId)) {
    //         clearTimeout(popUpTimeoutId);
    //     }

    //     let id = setTimeout(() => {
    //         setOpen(true);
    //         setPopUpTimeoutId(NaN);
    //     }, popUpTimeout);

    //     setPopUpTimeoutId(id);
    // }, [popUpTimeout])
  const [open, setOpen] = useState(false);
  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  useEffect(() => {
    popUpTimeoutId && clearTimeout(popUpTimeoutId);
    popUpTimeoutId=setTimeout(() => {
      onOpenModal();
    }, time)
  }, [time])

    

    return (
        <Modal
            open={open}
            center={true}
            showCloseIcon={false}
            classNames={{
                modal: styles.popUpModal
            }}
            onClose={() => setOpen(false)}
        >
            <PopUpNotification number={number} setOpen={setOpen} />
        </Modal>

    )
}

PopUpNotificationModal.defaultProps={
    time:60000,
  }
export {
    PopUpNotificationModal as default,
    PopUpNotification,
};