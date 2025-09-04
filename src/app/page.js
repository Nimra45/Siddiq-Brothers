import Header from "./components/Header";
import Breadcrumb from "./components/Breadcrumb";
import BannerSlider from "./components/BannerSlider";
import Footer from "./components/Footer";
export default function Page() {
  return (
    <div>
      <Header />
      <Breadcrumb/>
      <BannerSlider/>
      <Footer/>
    </div>
  );
}
