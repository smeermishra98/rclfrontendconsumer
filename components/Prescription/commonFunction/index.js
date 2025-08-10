import { PrefixApi } from "../../../src/slice/PrefixApi";

export const userStatus = async (number) => {
  const response = await fetch(`${PrefixApi}auth/already/${number}/`);
  const data = await response.json();
  return data;
};

export const getPrescriptionData = async (members, token) => {
  let result = [];
  let finalData = {};

  const config = {
    headers: {
      Authorization: `Token ${token}`,
    },
  };

  const response = await fetch(
    `${PrefixApi}booking/prescription_upload-crm/?customer=true`,
    config
  );
  const data = await response.json();

  members?.map((m) => {
    data.results?.map((d) => {
      if (d.family_member === m.id) {
        result.push(d.family_member);
      }
    });
  });

  return (finalData = {
    prescription_count: result,
    unique_member: new Set(result).size,
  });
};
