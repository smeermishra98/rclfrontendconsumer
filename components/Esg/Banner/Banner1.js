 import style from './Banner1.module.css'
 import Image from "next/image.js";

 export default function Banner1(){

    return (

       <section className={style.banner1}>
        <div className={style.banner1h2}>
        <h2>
          <span>ESG Practices</span>
          <span>at Redcliffe</span>
        </h2>
        </div>
        <Image
          src="https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/b059c47f-c705-4674-8bdb-03a70f80aa8f.webp"
          alt="img1"
           width={1240}
           height={645} 
        
          />
      </section>
    )
}