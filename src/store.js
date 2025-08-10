import {
    combineReducers, configureStore
} from "@reduxjs/toolkit";
import headerSlice from "../components/Header/headerSlice";
import { feedBackApi } from "./services/addFeedback";
import { GetAllpackagesApi } from "./services/allPackages";
import { CityApi } from "./services/getCityApi";
import { LpPageApi } from "./services/imagingApi";
import bookingConfirmList from "./slice/bookingConfirm";
import BookingSlice from "./slice/BookingSlice";
import careerSlice from "./slice/careerSlice";
import CartPageSlice from "./slice/CartPageSlice";
import centreListingSlice from "./slice/centreListingSlice";
import citySlice from "./slice/citySlice";
import customerDashboardSlice from "./slice/customerDashboardSlice";
import customerFeedbacksSlice from "./slice/customerFeedbacksSlice";
import DashboardSlice from "./slice/DashboardSlice";
import directReport from "./slice/directReports";
import dlDetailSlice from "./slice/DldetailSlice";
import DoctorCunsultationSlice from "./slice/doctorCon";
import physicalDetails from "./slice/healthAssesmentSlice";
import historicalTrendSlice from "./slice/historicalTrendSlice";
import homepageSlice from "./slice/HomePageSlice";
import imagingSlice from "./slice/imagingSlice";
import LocalCartSlice from "./slice/localcartSlice";
import loginPageSlice from "./slice/LoginPageSlice";
import login from "./slice/loginSlice";
import LpPageSlice from "./slice/LpPageSlice";
import mapMyIndia from "./slice/mapMyIndiaSlice";
import emailSlice from "./slice/newsletter";
import openAddressSlice from "./slice/openAddressSlice";
import ourDoctorsSlice from "./slice/ourDoctorsSlice";
import packageSlice from "./slice/packageSlice";
import popularPackagesSlice from "./slice/popularPackagesSlice";
import questionnaire from "./slice/questionnaireSlice";
import redoSlice from "./slice/RedoSlice";
import referralSlice from "./slice/referralSlice";
import uploadPrescriptionSlice from "./slice/uploadPrescriptionSlice";
import uploadPrescriptionSliceV2 from "./slice/uploadPrescriptionSlice-v2";
import user from "./slice/userSlice";
import shared from "./slice/sharedSlice";
import cmsDataSlice from "./slice/cmsDataSlice";

const rootReducer = combineReducers({
  uploadPrescriptionSliceV2,
  packageSlice,
  bookingConfirmList,
  uploadPrescriptionSlice,
  DoctorCunsultationSlice,
  emailSlice,
  homepageSlice,
  header: headerSlice,
  LpPageSlice,
  loginPageSlice,
  CartPageSlice,
  BookingSlice,
  city: citySlice,
  DashboardSlice,
  directReport,
  dlDetailSlice,
  redoSlice,
  ourDoctorsSlice,
  centreListingSlice,
  physicalDetails,
  questionnaire,
  LocalCartSlice,
  openAddressSlice,
  //[TestimonialApi.reducerPath]: TestimonialApi.reducer,
  customerDashboard: customerDashboardSlice,
  [GetAllpackagesApi.reducerPath]: GetAllpackagesApi.reducer,
  [LpPageApi.reducerPath]: LpPageApi.reducer,
  [CityApi.reducerPath]: CityApi.reducer,
  [feedBackApi.reducerPath]: feedBackApi.reducer,
  imaging: imagingSlice,
  popularPackages: popularPackagesSlice,
  historicalTrendSlice,
  customerFeedbacksSlice,
  openAddressSlice,
  login,
  referralSlice,
  careerSlice,
  user,
  mapMyIndia,
  shared,
  cmsDataSlice,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(CityApi.middleware, feedBackApi.middleware)
});