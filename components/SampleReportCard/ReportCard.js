import  styles from'./ReportCard.module.css';
import Image from 'next/image';

const ReportCard=({clickProp})=>{

    return (
      <>
        <div className={styles.container}>
          <div className={styles.card}>
            <div className={styles.card1}>
              <Image
               src="https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/54596fa7-a298-4ff7-b958-2d81d1605956.webp"
               alt="Picture of the sample report"
               width={500}
               height={300}
              />
            </div>
             <div className={styles.card2}>
              <div className={styles.section_text}>
                <h2>Sample Report</h2>
                <p>
                  Explore an example of what your medical report will look like.
                  Click below to view a sample report and understand how your
                  result will be presented
                </p>
              </div>
                <button className={styles.section_button} onClick={clickProp}>View Report</button>
            </div>
          </div>
        </div>
      </>
    );
}

export default ReportCard;