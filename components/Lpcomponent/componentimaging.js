import React, { useState } from "react";
import { useEffect } from "react";


export function WhychooseUs2() {
    const [mobile, setMobile] = useState();
    useEffect(() => {
      window.screen.width > 780 ? setMobile(true) : setMobile(false)
    }, [])
    return (
      <div className="Why_chosse_us">
        <div className="why_choose_child">
          <h2 className=" container mx_auto headSize">
            Why choose us?
          </h2>
        </div>
        <div className="whyChosseRow">
          <div className="why_chooseCard">
            <div className="whyChooseUsImg ">
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/ae34b20a-80ce-4813-b2e8-e1afb4731f53.webp"
                height={mobile ? 80 : 55}
                width={mobile ? 80 : 55}
                alt="why-chosseus"
              />
            </div>
            <h3>Assured Safety</h3>
          </div>
  
          <div className="why_chooseCard">
            <div className="whyChooseUsImg  ">
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/6e9c830a-513d-4477-a405-61abc9e94187.webp"
                height={mobile ? 80 : 55}
                width={mobile ? 80 : 55}
                alt="why-chosseus"
              />
            </div>
            <h3>Certified Labs</h3>
          </div>
  
          <div className="why_chooseCard">
            <div className="whyChooseUsImg  ">
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/02f40e8a-d0ff-41de-bdea-4f69968c0ae0.webp"
                height={mobile ? 80 : 55}
                width={mobile ? 80 : 55}
                alt="why-chosseus"
              />
            </div>
            <h3>Accurate Report</h3>
          </div>

          <div className="why_chooseCard">
            <div className="whyChooseUsImg">
              <img
                src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/943832e7-0456-43f1-a044-9112c1fc7721.png"
                height={mobile ? 80 : 50}
                width={mobile ? 80 : 55}
                alt="why-chosseus"
              />
            </div>
            <h3>End To End Assistance</h3>
          </div>

        </div>
      </div>
    );
  }