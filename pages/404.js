import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ErrorBanner from "./assets/404Error.png";
import styles from "./404.module.css";

const ErrorPage = () => {
  return (
    <>
      <Header />
      <div className="main-container">
        <div className={styles.error__container}>
          <Image
            className={styles.error__image__desktop}
            src={ErrorBanner}
            alt="error Banner desktop"
            width={430}
            height={250}
          />
          <Image
            className={styles.error__image__mobile}
            src={ErrorBanner}
            alt="error Banner mobile"
            width={300}
            height={200}
          />
          <h1 className={styles.error__heading}>Page Not Found</h1>
          <p className={styles.error__para}>
            The page you are looking for might have been removed had its name
            changed or is temporarily unavailable
          </p>

          <Link href="/">
            <button className={styles.error__button}>
              GO BACK TO HOMEPAGE
            </button>
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default ErrorPage;
