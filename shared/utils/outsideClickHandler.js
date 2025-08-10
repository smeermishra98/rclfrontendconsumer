export const outsideClickHandler = (element, handlerFunc, listenerAdded = false) => {
  const outsideClickListener = event => {
    if (!element.contains(event.target)) { // or use: event.target.closest(selector) === null
      handlerFunc();
      listenerAdded && removeClickListener();
      listenerAdded = true;
    }
  }

  const removeClickListener = () => {
    document.removeEventListener('click', outsideClickListener);
    listenerAdded = false;
  }

  document.addEventListener('click', outsideClickListener);
}