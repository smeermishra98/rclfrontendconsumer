export const getDrawerAnchor = (mobVal, deskVal) => {
  try {
    if (window.screen.width < 480)
      return (mobVal ?? "bottom")
    return (deskVal ?? "right")
  } catch {
    return (mobVal ?? "bottom")
  }
}

export const getDrawerHeight = (mobVal, deskVal) => {
  try {
    if (window.screen.width < 480) {
      return (mobVal ?? "80vh")
    } else {
      return (deskVal ?? "100%")
    }
  } catch {
    return (mobVal ?? "80vh")
  }
}

export const getDrawerBorderRadius = (mobVal, deskVal) => {
  try {
    if (window.screen.width < 480) {
      return (mobVal ?? "10px 10px 0 0")
    } else {
      return (deskVal ?? "0")
    }
  } catch {
    return (mobVal ?? "10px 10px 0 0")
  }
}