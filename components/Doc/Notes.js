import React from 'react'
import styles from "./Docs.module.css"
import Image from 'next/image';

const checkMark = "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8d4995de-8bfe-450b-bd3d-d2e96c6d0254.png";


function Notes() {
    return (<>
        <div className={styles.note}>
            <Image src={checkMark} width={20} height={20} className={styles.notes_margin} />
            <p>Redcliffe Partnered Doctors / Professional Users are eligible to receive a  <span className={`${styles.text_secondary} ${styles.font_bold}`}>15% discount</span></p>

        </div>
        <div className={styles.note}>
        <div className={styles.imgDif}>
                <Image src={checkMark} width={20} height={20} className={styles.notes_margin} />
            </div>
           
           <p>Medical Interns/Trainees are eligible to receive a <span className={`${styles.text_secondary} ${styles.font_bold}`}>20% discount</span></p>
        </div>

    </>
    )
}

export const BIgNotes = () => {
    return (
        <div className={`${styles.container} ${styles.notes_margin}`}>
            <ul>

                <div className={styles.notes_content}>
                    <Image src={checkMark} width={20} height={20}/>
                    <p className={styles.notes_test}>Benefit from the expertise and clinical experience of more than <b> 7,400 physician</b> authors and editors who critically evaluate the medical literature to create the content.</p>
                </div>

                <div className={styles.notes_content}>
                    <Image src={checkMark} width={20} height={20} />
                    <p className={styles.notes_test} >Increase your knowledge with access to more than <b> 12,300 clinical topics </b> in <b>25 specialties.</b></p>
                </div>

                <div className={styles.notes_content}>
                    <Image src={checkMark} width={20} height={20} />
                    <p className={styles.notes_test}>Conveniently earn <b> CE/CME/CPD </b> credits while reading topics in UpToDate and redeem the credits using the <b>UpToDate  website.</b></p>
                </div>

            </ul>
        </div>)
}


export default Notes


export const Specialities = [
    "Allergist",
    "Anesthesiologist",
    "Audiologist",
    "Cardiologist",
    "Dentist",
    "Dermatologist",
    "Endocrinologist",
    "ENT Specialist",
    "Gastroenterologist",
    "General Physician",
    "Internal Medicine",
    "Nephrologist",
    "Neurologist",
    "Nutritionist",
    "Obstetricians/ Gynaecologist",
    "Oncologist",
    "Ophthalmologist",
    "Orthopaedist",
    "Paediatrician",
    "Pathologist",
    "Psychiatrist",
    "Psychologist",
    "Pulmonologist",
    "Radiologist",
    "Rheumatologist",
    "Surgeons",
    "Therapist",
    "Urologist",
    "Veterinarian"
]