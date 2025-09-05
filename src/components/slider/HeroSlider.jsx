import { useEffect, useState } from "react";
import { Box, Swiper } from "zmp-ui";
import bannerService from "../../services/banner-service";

HeroSlider.propTypes = {};

function HeroSlider(props) {
  const [dataBannerList, setDataBannerList] = useState([]);

  useEffect(() => {
    const getBannerList = async () => {
      try {
        const res = await bannerService.getAll();
        const data = res.data;
        const threeData = data.slice(0, 3);
        setDataBannerList(threeData);
      } catch (err) {
        console.log(err);
      }
    };

    getBannerList();
  }, []);

  return (
    <Box className="hero-slider">
      <Swiper autoplay={true} duration={3000}>
        {dataBannerList.map((item) => (
          <Swiper.Slide key={item.id}>
            <img
              src={item.image}
              alt={item.title}
              width={"100%"}
              loading="lazy"
            />
          </Swiper.Slide>
        ))}
      </Swiper>
    </Box>
  );
}

export default HeroSlider;
