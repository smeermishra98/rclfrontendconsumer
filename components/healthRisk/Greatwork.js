import React from 'react'
import Image from 'next/legacy/image'
import styles from "./form.module.css"
function Greatwork({ nextModalShownAfterQues, setShowModal, ModelInfo, redirect }) {

    const { title, para, process, para_1, para_2, img, loading } = ModelInfo;




    if (loading) {
        return <p>loading</p>
    }
    return (
        <div className={`${styles.greatwork} bg_white d_flex flex_colmn d_AIC center mx-3  my-1 normal_text p-2 `} >
            <div className=' my-2 p-1'>
                <Image
                    src={img}

                    width={process === 3 ? 100 : 140}
                    height={95}
                />
            </div>

            <div className={`font_bold ${styles.fontSixe} text_dark `}>{title ?? "tersd asdasdd"}</div>
            <div style={process === 3 ? { width: "90%", fontSize: "2rem", textAlign: "center" } : { width: "75%" }}>
                <p className={`my-2  ${styles.para}`}>{para_1}</p>
                <p className={`my-2 ${styles.para}`}>{para_2}</p>
            </div>


            <div className={`d_flex ${process === 3 ? "d_JCC" : "d_JSB"} d_AIC my-1 w_90`}>

                {
                    process === 3 ? (<button

                        onClick={() => redirect()}

                        className={`${styles.gotItButton} cur_pointer`}
                    >GOT IT</button>) : (<>
                        <button
                            onClick={() => setShowModal(false)}
                            // className={`btn border  normal_text text_primary w_33 border-red text_pink`}
                            className={`${styles.primaryButton} cur_pointer`}
                        >Back</button>
                        <button

                            onClick={() => setShowModal(false)}

                            className={`${styles.nextButton} cur_pointer`}
                        >Next</button>
                    </>)
                }

            </div>

        </div>

    )
}

export default Greatwork