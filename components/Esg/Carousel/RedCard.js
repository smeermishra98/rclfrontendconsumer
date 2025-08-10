import style from "./RedCard.module.css";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import ImageModal from "./ImageModal";

export default function RedCard({ imageCard, packageCardObserverEsg, id , deviceType }) {
  const [modalOpen, setModalOpen] = useState(false);

  const handleImageClick = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    if (packageCardObserverEsg) {
      let ele = document.getElementById(id);
      ele && packageCardObserverEsg?.observe(ele);
    }

    return () => {
      if (packageCardObserverEsg) {
        let ele = document.getElementById(id);
        ele && packageCardObserverEsg?.unobserve(ele);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packageCardObserverEsg]);
  return (
    <>
      <div className={style.card_sec} id={id} onClick={handleImageClick}>
        <div className={style.card}>
          <Image
            width={500}
            height={485}
            className={style.card_img}
            src={imageCard.imageUrl}
            alt=""
          />
          <h2 className={style.card_title}>{imageCard.title}</h2>
          <p className={style.card_desc}>{imageCard.desc}</p>
        </div>
      </div>
      <ImageModal
        isOpen={modalOpen}
        handleClose={handleCloseModal}
        albums={imageCard.albums || []}
        deviceType = {deviceType}
      />
    </>
  );
}
