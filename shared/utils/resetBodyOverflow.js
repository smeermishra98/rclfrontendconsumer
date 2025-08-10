let resetBodyCount = 0;
let resetBodyId = ""

export const resetBodyOverflow = () => {
  let ele = document.getElementsByTagName('body');
  if (ele?.length) {
    let bodyEle = ele.item(0);
    bodyEle.style.overflow = 'auto'

    // If body overflow is set to hidden by some other things
    // if (resetBodyId) {
    //   clearInterval(resetBodyId);
    //   resetBodyCount = 0;
    // }
    // resetBodyId = setInterval(() => {
    //   if (resetBodyCount < 5) {
    //     bodyEle.style.overflow = 'auto'
    //     resetBodyCount++;
    //   } else {
    //     clearInterval(resetBodyId);
    //     resetBodyCount = 0;
    //   }
    // }, 1000, bodyEle)
  }
}