import React, { useEffect } from "react";
import style from "./pledge.module.css";
import Image from "next/image";
export default function PledgeCard({ data ,  packageCardObserver , id}) {
  useEffect(() => {
    if (packageCardObserver) {
      let ele = document.getElementById(id);
      ele && packageCardObserver?.observe(ele);
    }



    return () => {
      if (packageCardObserver) {
        let ele = document.getElementById(id);
        ele && packageCardObserver?.unobserve(ele);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packageCardObserver]);
  return (
    <div className={style.CarouselSlide} id = {id}>
      <div className={style.carouselPart1}>
        <Image width={800} height={80} src={data.iconImg} alt={data.altText} />
        <p>{data.text}</p>
      </div>
      <div className={style.carouselPart2}>
        <Image src={data.imgSrc} alt="imj" fill/>
      </div>
    </div>
  );
}
