const getHomePageComponentsNames = () => {
  return ({
    TopSection: "TopSection",
    RecentlyViewed: "RecentlyViewed",
    PackagesCarousel: "PackagesCarousel",
    PackageCategories: "PackageCategories",
    PackagesImagesCarousel: "PackagesImagesCarousel",
    HealthTipOfTheDay: "HealthTipOfTheDay",
    WhyChooseUs: "WhyChooseUs",
    StepsToBook: 'StepsToBook',
    DoctorReviews: "DoctorReviews",
    DownloadApp: "DownloadApp",
    LocateNearLab: 'LocateNearLab',
    SmartChart: 'SmartChart',
    AwardSection:"AwardSection"
  })
}

const getHomePageDefaultLayout = () => {
  const homePageComponents = getHomePageComponentsNames();
  return ([
    { ComponentName: homePageComponents.TopSection, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.SmartChart, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.RecentlyViewed, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.PackageCategories, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.PackagesCarousel, display: { mobile: true, desktop: true }, data: { head: "Top Health Packages", subHead: "", category: "Top Health Packages" } },
    { ComponentName: homePageComponents.PackagesImagesCarousel, display: { mobile: true, desktop: true }, data: { head: "Family Care Packages", subHead: "", category: "Family Care Packages" } },
    { ComponentName: homePageComponents.HealthTipOfTheDay, display: { mobile: true, desktop: false } },
    { ComponentName: homePageComponents.WhyChooseUs, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.StepsToBook, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.DoctorReviews, display: { mobile: true, desktop: true } },
    { ComponentName: homePageComponents.DownloadApp, display: { mobile: true, desktop: false } },
    { ComponentName: homePageComponents.LocateNearLab, display: { mobile: true, desktop: false } },
    { ComponentName: homePageComponents.AwardSection, display: { mobile: true, desktop: true } ,data:{head:"Awards & Recogination"}},
  ])
}

const getHomePageLayout = async (deviceType) => {
  const homePageComponents = getHomePageComponentsNames();
  let layout = getHomePageDefaultLayout();
  let newLayout = layout.filter((component) => {
    if (component.display[deviceType])
      return component
    return null;
  })
  // console.log("newLayout", newLayout);
  return newLayout;

  // if (typeof window !== 'undefined') {

  // } else {
  //   return getHomePageDefaultLayout();
  // }
}

export {
  getHomePageComponentsNames,
  getHomePageDefaultLayout,
  getHomePageLayout,
};
