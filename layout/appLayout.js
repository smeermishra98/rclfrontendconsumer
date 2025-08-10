import Footer from "../components/Footer";
import Header from "../components/HeaderV5/Header"
// import ImagingFooter from "../components/Imaging/ImagingFooter"

function AppLayout({ header = true, footer = true, children }) {
    return <>
        {header ? <Header /> : null}
        {children}
        {footer ? <Footer /> : null}
    </>
}
export default AppLayout;