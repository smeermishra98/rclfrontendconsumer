import React, { useState, useEffect } from "react";
import Chip from "@mui/material/Chip";
import packageListing from "./packageListing.module.css";
// for radio btns
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";

// for checkbox
import FormGroup from "@mui/material/FormGroup";
import Checkbox from "@mui/material/Checkbox";
import { BiChevronDown, BiChevronUp } from "react-icons/bi";
import { RxCross2 } from "react-icons/rx";
import { AiFillCloseCircle } from "react-icons/ai";
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  getbodyParts,
  getTags,
  getCategory,
} from "../../../src/slice/packageSlice";
import { getFilterPackage } from "../../../src/slice/packageSlice";
import { useRouter } from "next/router";
import { scrollToTop as scroll } from "../../../shared/utils";
import { useDeviceType } from "../../../customHooks";

const SearchHere = ({
  allFilters,
  setAllFilters,
  setFilter,
  setBodyFilter,
  callApi,
  closeFilterSlider,
  setPage,
  setPackCategory,
  packOrTest,
  setPackOrTest,
  city,
}) => {
  const handleClick = () => {
    console.info("You clicked the Chip.");
  };

  const router = useRouter();
  const deviceType = useDeviceType();
  const [diseasesFilter, setDiseasesFilter] = useState({});
  const [bodyPartFilter, setBodyPartFilter] = useState({});
  const [categoryFilter, setCategoryFilter] = useState({});
  const allCategory = useSelector((state) => state.packageSlice.allCategory);

  const handleSetAllFiters = () => {
    setAllFilters({
      diseasesFilter,
      bodyPartFilter,
      categoryFilter,
    });
  };

  useEffect(() => {
    setDiseasesFilter({ ...allFilters.diseasesFilter });
    setBodyPartFilter({ ...allFilters.bodyPartFilter });
    setCategoryFilter({ ...allFilters.categoryFilter });
  }, []);

  useEffect(() => {
    let newFilterObj = {};
    let diseasesFilterString = "";
    for (const disease in diseasesFilter) {
      if (diseasesFilter[disease] === true) {
        diseasesFilterString += disease;
        diseasesFilterString += ",";
      }
    }
    newFilterObj.diseasesFilterString = diseasesFilterString;
    setFilter(newFilterObj);
  }, [diseasesFilter]);

  useEffect(() => {
    let newbodypartsFilterObj = {};
    let bodypartsFilterString = "";
    for (const bodyparts in bodyPartFilter) {
      if (bodyPartFilter[bodyparts] === true) {
        bodypartsFilterString += bodyparts;
        bodypartsFilterString += ",";
      }
    }
    newbodypartsFilterObj.bodypartsFilterString = bodypartsFilterString;
    setBodyFilter(newbodypartsFilterObj);
  }, [bodyPartFilter]);

  useEffect(() => {
    let newCategoryObj = {};
    let categoryFilterString = "";
    for (const cate in categoryFilter) {
      if (categoryFilter[cate] === true) {
        categoryFilterString += cate;
        categoryFilterString += ",";
      }
    }
    newCategoryObj.categoryFilterString = categoryFilterString;
    // newCategoryObj.categoryFilterString = categoryFilterString;
    setPackCategory(newCategoryObj);
  }, [categoryFilter]);

  //for multi btns

  const handleDiseasesFilter = (value) => {
    let newDiseasesFilter = { ...diseasesFilter };
    if (newDiseasesFilter[value] === true) {
      newDiseasesFilter[value] = false;
    } else {
      newDiseasesFilter[value] = true;
    }
    setDiseasesFilter({ ...newDiseasesFilter });
  };

  const handleBodyPartFilter = (value) => {
    let newBodyPartFilter = { ...bodyPartFilter };
    if (newBodyPartFilter[value] === true) {
      newBodyPartFilter[value] = false;
    } else {
      newBodyPartFilter[value] = true;
    }
    setBodyPartFilter({ ...newBodyPartFilter });
  };

  const handleCategoryFilter = (value) => {
    let newCategoryFilter = { ...categoryFilter };
    if (newCategoryFilter[value] === true) {
      newCategoryFilter[value] = false;
    } else {
      newCategoryFilter[value] = true;
    }
    setCategoryFilter({ ...newCategoryFilter });
  };

  const [diseases, setDeseases] = useState(true);
  const [bodyParts, setBodyParts] = useState(true);
  const [category, setCategory] = useState(true);

  const dispatch = useDispatch();

  const allTags = useSelector((state) => state.packageSlice.allTags);
  const allbodyParts = useSelector((state) => state.packageSlice.allbodyParts);

  useEffect(() => {
    dispatch(getTags());
    dispatch(getbodyParts());
  }, []);

  const [searchtage, setSearchtags] = useState("");

  const handleSearchDisease = (e) => {
    setSearchtags(e.target.value);
  };

  const [searchCategories, setSearchCategories] = useState("");

  const handleSearchCategories = (e) => {
    setSearchCategories(e.target.value);
  };

  const applyFilter = () => {
    handleSetAllFiters();
    setPage(1);
    callApi();
    closeFilterSlider();
    if (deviceType === "mobile"){
      scroll();
    }
  };

  const applyClear = () => {
    // setAllFilters({
    //   diseasesFilter: {},
    //   bodyPartFilter: {},
    //   categoryFilter: {},
    // })
    // handleSetAllFiters();
    setDiseasesFilter({});
    setBodyPartFilter({});
    setCategoryFilter({});
    const data = {
      page: 1,
      // search: null,
      city: city.toLowerCase(),
      package_or_test: packOrTest === "tests" ? "test" : "package",
      tag: "",
      body_part: "",
      category: "",
    };
    dispatch(getFilterPackage(data));
    closeFilterSlider();
    setPage(1);
  };

  useEffect(() => {
    dispatch(getCategory());
  }, []);

  let handlePackOrTestChange = (e) => {
    setPackOrTest(e.target.value);
    setDiseasesFilter({});
    setBodyPartFilter({});
    setCategoryFilter({});

    // setPackOrTest(e.target.value)
    router.push(`/${city}${router?.query?.locality ? "/"+router?.query?.locality + "/":"/"}${e.target.value}`);
    // setDiseasesFilter({});
    //   setBodyPartFilter({});
    //   setCategoryFilter({})
  };

  return (
    <>
      <div className={packageListing.filterBtnsDiv}>
        {/* <div className={packageListing.search}>
          <input type="text" placeholder="Search here" />
          <div className={packageListing.searchicon}>
            <img src="https://staticcdn.redcliffelabs.com/media/gallary-file/None/226c30c7-52c8-48dd-8704-7289b245487a.svg" />
          </div>
        </div> */}
        <div className={packageListing.row2}>
          <div className={packageListing.col10} onClick={closeFilterSlider}>
            <h2 className={packageListing.filter}>Filters</h2>
          </div>
          <div className={packageListing.col3} onClick={closeFilterSlider}>
            <RxCross2 />
          </div>
        </div>

        <div className={packageListing.chip}>
          <div>
            {allTags &&
              allTags?.results &&
              allTags.results.length > 0 &&
              allTags.results.map((chip) => {
                return (
                  <>
                    {diseasesFilter[chip?.tags] === true ? (
                      <>
                        <Chip
                          label={chip.tags}
                          onClick={handleClick}
                          className={packageListing.chip1}
                          onDelete={() => handleDiseasesFilter(chip.tags)}
                          size="medium"
                        />
                      </>
                    ) : null}
                  </>
                );
              })}

            {allbodyParts &&
              allbodyParts?.results &&
              allbodyParts?.results.length > 0 &&
              allbodyParts.results.map((chip) => {
                return (
                  <>
                    {bodyPartFilter[chip?.name] === true ? (
                      <>
                        <Chip
                          label={chip.name}
                          onClick={handleClick}
                          className={packageListing.chip1}
                          onDelete={() => handleBodyPartFilter(chip.name)}
                          size="medium"
                        />
                      </>
                    ) : null}
                  </>
                );
              })}
            {allCategory &&
              allCategory?.results &&
              allCategory?.results.length > 0 &&
              allCategory.results.map((chip) => {
                return (
                  <>
                    {categoryFilter[chip?.name] === true ? (
                      <>
                        <Chip
                          label={chip.display_name ?? chip.name}
                          onClick={handleClick}
                          className={packageListing.chip1}
                          onDelete={() => handleCategoryFilter(chip.name)}
                          size="medium"
                        />
                      </>
                    ) : null}
                  </>
                );
              })}
          </div>
        </div>
        <div className={packageListing.radio}>
          <div className={packageListing.radio1}>
            <FormControl>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="controlled-radio-buttons-group"
                value={packOrTest}
                onChange={handlePackOrTestChange}
                sx={{
                  ".Mui-checked": {
                    color: "#0E3F6C !important",
                  },
                }}
              >
                <FormControlLabel
                  value="package"
                  control={<Radio />}
                  label="Packages"
                  className={`${packageListing.radio2} CheckboxIt`}
                  style={{ color: packOrTest === "package" ? "black" : "" }}
                />
                <FormControlLabel
                  value="tests"
                  control={<Radio />}
                  label="Tests"
                  className={`${packageListing.radio2} CheckboxIt`}
                  style={{ color: packOrTest === "tests" ? "black" : "" }}
                />
              </RadioGroup>
            </FormControl>
          </div>
        </div>

        <div className={packageListing.multiButton}>
          <div className={packageListing.multibtn}>
            <div
              className={packageListing.row}
              onClick={() => setDeseases(!diseases)}
            >
              <div className={packageListing.col1}>
                <span
                  style={
                    diseases
                      ? { color: "black", fontWeight: "500", fontSize: "22px" }
                      : null
                  }
                >
                  Diseases/Risk Areas
                </span>
              </div>
              <div
                className={packageListing.col2}
                style={diseases ? { color: "black" } : null}
              >
                {diseases === true ? <BiChevronUp /> : <BiChevronDown />}
              </div>
            </div>

            <div>
              {diseases === true ? (
                <div className={packageListing.search1}>
                  <FaSearch style={{ color: "#000000", fontSize: "1.5rem" }} />
                  <input
                    type="text"
                    placeholder="Search here"
                    onChange={handleSearchDisease}
                    value={searchtage}
                  />
                  {searchtage.length > 0 ? (
                    <AiFillCloseCircle
                      onClick={() => setSearchtags("")}
                      style={{
                        color: "#A7A7A7",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>

            <div
              className={
                diseases === true
                  ? packageListing.multibtn1
                  : packageListing.multibtn1Cls
              }
            >
              {diseases === true ? (
                <>
                  <FormGroup className={`CheckboxIt`}>
                    {allTags &&
                      allTags?.results &&
                      allTags?.results
                        .filter((values) => {
                          if (searchtage == "") {
                            return values;
                          } else if (
                            values.tags
                              .toLowerCase()
                              .includes(searchtage.toLowerCase())
                          ) {
                            return values;
                          }
                        })
                        .map((item) => {
                          return (
                            <>
                              <FormControlLabel
                                value={item?.tags}
                                control={
                                  <Checkbox
                                    onChange={() =>
                                      handleDiseasesFilter(item?.tags)
                                    }
                                    checked={
                                      diseasesFilter[item?.tags] === true
                                        ? true
                                        : false
                                    }
                                    sx={{
                                      "&.Mui-checked": {
                                        color: "#0E3F6C",
                                      },
                                    }}
                                  />
                                }
                                label={item?.tags}
                                style={{
                                  color:
                                    diseasesFilter[item?.tags] === true
                                      ? "black"
                                      : "",
                                }}
                              />
                            </>
                          );
                        })}
                  </FormGroup>
                </>
              ) : null}
            </div>
          </div>

          {allbodyParts &&
          allbodyParts?.results &&
          allbodyParts?.results?.length > 0 ? (
            <>
              <div className={packageListing.multibtn}>
                <div
                  className={packageListing.row}
                  onClick={() => setBodyParts(!bodyParts)}
                >
                  <div className={packageListing.col1}>
                    <span
                      style={
                        bodyParts ? { color: "black", fontWeight: "600" } : null
                      }
                    >
                      Body Parts
                    </span>
                  </div>
                  <div
                    className={packageListing.col2}
                    style={bodyParts ? { color: "#0E3F6C" } : null}
                  >
                    {bodyParts === true ? <BiChevronUp /> : <BiChevronDown />}
                  </div>
                </div>
                <div
                  className={
                    bodyParts === true
                      ? packageListing.multibtn1
                      : packageListing.multibtn1Cls
                  }
                >
                  {bodyParts === true ? (
                    <>
                      <FormGroup className={`CheckboxIt`}>
                        {allbodyParts &&
                          allbodyParts?.results &&
                          allbodyParts.results.map((item) => {
                            return (
                              <>
                                <FormControlLabel
                                  value={item?.name}
                                  control={
                                    <Checkbox
                                      onChange={() =>
                                        handleBodyPartFilter(item?.name)
                                      }
                                      checked={
                                        bodyPartFilter[item?.name] === true
                                          ? true
                                          : false
                                      }
                                      sx={{
                                        "&.Mui-checked": {
                                          color: "#0E3F6C",
                                        },
                                      }}
                                    />
                                  }
                                  label={item?.name}
                                  style={{
                                    color:
                                      bodyPartFilter[item?.name] === true
                                        ? "black"
                                        : "",
                                  }}
                                />
                              </>
                            );
                          })}
                      </FormGroup>
                    </>
                  ) : null}
                </div>
              </div>
            </>
          ) : null}

          <div className={packageListing.multibtn}>
            <div
              className={packageListing.row}
              onClick={() => setCategory(!category)}
            >
              <div className={packageListing.col1}>
                <span
                  style={
                    category ? { color: "black", fontWeight: "600" } : null
                  }
                >
                  Categories
                </span>
              </div>
              <div
                className={packageListing.col2}
                style={category ? { color: "black" } : null}
              >
                {category === true ? <BiChevronUp /> : <BiChevronDown />}
              </div>
            </div>
            <div>
              {category === true ? (
                <div className={packageListing.search1}>
                  <FaSearch style={{ color: "#000000", fontSize: "1.5rem" }} />
                  <input
                    type="text"
                    placeholder="Search here"
                    onChange={handleSearchCategories}
                    value={searchCategories}
                  />
                  {searchCategories.length > 0 ? (
                    <AiFillCloseCircle
                      onClick={() => setSearchCategories("")}
                      style={{
                        color: "#A7A7A7",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>
            <div
              className={
                category === true
                  ? packageListing.multibtn1
                  : packageListing.multibtn1Cls
              }
            >
              {category === true ? (
                <>
                  <FormGroup className={`CheckboxIt`}>
                    {allCategory &&
                      allCategory?.results &&
                      allCategory?.results
                        .filter((values) => {
                          
                          if (searchCategories == "") {
                            return values;
                          } else if (
                            values.name
                              .toLowerCase()
                              .includes(searchCategories.toLowerCase())
                          ) {
                            return values;
                          }
                        })
                        .map((item) => {
                          return (
                            <>
                              <FormControlLabel
                                value={item?.name}
                                control={
                                  <Checkbox
                                    onChange={() =>
                                      handleCategoryFilter(item?.name)
                                    }
                                    checked={
                                      categoryFilter[item?.name] === true
                                        ? true
                                        : false
                                    }
                                    sx={{
                                      "&.Mui-checked": {
                                        color: "#0E3F6C",
                                      },
                                    }}
                                  />
                                }
                                label={item?.display_name ?? item.name}
                                style={{
                                  color:
                                    categoryFilter[item?.name] === true
                                      ? "black"
                                      : "red",
                                }}
                              />
                            </>
                          );
                        })}
                  </FormGroup>
                </>
              ) : null}
            </div>
          </div>
        </div>
        <div className={packageListing.clearApplyRow}>
          <div className={packageListing.clearApply}>
            <div onClick={applyClear} className={packageListing.clear}>
              <h2>Clear</h2>
            </div>
            <div onClick={applyFilter} className={packageListing.apply}>
              <h2>Apply</h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default SearchHere;
