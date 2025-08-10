import React from "react"
import * as customArrowStyles from "./CarouselCustomArrows.module.css"

export const CarouselCustomLeftArrow = ({ onClick, mobileArrows }) => {
  return (
    <button
      onClick={() => onClick()}
      className={`
        react-multiple-carousel__arrow
        react-multiple-carousel__arrow--left
        ${customArrowStyles.arrow}
        ${customArrowStyles.leftArrow}
        ${mobileArrows ? customArrowStyles.mobileArrows : ""}
      `}
    />
  );
}

export const CarouselCustomRightArrow = ({ onClick, mobileArrows }) => {
  return (
    <button
      onClick={() => onClick()}
      className={`
        react-multiple-carousel__arrow
        react-multiple-carousel__arrow--right
        ${customArrowStyles.arrow}
        ${customArrowStyles.rightArrow}
        ${mobileArrows ? customArrowStyles.mobileArrows : ""}
      `}
    />
  );
}

CarouselCustomLeftArrow.defaultProps = {
  mobileArrows: false,
}

CarouselCustomRightArrow.defaultProps = {
  mobileArrows: false,
}