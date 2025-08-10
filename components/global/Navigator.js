import React from "react";
import { IoChevronBack } from "react-icons/io5";
import style from "./Navigator.module.css";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useState } from "react";

function Navigator({ title, from }) {
  const [hisLength, setHisLength] = useState();
  useEffect(() => {
    setHisLength(window.history.length);
  }, []);

  const handleBack = () => {
    if (hisLength > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const router = useRouter();
  return (
    <div className={`${style.navigator}`}>
      <IoChevronBack className="mx-2" onClick={() => handleBack()} />
      <p style={{ margin: 0, fontFamily: "jost" }} className="">
        {title}
      </p>
    </div>
  );
}

export default Navigator;
