import React, { useState } from 'react';
import { BiChevronLeft } from "react-icons/bi";
import styles from "./testRecommendation.module.css";
import QuestionCard from "../../components/QuestionCard/QuestionCardAdmin";
import { PrefixApi } from '../../src/slice/PrefixApi';
import Modal from '@mui/material/Modal';
import { AiFillCloseCircle } from "react-icons/ai";
import { useRouter } from 'next/router'
import { useSelector } from 'react-redux';
import SearchPackageCard from '../../components/search/searchMobile/searchPackageCard';
import ViewCart from '../../components/viewCartBottomBar/viewCart';
import { getCity } from '../../src/slice/citySlice';
import { useCart } from '../../src/providers/cart';

const index = () => {
    const router = useRouter()

    const getRecommendedQues = () => {
        return [
            {
                id: 0,
                q: "क्या आप 30 साल से ऊपर के हैं?",
                a: null,
                index:5,
            },
            {
                id: 1,
                q: "क्या आप काम में थका हुआ, सुस्त या खोई हुई रुचि महसूस करते हैं?",
                a: null,
                index:0,
            },
            {
                id: 2,
                q: "क्या आप हल्का काम/एक्सरसाइज करने या सीढ़ियां चढ़ने के बाद सांस की तकलीफ मेहसूस करते हैं?",
                a: null,
                index:1,
            },
            {
                id: 3,
                q: "क्या आप डायबिटीजसे पीड़ित हैं या डायबिटीज का पारिवारिक इतिहास है?",
                a: null,
                index:2,
            },
            {
                id: 4,
                q: "क्या आप शून्य एक्सरसाइज या बहुत कम एक्सरसाइज करते है?",
                a: null,
                index:3,
            },
            {
                id: 5,
                q: "क्या आप कमजोरी या शरीर में दर्द महसूस करते हैं और सूर्य के संपर्क में कम आते हैं या अधिकतर घर के अंदर रहते हैं?",
                a: null,
                index:4,
            },

        ];
    }

    let [recommendateQuestions, setRecommendateQuestions] = useState(getRecommendedQues());
    let [isPositive, setIsPositive] = useState(null);
    const [displayQue, setDisplayQue] = useState(0);
    const [open, setOpen] = useState(false);
    const [checkShowModal, setCheckShowModal] = useState(false);
    const [showSpecialPackCard, setShowSpecialPackCard] = useState(false)

    const {cart : cartArray } = useCart()
    const city = useSelector(getCity)
    
    const handleNext = () => {
        if (displayQue === 5) {
            return
        } else {
            setDisplayQue((val) => val + 1);
            setIsPositive(null)
           
        }
        let filArr = recommendateQuestions.filter(item => item.a !== null);
        if (filArr.length) setCheckShowModal(true);
    }

    const handleOpen = () => {
        if (checkShowModal) setOpen(true);
        else router.push('/')
    };
    const handleClose = () => setOpen(false);

    const handleBack = () => {
        if (displayQue === 0) {
            handleOpen()
        } else {
            setDisplayQue((val) => val - 1);
        }
    }

    const [splPackage, setSplPackage] = useState({});

    const handleSubmit = async () => {
        let arr = recommendateQuestions.filter(item => item.a === true);
        let key = "";
        arr.sort((a, b) => a.index - b.index)
        arr.forEach((item) => {
            key = key + `q${item.index + 1}-`;
        })
        let query = key.slice(0, -1);
        let response = await fetch(`${PrefixApi}blog/rec-package-question/?key=${query}`)
        let data = await response.json();
        const slugOne = await data?.results[0]?.value_one;
        const firstPackInfo = await fetch(`${PrefixApi}package/data_web/?slug=${slugOne}&city=${city}&is_custom=true`);
        let val1ResData = await firstPackInfo.json();
        setSplPackage(val1ResData);
        setShowSpecialPackCard(true);
    }

    const handleYesBtn = () => {
        router.push('/')
    }

    const keyword = router.query;

    let specialPackage = {}
    if (splPackage?.results?.length) {
        specialPackage = { ...splPackage?.results[0] }
    };
    if(keyword.query === "admin") {
        specialPackage
    } else {
        specialPackage.name = "Your Special Package"
    }
    // if (specialPackage && specialPackage.name) {
    //     specialPackage.name = "Your Special Package"
    // }

    return (
        <>
            <div className={styles.mobileContainer}>
                <div className={styles.topNav} >
                    <BiChevronLeft onClick={handleOpen} />
                    <span>Customised Recommendation</span>
                </div>

                {showSpecialPackCard ? (<>
                    <div className={styles.recomendHeading}>
                        <span>Recommended Custom Health Package based on your responses</span>
                    </div>
                    {specialPackage?.name &&
                        <SearchPackageCard packDetails={specialPackage} isInCart={cartArray.find((packIncart) => packIncart?.product?.package?.id === splPackage?.results[0].id)} />
                    }
                    <ViewCart isRecommended={true} />
                </>
                ) : (<>
                    <QuestionCard displayQue={recommendateQuestions[displayQue]} isPositive={isPositive} setIsPositive={setIsPositive} handleNext={handleNext}  />

                    <div className={styles.btnDiv}>
                        <button className={styles.backBtn} onClick={handleBack}>Back</button>
                        {
                            displayQue === 5 ? <button className={styles.nextBtn} disabled={recommendateQuestions[displayQue].a === null} onClick={handleSubmit} style={recommendateQuestions[displayQue].a === null ? { background: "#a7a7a7", border: "none" } : null} >Submit</button> :
                                <button className={styles.nextBtn} onClick={handleNext} disabled={recommendateQuestions[displayQue].a === null} style={recommendateQuestions[displayQue].a === null ? { background: "#a7a7a7", border: "none" } : null}>Next</button>
                        }
                    </div>
                </>)
                }
            </div>

            <Modal open={open}
                onClose={handleClose}
            >
                <div className={styles.boxModal}>
                    <div className={styles.modalOuterDiv}>
                        <div className={styles.modalHead}>
                            <h4>You will lose all progress!</h4>
                            <p>Are you sure you want to exit?</p>
                        </div>
                    </div>
                    <div className={styles.closeBtn}>
                        <AiFillCloseCircle onClick={handleClose} />
                    </div>
                    <div className={styles.btnModal}>
                        <button className={styles.noBtn} onClick={handleClose} >No</button>
                        <button className={styles.yesBtn} onClick={handleYesBtn}>Yes</button>
                    </div>
                </div>
            </Modal>
        </>
    )
}

export default index;