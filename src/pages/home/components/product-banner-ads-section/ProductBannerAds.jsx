import { useEffect, useState } from "react";
import { Swiper } from "zmp-ui";
import bannerService from "../../../../services/banner-service";

ProductBannerAds.propTypes = {};

function ProductBannerAds(props) {
  const [dataBannerOne, setDataBannerOne] = useState({});

  useEffect(() => {
    const getBanner = async () => {
      try {
        const res = await bannerService.getOne(4);
        const data = res.data;
        setDataBannerOne(data);
      } catch (err) {
        console.log(err);
      }
    };

    getBanner();
  }, []);

  return (
    <section className="home-section product-banner-ads-section">
      <Swiper className="product-banner-ads" autoplay={false} dots={false}>
        <Swiper.Slide key={dataBannerOne.id}>
          <img
            src={dataBannerOne.image}
            alt={dataBannerOne.title}
            width={"100%"}
            loading="lazy"
          />
        </Swiper.Slide>
      </Swiper>
    </section>
  );
}

export default ProductBannerAds;
