import React, { useState } from "react";
import Image from "next/legacy/image";
import { useEffect } from "react";

export function AvailableCard({ cardData }) {
  return (
    <div className="card_div container mx_auto">
      <div className="card">
        <div className="card_img mx-1">
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac337b36-2d09-4dff-81e9-4de9ad5e805e.webp"
            alt="card"
            height={50}
            width={50}
          />
        </div>

        {cardData?.tat_time 
        ?<div>
          <h4 className="headingColor2">Get Reports in</h4>
          <span className="normal_text2">{cardData?.tat_time}</span>
        </div>
        :null}
      </div>
      <div className="card">
        <div className="card_img mx-1">
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/9744cfba-3b7d-478e-b33d-cb4a82a2404b.webp"
            alt="card"
            height={50}
            width={50}
          />
        </div>
        <div>
          <h4 className="headingColor2">Patient Instruction</h4>
          <span className="normal_text2">{cardData?.fasting_time}</span>
        </div>
      </div>
      {cardData?.home_collection ? (
        <div className="card">
          <div className="card_img mx-1">
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/f254e37a-3113-4cc5-83a6-3b80f290af5d.svg"
              alt="card"
              height={50}
              width={50}
            />
          </div>
          <div>
            <h4 className="headingColor2">Home Collection</h4>
            <span className="normal_text2">Available</span>
          </div>
        </div>
      ) : null}

      <div className="card">
        <div className="card_img mx-1">
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/94275e49-7aaf-4718-ae5c-02564223b533.webp"
            alt="card"
            height={50}
            width={50}

          />
        </div>
        <div>
          <h4 className="headingColor2">Age Group</h4>
          <span className="normal_text2">{cardData?.recommended_age}</span>
        </div>
      </div>
    </div>
  );
}

export function WhychooseUs(cmsdata) {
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
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/ae34b20a-80ce-4813-b2e8-e1afb4731f53.webp"
              // height={mobile ? 80 : 55}
              // width={mobile ? 80 : 55}
              width={70}
              height={70}
              alt="why-chosseus"
            />
          </div>
          <h3>Assured Safety</h3>
        </div>

        <div className="why_chooseCard">
          <div className="whyChooseUsImg  ">
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/6e9c830a-513d-4477-a405-61abc9e94187.webp"
              width={70}
              height={70}
              alt="why-chosseus"
            />
          </div>
          <h3>Certified Labs</h3>
        </div>

        <div className="why_chooseCard">
          <div className="whyChooseUsImg">
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/b8bfde90-2fc7-4113-962f-f9152c911c84.webp"
              width={70}
              height={60}
              alt="why-chosseus"
            />
          </div>
          <h3> 
            {cmsdata?.cmsdata?.free_collection == true
           ? "FREE"
           : null} {" "} Sample Pick-Up</h3>
        </div>

        <div className="why_chooseCard">
          <div className="whyChooseUsImg  ">
            <Image
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/02f40e8a-d0ff-41de-bdea-4f69968c0ae0.webp"
              width={70}
              height={60}
              alt="why-chosseus"
            />
          </div>
          <h3>Accurate Report</h3>
        </div>
      </div>
    </div>
  );
}

export function SafetySteps({safetyColor}) {
  const [mobile, setMobile] = useState();
  useEffect(() => {
    window.screen.width > 780 ? setMobile(true) : setMobile(false)
  }, [])
  return (
    <div className="safetySteps container mx_auto">
      <div className="safetyStepsChild">
        <h2 className="container mx_auto headSize"
        // style={{color: safetyColor}}
        style={{ color: "#e71950" }}
        >  5 Steps to Safety</h2>
        <p>
          <span style={{ color: "#0e416b" }}>10+ Lacs</span> Total orders delivered
        </p>
      </div>
      <div className="safety_stepsRow">
        <div className="safetyCard">
          <div className="safetyCardImg">
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/245666fd-7e57-4dae-90bb-a8381ac0da59.webp"
              width={mobile ? 120 : 100}
              height={mobile ? 120 : 100}
              alt="safetycard"
            />
          </div>
          <div className="safetyContent">
            1<span>Temperature Checks</span>
          </div>
        </div>

        <div className="safetyCard">
          <div className="safetyCardImg">
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/5aa857e6-ec25-48f9-a86d-7de73342fa20.webp"
              width={mobile ? 120 : 100}
              height={mobile ? 120 : 100}
              alt="safetycard"
            />
          </div>
          <div className="safetyContent">
            2<span>Secure Packaging</span>
          </div>
        </div>

        <div className="safetyCard">
          <div className="safetyCardImg">
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/ac00e3ea-c6c1-4432-8a67-1260075a892f.webp"
              width={mobile ? 120 : 100}
              height={mobile ? 120 : 100}
              alt="safetycard"
            />
          </div>
          <div className="safetyContent">
            3<span>Stored Safely</span>
          </div>
        </div>

        <div className="safetyCard">
          <div className="safetyCardImg">
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/84cad4f1-ba4e-40ec-8380-10e1e2223ba8.webp"
              width={mobile ? 120 : 100}
              height={mobile ? 120 : 100}
              alt="safetycard"
            />
          </div>
          <div className="safetyContent">
            3<span>Regular Sanitization</span>
          </div>
        </div>

        <div className="safetyCard">
          <div className="safetyCardImg">
            <img
              src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/0b9d508f-c135-4ccb-a61c-d73cd7f25c0a.webp"
              width={mobile ? 120 : 100}
              height={mobile ? 120 : 100}
              alt="safetycard"
            />
          </div>
          <div className="safetyContent">
            5 <span>No Contact Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Featuredon() {
  const [mobile, setMobile] = useState();
  useEffect(() => {
    window.screen.width > 780 ? setMobile(true) : setMobile(false)
  }, [])
  return (
    <div className="container mx_auto featured">
      <h2 className=" container mx_auto headSize">Featured on</h2>

      <div className="featured_images my-2">

        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/47b31eea-050f-4961-bd7c-147632797417.png"
          alt="image"
          width={mobile ? 200 : 120}
          height={mobile ? 20 : 15}
        />


        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/0046b942-f9eb-4307-8c96-18103f15093a.png"
          alt="image"
          width={mobile ? 120 : 140}
          height={mobile ? 30 : 30}
        />

        <img
          src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/d6a27cd6-7529-44b7-b9de-1e77e7c7a1f8.png"
          alt="image"
          width={mobile ? 100 : 80}
          height={mobile ? 30 : 20}
        />
        <div style={{ overflow: "hidden", width: "149px" }}>
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/b766cf2c-73da-4f3e-9d45-60059af90cbc.png"
            alt="image"
            style={{width:"100%"}}
            width={mobile ? 250 : 150}
            height={mobile ? 90 : 40}
          />
        </div>

        <div className={mobile ? "":"mx_auto"}>
          <img
            src="https://staticcdn.redcliffelabs.com/media/gallary-images/None/339906de-679c-4cf1-be42-17136fbba1fd.png"
            alt="image"
            width={mobile ? 135 :150}
            height={mobile ? 20 : 20}
          />
        </div>

      </div>
    </div>
  );
}

SafetySteps.defaultProps={
  safetyColor:"#000000"
}

export const LpFooter = () => {
  return (
    <div className="Why_chosse us">
      <h1>Footer</h1>
    </div>
  );
};
