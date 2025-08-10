import React from "react";
import { useSelector } from "react-redux";
import styles from "./BreadCrumbs.module.scss";
import { useRouter } from "next/router";
import Link from "next/link";

function BreadCrumbs({
  title
}) {
  const router = useRouter();
  const paths = router.asPath.split("/");
  const modifiedPaths = paths.slice(1, paths.length); // first empty string in router removed

  const { citySelect } = useSelector((state) => state.city);
  const city = citySelect ?? "Delhi";

  const linkGenerator = (item, index) => {
    if (item === "" && index === 0) {
      return <Link href="/"> Home</Link>;
    } else {
      return (
        <Link href={`/${modifiedPaths?.slice(0, index).join("/")}`}>
          {" "}
          {item.replaceAll("-", " ")}{" "}
        </Link>
      );
    }
  };

  const isCityInURL = city?.replace(/_/g, '-').toLowerCase() === modifiedPaths[0];

  const cityName = modifiedPaths[0].slice(0, 1).toUpperCase() + modifiedPaths[0].slice(1);

  const listItem3 = modifiedPaths.includes("tests") ? `Lab Tests in ${cityName}` : `Health Packages in ${cityName}`;

  const capitalizeString = el => el.slice(0, 1).toUpperCase() + el.slice(1);

  const scriptTag = `<script type="application/ld+json">
  {
    "@context": "https://schema.org/", 
    "@type": "BreadcrumbList", 
    "itemListElement": ${'[' + [
      `{
      "@type": "ListItem", 
      "position": 1, 
      "name": "Home",
      "item": "https://redcliffelabs.com"  
      }`,
      `{
        "@type": "ListItem", 
        "position": 2, 
        "name": ${(!isCityInURL && modifiedPaths?.length === 1) ? `"${title}"` : `"Diagnostic Centre in ${cityName}"`},
        "item": "https://redcliffelabs.com/${modifiedPaths[0]}"  
      }`,
      modifiedPaths?.length >= 2 ? `{
        "@type": "ListItem", 
        "position": 3, 
        "name": "${listItem3}",
        "item": "https://redcliffelabs.com/${modifiedPaths.slice(0, 2).join("/")}"  
      }` : `null`,
      modifiedPaths?.length >= 3 ? `{
        "@type": "ListItem", 
        "position": 4, 
        "name": "${title}",
        "item": "https://redcliffelabs.com/${modifiedPaths.slice(0, 3).join("/")}"  
      }` : `null`
    ].filter(item => item !== `null`) + `]`}
  }
  </script>`;

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: `${scriptTag}` }}></div>
      <div className={styles.breadcrumbs__wrapper}>
        <div className={styles.breadcrumbs__container}>
          {paths?.map((item, index) => linkGenerator(item, index))}
        </div>
      </div>
    </>
  );
}

export default BreadCrumbs;
