import { useEffect, useState } from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import Slider from "react-slick";
import { Box } from "zmp-ui";
import ProductCard from "../../../../components/card/ProductCard";
import SectionTitle from "../../../../components/section-title/SectionTitle";
import { featuredProductSliderSetting } from "../../../../components/slider/slide";
import productService from "../../../../services/product-service";

ProductFeatured.propTypes = {};

function ProductFeatured(props) {
  const [loading, setLoading] = useState(true);
  const [dataFeaturedProductList, setDataFeaturedProductList] = useState([]);

  useEffect(() => {
    const getFeaturedProductList = async () => {
      try {
        setLoading(true);
        const res = await productService.getAll();
        const data = res.data;
        const featuredData = data.filter((item) => item.featured === true);
        setDataFeaturedProductList(featuredData);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getFeaturedProductList();
  }, []);

  return (
    <section className="home-section product-featured-section">
      <SectionTitle
        title="Sản phẩm nổi bật"
        classSection="product-featured-title"
      />
      <Box className="product-featured-section-list">
        <Slider
          {...featuredProductSliderSetting}
          className="product-featured-slider"
        >
          {loading
            ? dataFeaturedProductList.map((item) => (
                <Box className="product-featured-loading">
                  <SkeletonTheme
                    baseColor="var(--skeleton-base-color)"
                    highlightColor="var(--skeleton-highlight-color)"
                  >
                    <Skeleton height={150} />
                    <Skeleton height={10} />
                    <Skeleton height={20} />
                  </SkeletonTheme>
                </Box>
              ))
            : dataFeaturedProductList.map((item) => (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  thumbnail={item.thumbnail}
                  title={item.title}
                  price={item.price}
                />
              ))}
        </Slider>
      </Box>
    </section>
  );
}

export default ProductFeatured;
