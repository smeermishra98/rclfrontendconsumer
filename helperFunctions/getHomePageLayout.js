import { RED_SCREEN_SIZES } from "../common/customGlobalVariables";
import { PrefixApiBeta } from "../src/slice/PrefixApi";

const getHomePageComponentsNames = () => {

  return ({
    Banners: "HomePageBanners",
    PackageCategories: "PackageCategories",
    Membership: "Membership",
    DynamicPlaceHolder: "DynamicPlaceHolder",
    PackageRecommendation: "PackageRecommendation",
    PackagesCarousel: "PackagesCarousel",
    WhyChooseUs: "WhyChooseUsNew",
    QualityAssure: "QualityAssure",
    PackagesImagesCarousel: "PackagesImagesCarousel",
    ReportsDownload: "ReportsDownload",
    HowItWorks: "HowItWorks",
    OurServices: "OurServicesNew",
    MyHealth: "MyHealth",
    WhatMakesUsSpecial: "WhatMakesUsSpecial",
    Testimonials: "TestimonialsHomepage",
    DownloadApp: "DownloadApp",
    FAQ: "FAQNew",
    DoctorReview: "DoctorReview",
    // Refferal : "Refferal",
  })
}

const getHomePageDefaultLayout = () => {
  const homePageComponents = getHomePageComponentsNames();
  return ([
    { ComponentName: homePageComponents.Banners },
    { ComponentName: homePageComponents.PackageCategories },
    { ComponentName: homePageComponents.Membership },
    { ComponentName: homePageComponents.DynamicPlaceHolder },
    // { ComponentName: homePageComponents.PackageRecommendation },
    { ComponentName: homePageComponents.WhyChooseUs },
    { ComponentName: homePageComponents.QualityAssure },
    { ComponentName: homePageComponents.PackagesImagesCarousel, data: { head: "Family Care Packages", subHead: "", category: "Family Care Packages" } },
    { ComponentName: homePageComponents.PackagesCarousel, data: { head: "Top Packages", subHead: "We offer more than 3600+ test for you", category: "" } },
    { ComponentName: homePageComponents.DoctorReview },
    { ComponentName: homePageComponents.HowItWorks },
    { ComponentName: homePageComponents.OurServices },
    { ComponentName: homePageComponents.MyHealth },
    { ComponentName: homePageComponents.WhatMakesUsSpecial },
    { ComponentName: homePageComponents.Testimonials },
    { ComponentName: homePageComponents.DownloadApp },
    { ComponentName: homePageComponents.FAQ },
  ])
}

const hasRecentlyViewed = () => {
  if ((window?.screen?.width <= RED_SCREEN_SIZES.XS_MAX_WIDTH) && localStorage.getItem("recentlyViewed")) {
    try {
      let len = JSON.parse(localStorage.getItem("recentlyViewed"))?.length
      if(len)
        return true
    } catch {
      return false
    }
  } else {
    // console.log("recentlyViewed true")
    // window.RED_RECENTLY_VIEWED = false;
    // let placeholderDiv = document.getElementById('dynamic-placeholder');
    // if (placeholderDiv)
    //   placeholderDiv.style.height = '0px';
    return false
  }
}

const getCitySpecificLayout = async (city, layout) => {
  let newLayout = layout;

  // Layout Changes

  return newLayout
}

const getBookings = async () => {
  const userDetails = JSON.parse(localStorage?.getItem("user"));
  const token = userDetails?.token;
  const options = {
    headers: {
      Authorization: `Token ${token}`,
      "Content-Type": "application/json",
    },
  };

  try {
    const bookingsRes = await Promise.allSettled([
      fetch(`${PrefixApiBeta}core/bookings/customer?status=completed`, options).then((res) => res.json()),
      fetch(`${PrefixApiBeta}core/bookings/customer?status=upcoming`, options).then((res) => res.json())
    ])
    // console.log("bookingsRes", bookingsRes);

    const bookings = [bookingsRes[0]?.value?.results ?? [], bookingsRes[1]?.value?.results ?? []];
    // console.log("bookings", bookings);

    return bookings.flat(1)
  } catch {
    return [];
  }
}

