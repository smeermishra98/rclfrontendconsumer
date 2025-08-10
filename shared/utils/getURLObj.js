export const getURLObj = (url = "") => {
  if (typeof url === 'object')
    return url;

  let pathname, query, hash;
  query = hash = '';
  let queryIndex = url.indexOf('?');
  let hashIndex = url.indexOf('#');
  if (hashIndex !== -1) {
    hash = url.slice(hashIndex + 1);
    url = url.slice(0, hashIndex);
  }
  if (queryIndex !== -1) {
    query = url.slice(queryIndex + 1)
    url = url.slice(0, queryIndex);
  }
  pathname = url;
  return {
    pathname,
    query,
    hash,
  }
}