import React, { useEffect } from "react";
import { useRouter } from "next/router";
import RoundedBlueButton from "../RoundedBlueButton";
import Wrapper from "./Wrapper";

import styles from "./digital.module.scss";

interface IProps {
  selectedParameter: string;
  setSelectedParameter: React.Dispatch<React.SetStateAction<"all" | "vital">>;
}

const DigitalParameters: React.FC<IProps> = ({
  selectedParameter,
  setSelectedParameter,
}) => {
  const router = useRouter();

  const { parameter } = router.query;

  useEffect(() => {
    setSelectedParameter(parameter === "all" ? "all" : "vital");
  }, [parameter]);

  return (
    <Wrapper className={styles.digital__parameters}>
      <RoundedBlueButton
        type="button"
        css={{
          background: selectedParameter !== "vital" ? "#fff" : "",
          color: selectedParameter !== "vital" ? "#2F3032" : "",
        }}
        onClick={() => {
          setSelectedParameter("vital");
          router.replace({
            query: { ...router.query, parameter: "vital" },
          });
        }}
      >
        Vital Parameters
      </RoundedBlueButton>
      <RoundedBlueButton
        css={{
          background: selectedParameter !== "all" ? "#fff" : "",
          color: selectedParameter !== "all" ? "#2F3032" : "",
        }}
        onClick={() => {
          setSelectedParameter("all");
          router.replace({
            query: { ...router.query, parameter: "all" },
          });
        }}
        type="button"
      >
        All Parameters
      </RoundedBlueButton>
    </Wrapper>
  );
};

export default DigitalParameters;
