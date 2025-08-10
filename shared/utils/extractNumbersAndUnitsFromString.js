export const extractNumbersAndUnitsFromString = (str) => {
    const regex = /(\d+)\s*(hrs|hours|days?)\b/gi;
    const matches = str?.matchAll(regex);
    const result = [];
  
    for (const match of matches) {
      const number = parseInt(match[1], 10);
      const unit = match[2] ? match[2].toLowerCase() : "hrs";
      if (number === 1 && unit === "day") {
        result.push({ number: 24, unit: "hrs" });
      } else {
        result.push({ number, unit });
      }
    }
  
    return result;
  };