import { CheckBox } from "@mui/icons-material";
import { Chip } from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCategory } from "../../../src/slice/packageSlice";
import styles from "./searchCategories.module.css";

const SearchCategories = ({ selectedCategories, setSelectedCategories, setCumulativePackageList, onCategoryChange }) => {
  const dispatch = useDispatch();

  const categoriesObj = useSelector((state) => state.packageSlice.allCategory);
  const categories = categoriesObj?.results ?? [];

  useEffect(() => {
    dispatch(getCategory());
  }, [])

  const handleCategoryClick = (categoryName) => {
    if (onCategoryChange) {
      onCategoryChange(categoryName)
    } else {
      if (selectedCategories[categoryName]) {
        setSelectedCategories({ ...selectedCategories, [categoryName]: false })
      } else {
        setSelectedCategories({ ...selectedCategories, [categoryName]: true })
      }
    }
  }

  return (
    <div className={styles.categoryContainer}>
      {categories.slice().sort((a, b) => (a - b))
        .map(({ name, display_name, id }, index) => {
          if (index < 15)
            return (
              <Chip
                key={name + index}
                label={display_name || name}
                variant={selectedCategories[name] ? "outlined" : "filled"}
                onClick={() => handleCategoryClick(name)}
                onDelete={selectedCategories[name]
                  ? () => handleCategoryClick(name)
                  : null
                }
                deleteIcon={<CheckBox className={styles.checkBoxIcon} />}
                className={styles.categoryChip}
              />
            )
          else
            return null;
        })
      }
    </div>
  )
}

export default SearchCategories;