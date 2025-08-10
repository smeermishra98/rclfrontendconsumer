import React from "react";
import styles from "./QuickSearch.module.scss";

// Import SVG's
import RepeatIcon from "../../../../assets/svg/repeatIcon.svg";
import { useRouter } from "next/router";

const QuickSearch = ({
  recentSearchesList,
  setSearchValue,
  handleRecentSearchClick
}) => {
  // states

  // most searched items
  const mostSearchedItems = [
    {
      id: 1,
      name: "Smart Full Body Checkup",
    },
    {
      id: 2,
      name: "Smart Plus Full Body Checkup With Vitamin Screening",
    },
    {
      id: 3,
      name: "Fit India Full Body Checkup",
    },
    {
      id: 4,
      name: "Advance Full Body Checkup with Covid Antibody",
    },
    {
      id: 5,
      name: "Vital Screening Package",
    },
  ];

  // getting quick search items
  const quickSearchItems =
    recentSearchesList?.length > 0 ? recentSearchesList : mostSearchedItems;

  const recentOrMost = recentSearchesList?.length > 0 ? "recent" : "most";

  const router = useRouter();

  // handle quick search click
  const handleQuickSearchClick = (item) => {
    if(recentOrMost === "recent") {
      // @ts-ignore
      window.gtag("event", "recent_search_item_click", {
        search_term: item?.name,
        page_title: "Search"
      })
    } else {
      // most searched event
      // @ts-ignore
      window.gtag("event", "most_searched_items", {
        item_id: item?.id,
        item_name: item?.name,
        page_title: "Search",
      })
    }

      setSearchValue(item?.name);
      handleRecentSearchClick(item);
      router.push({
        pathname: "/search",
        query: {
          keyword: item?.name,
          page: 1,
        },
      });

  }

  return (
    <div className={styles.quickSearch}>
      <div className={styles.quickSearch__heading}>
        {recentSearchesList?.length > 0 ? "Recent Searches" : "Most Searched"}
      </div>
      <div className={styles.quickSearch__items}>
        {quickSearchItems?.length > 0 &&
          quickSearchItems?.slice(0, 5)?.map((item, index) => {
            return (
              <div
                className={styles.quickSearch__items__item}
                key={index}
                onClick={() => handleQuickSearchClick(item)}
              >
                <RepeatIcon className={styles.quickSearch__items__item__icon} />
                <span className={styles.quickSearch__items__item__text}>
                  {item.name}
                </span>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default QuickSearch;
