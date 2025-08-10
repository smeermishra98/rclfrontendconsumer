import React from "react";

const Question = ({ question }) => {
  return (
    <div>
      <p>{question}</p>
      <div>
        <div>
          <input type="radio" />
        </div>
        <div>
          <input type="radio" />
        </div>
      </div>
    </div>
  );
};

export default Question;