const getLastBookingFilteredData = (lastBooking) => {
  let lastBookingData = [];

  let patientBookingData = {
    name: lastBooking?.customer_name,
    id: lastBooking?.pk,
    packages: lastBooking?.packages?.map((pack) => ({
      packageId: pack?.id,
      packageName: pack?.name,
      packageSlug: pack?.slug,
    })),
    bookingDate: lastBooking?.booking_date,
    reportStatus: lastBooking?.report_status,
    isAdditional: false,
  }
  lastBookingData = [patientBookingData];

  lastBooking?.additional_members?.forEach((member) => {
    lastBookingData.push({
      name: member?.customer_name,
      id: member?.id,
      packages: member?.packages?.map((pack) => ({
        packageId: pack?.id,
        packageName: pack?.name,
        packageSlug: pack?.slug,
      })),
      bookingDate: lastBooking?.booking_date,
      reportStatus: member?.report_status,
      isAdditional: true,
    })
  })

  return lastBookingData;
}

const getUserSpecificLayout = async (layout) => {
  let newLayout = layout;
  const bookings = await getBookings();

  // console.log("bookings flat", bookings);

  if (bookings.length) {
    // PACKAGE IS ALREADY BOOKED. REMOVE PACKAGE RECOMMENDATION SECTION
    newLayout = layout.filter((component) => component.ComponentName !== 'PackageRecommendation')

    const homePageComponents = getHomePageComponentsNames();

    let lastBooking = "";
    let dateNow = new Date();
    let minDiff = Number.MAX_SAFE_INTEGER;
    bookings.forEach((booking) => {
      let bookingDate = new Date(booking.booking_date);
      let diff = dateNow.getTime() - bookingDate.getTime();
      if (diff < minDiff) {
        lastBooking = { ...booking }
        minDiff = diff;
      }
    })
    // if (lastBooking?.pickup_time) {
    const lastBookingData = getLastBookingFilteredData(lastBooking)
    let idx = 4;
    if (hasRecentlyViewed()) //&& minDiff > 604800000       // 7 days
      idx = 5;
    // if (idx === 4 && window?.screen?.width < RED_SCREEN_SIZES.XS_MAX_WIDTH) {    //implies that either recentlyViewed doesn't exist OR Test Booked within 7 days
    //   let placeholderDiv = document.getElementById('dynamic-placeholder');
    //   if (placeholderDiv)
    //     placeholderDiv.style.height = '278px';
    // }
    newLayout.splice(idx, 0, { ComponentName: homePageComponents.ReportsDownload, data: [...lastBookingData] },)
    // }
  }

  return newLayout;
}

const getHomePageLayout = async (token) => {

  try {
    if (window) {
      let city = "Delhi"
      const homePageComponents = getHomePageComponentsNames();
      let layout = getHomePageDefaultLayout();

      if (hasRecentlyViewed()) {
        layout.splice(4, 0, { ComponentName: homePageComponents.PackagesCarousel, data: { head: "Recently Viewed", subHead: "", category: "" } })
      }

      // console.log("layout", layout);
      // -------------CITY WISE LAYOUT CHANGES--------------------
      let tmpCity = localStorage.getItem("city");
      city = tmpCity ?? city;
      layout = await getCitySpecificLayout(tmpCity, layout);
      // -------------END CITY WISE LAYOUT CHANGES--------------------

      // -------------USER WISE LAYOUT CHANGES--------------------
      if (token && localStorage.getItem("user")) {
        // console.log("user specific layout")
        layout = await getUserSpecificLayout(layout);
      }
      // -------------END USER WISE LAYOUT CHANGES--------------------

      // console.log("layout", layout);
      return layout;
    }
  } catch {
    return getHomePageDefaultLayout();
  }
}

export {
    getHomePageComponentsNames,
    getHomePageDefaultLayout,
    getHomePageLayout as default,
};
