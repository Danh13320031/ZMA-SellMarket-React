// ** ZMP UI
import { Page } from "zmp-ui";

// ** Components
import HeroBanner from "../../components/slider/HeroSlider";
import ProductBannerAds from "./components/product-banner-ads-section/ProductBannerAds";
import ProductCategory from "./components/product-category-section/ProductCategory";
import ProductFeatured from "./components/product-featured-section/ProductFeatured";
import ProductList from "./components/product-list-section/ProductList";

// ** Styles
import "./home.scss";
import { useEffect } from "react";

function HomePage() {
  useEffect(() => {
    if (typeof zaloMiniApp !== "undefined" && zaloMiniApp.setTitle) {
      zaloMiniApp.setTitle({
        title: "SellMarket - Trang chủ",
      });
    } else {
      console.log("[Dev] zaloMiniApp not available on localhost");
    }
  }, []);

  return (
    <Page className="home" id="home">
      <HeroBanner />
      <ProductCategory />
      <ProductList />
      <ProductBannerAds />
      <ProductFeatured />
    </Page>
  );
}

export default HomePage;
