import React from "react";
import dynamic from "next/dynamic";
import styles from "./AdditionalPackages.module.scss";

// reusable components
import { useDeviceType } from "../../../customHooks";
const CommonCarousel = dynamic(
  () => import("../../CommonCarousel/CommonCarousel"),
  { ssr: true }
);
import { PackageCard } from "../../homepageV5/PackagesCarousel/PackagesCarousel";

const AdditionalPackages = ({ additionalPackages, details }) => {
  const deviceType = useDeviceType();

  return (
    <div className={styles.additionalPackages}>
      <h4 className={styles.additionalPackages__heading}>
        Packages including {details?.name}
      </h4>

      <div className={styles.additionalPackages__container}>
        {deviceType === "desktop" ? (
          <CommonCarousel top={15} right={30}>
            {additionalPackages.length > 0 &&
              additionalPackages
                .filter((pack) => pack?.id !== details.id)
                .map((pack, index) => {
                  return (
                    <PackageCard
                      key={pack.id + "-" + index}
                      id={"additional-card" + index}
                      packageDetails={pack}
                    />
                  );
                })}
          </CommonCarousel>
        ) : (
          <div className={styles.additionalPackages__container__mob}>
            {additionalPackages.length > 0 &&
              additionalPackages
                .filter((pack) => pack?.id !== details.id)
                .map((pack, index) => {
                  return (
                    <PackageCard
                      key={pack.id + "-" + index}
                      id={"additional-card" + index}
                      packageDetails={pack}
                    />
                  );
                })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdditionalPackages;
