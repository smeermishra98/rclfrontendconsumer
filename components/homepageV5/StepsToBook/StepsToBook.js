import styles from "./StepsToBook.module.css";

const howItsWorks = [
  {
    id: 1,
    content_heading: "Book a test",
    desc: `Use search or <a href="/recommendation" style="cursor:pointer; color:black; text-decoration:underline;" title="package selector"><u>package selector</u></a> to book a test`,
    alt: "Book a test",
  }
  ,
  {
    id: 2,
    content_heading: "Sample Collection from Home",
    desc: "Choose a convenient time slot and address for smooth sample collection",
    alt: "Sample Collection from Home",

  },
  {
    id: 3,
    content_heading: "Download Reports",
    desc: "Download test reports from WhatsApp, email, website or sms with one click",
    alt: "Download Reports",

  },
  {
    id: 4,
    content_heading: "Free Report Consultation",
    desc: "Avail report consultation once your reports are ready",
    alt: "Free Report Consultation",
  }
]


const StepsToBook = () => {
  return (
    <section className={styles.main__container}>
      <h2>Easy Home Testing in 4 Steps</h2>
      <div className={styles.main__subContainer}>
        {howItsWorks.map(({ id, content_heading, desc }, index) => {
          return (
            <div className={styles.bookTestPointOne} key={index}>
              <div className={styles.counts__icon}>
                {id}
              </div>
              <div className={styles.groupOfDetail}>
                <div className={styles.subHeading__bookTest}>{content_heading}</div>
                <div className={styles.bookTestHeading} dangerouslySetInnerHTML={{ __html: desc }} />
              </div>
            </div>
          );
        })}
      </div>

    </section>
  )
}

export default StepsToBook;