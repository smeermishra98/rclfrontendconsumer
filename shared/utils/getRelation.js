// export const getRelation = (relation) => {
//   if (relation == "self") return "Self";
//   if (relation == "father_in_law") return "Father / Father in Law";
//   if (relation == "mother_in_law") return "Mother / Mother in Law";
//   if (relation == "son_in_law") return "Son / Son in Law";
//   if (relation == "daughter_in_law") return "Daughter / Daughter in Law";
//   if (relation == "spouse") return "Spouse";
//   if (relation == "friend") return "Friend";
//   if (relation == "other") return "Other";
//   return "Self";
// };

export const getRelation = (relation) => {
  if (relation === "self") return "Self";
  if (relation === "spouse") return "Spouse";
  if (relation === "mother" || relation === "mother_in_law") return "Mother";
  if (relation === "father" || relation === "father_in_law") return "Father";
  if (relation === "daughter" || relation === "daughter_in_law")
    return "Daughter";
  if (relation === "son_in_law" || relation === "son") return "Son";
  if (relation === "grandparents") return "GrandParents";
  if (relation === "siblings") return "Siblings";
  if (relation === "in-laws") return "In-Laws";
  if (relation == "other" || relation == "friend") return "Other";
  return "Self";
};
