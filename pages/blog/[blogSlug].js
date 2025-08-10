import React, { useEffect } from "react";
import { useRouter } from "next/router";

function BlogSlug(props) {
  const routes = useRouter();

 
  const redirectionRule = [
    {
      sourceUrl: "/blog/how-and-when-to-have-cholesterol-checked",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/food-and-nutrition/how-and-when-to-have-cholesterol-checked/",
    },
    {
      sourceUrl: "/blog/what-are-the-symptoms-of-vitamin-d-deficiency",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/health/what-are-the-symptoms-of-vitamin-d-deficiency/",
    },
    {
      sourceUrl: "/blog/what-is-anemia-causes-symptoms-and-treatment",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/health/what-is-anemia-causes-symptoms-and-treatment/",
    },
    {
      sourceUrl: "/blog/unknown-facts-on-new-variant-xe",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/covid/unknown-facts-on-new-variant-xe/",
    },
    {
      sourceUrl: "/blog/ultrasound-scan-in-pregnancy",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/health/pregnancy/ultrasound-scan-in-pregnancy/",
    },
    {
      sourceUrl: "/blog/medical-imaging-an-overview",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/lab-test/medical-imaging-an-overview/",
    },
    {
      sourceUrl: "/blog/how-to-reduce-d-dimer-levels-in-covid-19",
      destinationUrl:
        "/myhealth/covid/how-to-reduce-d-dimer-levels-in-covid-19/",
    },
    {
      sourceUrl: "/blog/dengue-fever-and-its-symptoms",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/health/dengue-fever-and-its-symptoms/",
    },
    {
      sourceUrl: "/blog/everything-you-need-to-know-about-omicron-variant",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/covid/everything-you-need-to-know-about-omicron-variant/",
    },
    {
      sourceUrl: "/blog/signs-and-symptoms-of-vitamin-b12-deficiency",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/lifestyle/overall-health/signs-and-symptoms-of-vitamin-b12-deficiency/",
    },
    {
      sourceUrl: "/blog/how-does-dengue-fever-spread",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/health/how-does-dengue-fever-spread/",
    },
    {
      sourceUrl: "/blog/how-does-a-full-body-checkup-keep-you-safe",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/lifestyle/overall-health/how-does-a-full-body-checkup-keep-you-safe/",
    },
    {
      sourceUrl: "/blog/9-reasons-to-get-full-body-checkup-now",
      destinationUrl:
        "https://redcliffelabs.com/myhealth/lab-test/9-reasons-to-get-full-body-checkup-now/",
    },
  ];

  useEffect(() => {
    redirectionRule.forEach((item) => {
      if (item?.sourceUrl == routes?.asPath) {
        window.location.href = item?.destinationUrl;
        return;
      }
    });
  }, []);

  return (
    <div>
      {/* <Image src={`${props.posts.header_image}`} alt="blog img" width={100} height={100} />
      <p>Blog Title: {props.posts.title} </p>
      <p>Blog meta_description: {props.posts.meta_description} </p>
      <p>Blog meta_keyword: {props.posts.meta_keyword} </p> */}
    </div>
  );
}

//https://api.redcliffelabs.com/api/v1/blog/blog/how-do-you-know-if-you-are-diabetic/

export async function getServerSideProps(context) {
  // Call an external API endpoint to get posts.
  // You can use any data fetching library

  const res = await fetch(
    `https://api.redcliffelabs.com/api/v1/blog/blog/${context.params.blogSlug}`
  );
  const posts = await res.json();

  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      posts,
    },
  };
}

export default BlogSlug;
