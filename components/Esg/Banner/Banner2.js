import style from "./Banner2.module.css";
import Image from "next/image.js";

export default function Banner2() {
  return (
    <section className={style.banner2}>
      <div className={style.banner2sec1}>
        <Image
          src="https://static-redcliffelabs.s3.amazonaws.com/media/gallary-file/None/83cf0360-1363-41c0-a9cf-8f93d3d4bb4e.webp"
          alt="img2"
          width={500}
          height={311}
        />

        <div className={style.banner2sec1b}>
          <h1>Our Commitment to ESG</h1>
          <p>
            Redcliffe labs is committed to operating in a sustainable manner,
            with a strong focus on Environmental, Social & Governance (ESG)
            initiatives into our corporate practices. We understand the
            importance of reducing our environmental burden & actively seek to
            incorporate sustainable practices into our operations, while also
            promoting social responsibility & corporate governance for the
            greater good. In doing so, we aim to contribute to a world that is
            more sustainable, equitable, healthy & diverse together, we can
            make the world a better place for our future generations!
          </p>
        </div>
      </div>

      <div className={style.banner2sec2}>
        <h1>Sustainability</h1>
        <p>
          Our dedication to sustainable practices underscores our commitment to
          a healthier future for both individuals and the planet.
        </p>
      </div>
    </section>
  );
}
