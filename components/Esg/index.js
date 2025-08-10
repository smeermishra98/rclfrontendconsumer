import Footer from "../Footer";
import Header from "../HeaderV5/Header.js";
import CarouselEsg from "./Carousel/carousel.js";

import Banner1 from "./Banner/Banner1.js";
import Banner2 from "./Banner/Banner2.js";

export default function Index() {
  return (
    <div>
      <Header />
      <main>
        <Banner1 />
        <Banner2 />
        <CarouselEsg />
      </main>
      <Footer />
    </div>
  );
}
