import React from "react";
import { useRouter } from "next/router";
import styles from "./SearchSuggestions.module.scss";
import QuickSearch from "../../SearchMobile/QuickSearch/QuickSearch";

import ShimmerCard from "../../../shimmerCard/shimmerCard";

const SearchSuggestions = ({
  searchSuggestionsList,
  searchSuggestionsLoading,
  handleSearchSuggestionsItemsClick,
  recentSearchesList,
  setSearchValue,
  searchValue,
}) => {
  const router = useRouter();

  return (
    <div className={styles.searchSuggestions}>
      <div
        className={
          searchValue?.length === 0 || searchSuggestionsLoading === undefined
            ? `${styles.searchSuggestions__listItems} ${styles.searchSuggestions__listItems__modified}`
            : styles.searchSuggestions__listItems
        }
      >
        {searchValue?.length !== 0 ? (
          <>
            {searchSuggestionsLoading ? (
              <div className={styles.searchSuggestions__listItems__loading}>
                {[1, 2, 3, 4].map((val) => (
                  <ShimmerCard
                    cardBorderRadius={"7px"}
                    cardHeight={"10px"}
                    cardWidth={"100%"}
                    forceShimmer={true}
                    key={val}
                  />
                ))}
              </div>
            ) : searchSuggestionsList?.length > 0 ? (
              searchSuggestionsList.slice(0, 5).map((item, index) => {
                return (
                  <span
                    className={styles.searchSuggestions__listItems__item}
                    key={index}
                    onClick={() => {
                      handleSearchSuggestionsItemsClick(item);
                      router.push({
                        pathname: "/search",
                        query: {
                          keyword: item?.name,
                          page: 1,
                        },
                      });
                    }}
                  >
                    {item?.name}
                  </span>
                );
              })
            ) : (
              searchSuggestionsLoading !== undefined && (
                <span className={styles.searchSuggestions__listItems__noItem}>
                  No results found
                </span>
              )
            )}
          </>
        ) : null}
        {/* Recent and Most Searched Items */}
        <QuickSearch
          recentSearchesList={recentSearchesList}
          handleRecentSearchClick={handleSearchSuggestionsItemsClick}
          setSearchValue={setSearchValue}
        />
      </div>
    </div>
  );
};

export default SearchSuggestions;
