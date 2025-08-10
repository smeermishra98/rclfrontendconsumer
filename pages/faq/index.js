import React from "react";
import FaqNewPage from "../../components/FaqNewPage/FaqNewPage";
import axios from "axios";

const faqnew = ({ data }) => {
  return <FaqNewPage data={data} />;
};

export async function getServerSideProps() {
  const getCmsData = async () => {
    const options = {
      headers: {
        Authorization: `bearer  ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };
    const { data } = await axios.get(
      `${process.env.CMS_URL}/api/slugs/?populate=%2A&[filters][slug][$eq]=faq`,
      options
    );

    return data;
  };

  const data = await getCmsData();

  return {
    props: { data: data.data },
  };
}
export default faqnew;
