export const getLeadSource = (packageDetails) => {
  return packageDetails?.org_type === "imaging"
    ? "getinfo_imaging"
    : packageDetails?.org_type === "homedx" &&
      (packageDetails?.ptype === "all" || packageDetails?.ptype === "sales")
    ? "getinfo_e-commerce"
    : packageDetails?.ptype !== "all" && packageDetails?.ptype !== "sales"
    ? "getinfo_ccoffline"
    : "";
};
