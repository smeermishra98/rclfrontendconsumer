// Common
import { useEffect, useState } from "react";

// CSS
import styles from "./testimonialsNew.module.css";

// imported Components
import TestimonialsCard from "./testimonialsCard/testimonialsCard";

// imported slices

const TestimonialsNew = ({ testimonialData }) => {
  const [windowWidth, setWindowWidth] = useState();
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  return (
    <>
      {testimonialData && testimonialData.length > 0 ? (
        <section className={`${styles.testimonials_sec}`} id="testimonialsNew">
          <div className={`hpContainer hpContainerMob`}>
            <div className={styles.testimonials_head}>
              <h2 className={`${styles.testimonials_heading} hpHeading`}>
                Testimonials
              </h2>
            </div>
            <div className={styles.testimonials_body}>
              <div className={styles.testimonials_Container}>
                {testimonialData?.map((userData, index) => {
                  if (windowWidth > 780) {
                    if (index < 3)
                      return (
                        <TestimonialsCard
                          testimonialData={userData}
                          key={userData.id + " " + index}
                        />
                      );
                  } else {
                    return (
                      <TestimonialsCard
                        testimonialData={userData}
                        key={index}
                      />
                    );
                  }
                })}
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
};

export default TestimonialsNew;
