export const isLpPage = (pathname = "") => {
  if (!pathname && typeof window !== 'undefined') {
    pathname = window.location.pathname
  }
  const lpPagePathRegex = /lp|affiliate|affl|campaign|sms/

  return lpPagePathRegex.test(pathname)
}