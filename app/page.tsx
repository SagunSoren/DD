import Category from "@/mycomponents/Category";
import Footer from "@/mycomponents/Footer";
import Hero from "@/mycomponents/Hero";
import Kurtis from "@/mycomponents/Kurtis";
import MadebyWomen from "@/mycomponents/MadebyWomen";
import Navbar from "@/mycomponents/Navbar";
import SalesBannerTop from "@/mycomponents/SalesBannerTop";
import Sarees from "@/mycomponents/Sarees";
import Services from "@/mycomponents/Services";
import Testimonital from "@/mycomponents/Testimonial";


const page = () => {
  return (
    <div>
      <SalesBannerTop />
      <Navbar />
      <Hero />
      <Category />
      <Sarees />
      <Kurtis />
      <MadebyWomen />
      <Services />
      <Testimonital />
      <Footer />
    </div>
  );
};
export default page;
