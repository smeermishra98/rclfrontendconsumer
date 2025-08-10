import React, { useState } from "react";
import MobileTitleBar from "../../../components/MobileTitleBarV2/index";
import SelectMember from "../../../components/Prescription/SelectMember/SelectMember";
import Header from "../../../components/HeaderV5/Header";
import { useDeviceType } from "../../../customHooks";
import styles from "./SelectMember.module.css";
import BackModal from "../../../components/UploadPrescription/BackModal/BackModal";

function Index() {
  const deviceType = useDeviceType();
  const [backModal, setBackModal] = useState(false);

  const onBack = () => {
    setBackModal(true);
  };

  return (
    <div>
      {deviceType === "mobile" ? null : (
        <>
          <Header />
        </>
      )}

      <div className={styles.select__member__wrap}>
        <MobileTitleBar title={"Upload Prescription"} onBack={onBack} />
        <SelectMember />
      </div>

      {backModal && <BackModal open={backModal} setOpen={setBackModal} />}
    </div>
  );
}

export default Index;
