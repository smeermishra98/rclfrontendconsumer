import Footer from "../components/Footer";
import Header from "../components/Header";
import ImagingHeader from "../components/Imaging/ImagingHeader";
// import ImagingFooter from "../components/Imaging/ImagingFooter"

const Layout = ({ children, pathname }) => {
  console.log("Children", children, "pathname", pathname);
  return (
    <>
      {children?.type?.getLayout ? children.type.getLayout() :
        pathname?.includes("/imaging")
          ? <ImagingHeader />
          : <Header />}

      <main>{children}</main>

      {children?.type?.getLayout ? children.type.getLayout() :
        pathname?.includes("/imaging")
          ? {/* <ImagingFooter /> */ }
          : <Footer />}
    </>
  )
}

export default Layout;