export const ripple = (event, rippleTime = 500, rippleColor = 'rgba(0, 0, 0, 0.3)') => {
  // console.log(event.currentTarget);
  let targetEle = event?.currentTarget;

  if (targetEle) {
    let eleStyles = getComputedStyle(targetEle);
    if (
      !(
        eleStyles.position === "fixed" ||
        eleStyles.position === "absolute" ||
        eleStyles.position === "sticky"
      )
    )
      targetEle.style.position = "relative";

    if (eleStyles.display === "inline" || eleStyles.display === "contents")
      targetEle.style.display = "block";

    targetEle.style.overflow = "hidden";

    const rippleEle = document.createElement("span");
    const diameter = Math.max(targetEle.clientWidth, targetEle.clientHeight);
    const radius = diameter / 2;

    // console.log("clientX clientY", event.clientX, event.clientY)
    // console.log("offsetLeft offsetTop", targetEle.offsetLeft, targetEle.offsetTop)

    rippleEle.style.width = rippleEle.style.height = `${diameter}px`;
    let targetElePos = targetEle.getBoundingClientRect();
    rippleEle.style.left = `${event.clientX - targetElePos.x - radius}px`;
    rippleEle.style.top = `${event.clientY - targetElePos.y - radius}px`;

    rippleEle.style.setProperty("--ripple-time", rippleTime + "ms");
    rippleEle.style.setProperty("--ripple-color", rippleColor);
    rippleEle.classList.add("ripple-effect");

    targetEle.appendChild(rippleEle);

    setTimeout(() => {
      rippleEle.remove();
    }, rippleTime);
  }
};
