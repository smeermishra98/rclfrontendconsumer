import { useState, useEffect } from "react";


const useInstructions = (packages: any) => {
  const [testInstructions, setTestInstructions] = useState<string[]>([]);
  const [showMore, setShowMore] = useState(false);

  let instructionsObj = {};
  let maxFasting: string | number = "";

  useEffect(() => {
    // looping over main member packages
    for (let i = 0; i < packages?.length; i++) {
      // selecting current package, it's test instruction, and it's fasting time
      const currentPackage = packages[i];
      const instruction = currentPackage.specimen_instructions;
      const fastingTime = currentPackage.fasting_time
        ?.replace(/-/g, " ")
        .split(" ");

      // if fastingTime exists then adding it too as an instruction
      if (fastingTime?.includes("day") || fastingTime?.includes("days")) {
        const fastingNumber = fastingTime?.filter((cur) => +cur > 0);
        const fastingConverted = fastingNumber.map((cur) => +cur);
        const maxNumber = Math.max(...fastingConverted);

        maxFasting = maxNumber.toString();
        instructionsObj[`<li>${maxFasting} day/days of fasting required.</li>`] = "";
      } else {
        // console.log("I am here");
        const fastingNumber = fastingTime?.filter((cur) => +cur > 0);
        const fastingConverted = fastingNumber?.map((cur) => +cur);

        let maxNumber: any;
        if (fastingConverted?.length > 0) {
          maxNumber = Math.max(...fastingConverted);
        }

        if (maxNumber > maxFasting) {
          // delete instructionsObj[`${maxFasting} hrs of fasting required`];
          instructionsObj = {};
          maxFasting = maxNumber;
          instructionsObj[`<li>Fasting: ${currentPackage?.fasting_time}</li>`] = ``;
        }
      }

      // if instruction exists, adding it as a "key" to the "instructionsObj"
      if (instruction) {
        instructionsObj[instruction] = "";
      }
    }
    // getting all the keys from the "instructionsObj" since all the instructions are keys
    const keys = Object.keys(instructionsObj);

    // removing the html tags from and converting into array of strings
    const updatedInstructions = keys.join('').replace(/<\/?(?:[ou]l|br)>/g, '').split("</li>").map(item => item.replace(/<li>/g, ''))

    // removing the last empty string
    if (updatedInstructions?.length > 0 && updatedInstructions[updatedInstructions.length - 1]?.trim() === "") {
      updatedInstructions.pop();
    }
    

    // setting the instructions to the state
    setTestInstructions(updatedInstructions);
  }, []);

  return { testInstructions, showMore, setShowMore }
};

export default useInstructions;
