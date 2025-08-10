import Image from "next/legacy/image";
import { useRouter } from "next/router";
// import { ripple } from "../../../shared/utils";
import styles from "./packageCategories.module.css";

const PackageCategories = ({ categories }) => {
  const router = useRouter();

  const handleCategoryRoute = (e, name, index) => {
    // ripple(e)
    // Moengage event
    window.Moengage?.track_event("rcl_category_click", {
version: "v5",
      category: name,
    });

    gtag("event", "homepage_category_tap", {
      screen_name: "homepage",
      display_name: name,
      order_on_website: index + 1,
    });

    router.push({
      pathname: "/search",
      query: {
        category: name,
      },
    });
  };

  return (
    <div className={`${styles.mainComp} hpContainerMob`}>
      {categories.slice(0, 6).map((category, index) => (
        <div
          className={styles.categoryCard}
          key={category.id}
          onClick={(e) => handleCategoryRoute(e, category.name, index)}
        >
          <div className={styles.imageDiv}>
            <Image
              src={
                category.img ??
                category.icon ??
                "https://staticcdn.redcliffelabs.com/media/gallary-file/None/693cd2d6-06ae-4288-9b9f-d12e2ceea1f2.webp"
              }
              width="820"
              height="820"
              alt={category.display_name || category.name}
              layout="responsive"
              sizes="(max-width: 480px) 72px, 144px"
              quality={90}
              priority
              style={{ borderRadius: "5px" }}
            />
          </div>
          <div className={styles.categoryName}>
            <span>{category.display_name || category.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PackageCategories;
