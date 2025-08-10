import { PrefixApi } from "../src/slice/PrefixApi";

export const useValidateCoupon = async (propToken: string) => {
  try {
    const token = propToken ?? JSON.parse(localStorage.getItem("user"))?.token;

    const coupon = JSON.parse(localStorage.getItem("coupon"))?.code;

    const header = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
    };

    if (token && coupon) {
      const validate = await fetch(
        `${PrefixApi}coupon/red_validate/${coupon}/?source_type=mweb/`,
        header
      );
      const res = await validate.json();
      if (res?.status === false) {
        localStorage.removeItem("coupon");
      }
    }
  } catch (error) {
    localStorage.removeItem("coupon");
  }
};
