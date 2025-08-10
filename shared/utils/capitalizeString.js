export const capitalizeString = (name, seperator = " ") => {
  if (typeof name === 'string') {
    let newName = "";
    let nameArr = name.split(' ');
    nameArr.forEach((partialName, index) => {
      if (index !== 0)
        newName += seperator
      newName += (partialName.slice(0, 1).toUpperCase() + partialName.slice(1).toLowerCase())
    })
    return newName;
  }
}