import Hero from "../../widgets/hero/Hero";
import scss from "./homePage.module.scss";
import Products from "../../widgets/products/Products";
import About from "../../widgets/about/About";
import Reviews from "../../widgets/reviews/Reviews";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Products />
      <About />
      <Reviews />
    </div>
  );
};

export default HomePage;
