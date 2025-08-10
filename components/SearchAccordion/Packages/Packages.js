import React, { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import PackageCard from "../PackageCard/PackageCard"
import * as packagesStyles from "./Packages.module.css"
import Carousel from "react-multi-carousel";
import { CarouselCustomLeftArrow, CarouselCustomRightArrow } from "../CarouselCustomArrows/CarouselCustomArrows"
import { getPackagesDetails } from "../../../src/slice/popularPackagesSlice"

// packDetails is passed during build Time by 'search page' (uses getStaticProps)
const PopularPackages = ({ handleAccordionClose, packsDetails }) => {

  if (!packsDetails) {
    packsDetails = {}
  }
  
  const dispatch = useDispatch();
  let city = useSelector((state) => state.city.citySelect);
  const packagesDetails = useSelector((state) => state.popularPackages.packagesDetails);
  const loading = useSelector((state) => state.popularPackages.loading);


  const isPackageInCart = () => {
    // Temporary
    return false;
  }

  const getPackData = (packageNameArr) => {
    dispatch(getPackagesDetails({ packageNameArr: packageNameArr, city: city }));
  }

  const getPrice = (slug) => {
    if (!city || !(packagesDetails[slug] && packagesDetails[slug][city])) {
      return packsDetails[slug] && packsDetails[slug]?.package_price;
    }
    else {
      return packagesDetails[slug][city]?.package_city_prices?.package_price ?? packagesDetails[slug][city]?.package_price ?? ""
    }
  }

  const getOfferPrice = (slug) => {
    if (!city || !(packagesDetails[slug] && packagesDetails[slug][city])) {
      return packsDetails[slug] && packsDetails[slug]?.offer_price;
    }
    else {
      return packagesDetails[slug][city]?.package_city_prices?.offer_price ?? packagesDetails[slug][city]?.offer_price ?? ""
    }
  }

  const getTestsIncluded = (slug) => {
    return packsDetails[slug] && packsDetails[slug]?.parameter;
  }

  const popularPackages = [
    {
      packageName: "Advance Full Body Check up",
      slug: 'advance-full-body-checkup',
    },
    {
      packageName: "Smart Full Body Check up",
      slug: 'smart-full-body-checkup',
    },
    {
      packageName: "Uric Acid Test",
      slug: 'uric-acid-test',
    },
    {
      packageName: "Vitamin Profile Test",
      slug: 'vitamin-profile-test',
    }
  ]

  popularPackages.forEach(({ packageName, slug }, index) => {
    popularPackages[index].price = getPrice(slug);
    popularPackages[index].offer_price = getOfferPrice(slug);
    popularPackages[index].testsIncluded = getTestsIncluded(slug);
    popularPackages[index].isAddedInCart = isPackageInCart(slug);
  })

  useEffect(() => {
    if (city && !(packagesDetails[popularPackages[0].slug] && packagesDetails[popularPackages[0].slug][city])) {

      getPackData(popularPackages.map((pack) => pack.slug));
    }
  }, [city])

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      partialVisibilityGutter: 30,
    },
  };

  return (
    <div className={packagesStyles.container}>
      <p className={packagesStyles.heading}>Popular Package</p>
      <Carousel
        swipeable={true}
        draggable={false}
        showDots={false}
        responsive={responsive}
        ssr={true} // means to render carousel on server-side.
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={2500}
        transitionDuration={200}
        deviceType={"desktop"}
        containerClass={packagesStyles.carouselContainer}
        itemClass={packagesStyles.carouselItem}
        customLeftArrow={<CarouselCustomLeftArrow />}
        customRightArrow={<CarouselCustomRightArrow />}
        partialVisible={true}
      >
        {popularPackages.map((packageCardData, index) => {
          return (
            <PackageCard
              key={index}
              name={packageCardData.packageName}
              price={packageCardData.price}
              offerPrice={packageCardData.offer_price}
              slug={packageCardData.slug}
              testsIncluded={packageCardData.testsIncluded}
              isAddedInCart={packageCardData.isAddedInCart}
            // handleAccordionClose={handleAccordionClose}
            />
          );
        })}
      </Carousel>
    </div>
  );
};

export default PopularPackages;
