// Common
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

// imported slices
import { getTestimonials } from "../../../src/slice/HomePageSlice";
import TestimonialsNew from "../testimonialsNew/testimonialsNew";

const TestimonialsHomepage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTestimonials());
  }, []);

  const testimonialData = useSelector(
    (state) => state.homepageSlice.testimonials
  );

  const [windowWidth, setWindowWidth] = useState();
  useEffect(() => {
    if (window.screen) {
      setWindowWidth(window.screen.width);
    }
  }, []);

  return <TestimonialsNew testimonialData={testimonialData} />;
};

export default TestimonialsHomepage;
