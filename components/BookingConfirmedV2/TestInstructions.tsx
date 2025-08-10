import React from "react";

import styles from "./test.module.css";

interface IProps {
  instructions: any[];
  showMore: boolean;
  setShowMore: React.Dispatch<React.SetStateAction<boolean>>;
}

const TestInstructions: React.FC<IProps> = ({
  instructions,
  showMore,
  setShowMore,
}) => {
  return (
    <div className={styles.testInstructions}>
      <h3>Test Instuctions</h3>
      <ul>
        {instructions.length === 1 && (
          <li>
            {instructions[0]?.split(" ").length === 1
              ? `${instructions[0]} hrs of fasting required`
              : instructions[0]}
          </li>
        )}
        {instructions.length > 1 && !showMore && (
          <li>
            {instructions[0]?.split(" ").length === 1
              ? `${instructions[0]} hrs of fasting required`
              : instructions[0]}
            <span
              className={styles.testInstructions__showMoreLess}
              onClick={() => setShowMore(true)}
            >
              more
            </span>
          </li>
        )}
        {instructions.length > 1 &&
          showMore &&
          instructions.map((item, index) => {
            return (
              <li key={index}>
                {index === 0 && item?.split(" ")?.length === 1 && <li>{item} hrs of fasting required.</li>}
                {index > 0 && item?.split(" ")?.length > 1 && item}
                {index === instructions.length - 1 && (
                  <span
                    className={styles.testInstructions__showMoreLess}
                    onClick={() => setShowMore(false)}
                  >
                    less
                  </span>
                )}
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default TestInstructions;
