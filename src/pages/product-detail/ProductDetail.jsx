// ** React
import { useEffect, useRef, useState } from "react";

// ** Icons
import { BagFill, Dash, Plus } from "react-bootstrap-icons";

// ** Components
import Slider from "react-slick";
import { Box, Button, Icon, Page, Text, useParams } from "zmp-ui";
import { toast } from "react-toastify";
import { imagesProductDetailSetting } from "../../components/slider/slide";
import productService from "../../services/product-service";
import "./product-detail.scss";
import cartService from "../../services/cart-service";
import { StatusCodes } from "http-status-codes";

ProductDetail.propTypes = {};

function ProductDetail(props) {
  const [dataProductDetail, setDataProductDetail] = useState({});
  const [dataCartList, setDataCartList] = useState([]);
  const [dataProductDetailImages, setDataProductDetailImages] = useState([]);
  const [quantityProduct, setQuantityProduct] = useState(1);
  const formInputQuantityRef = useRef();

  const params = useParams();
  console.log(params.id);

  useEffect(() => {
    const getProductDetail = async () => {
      try {
        const id = params.id;
        const res = await productService.getOne(id);
        const data = res.data;
        setDataProductDetail(data);
        setDataProductDetailImages(data.images);
      } catch (err) {
        console.log(err);
      }
    };

    getProductDetail();
  }, [params.id]);

  useEffect(() => {
    const getCartList = async () => {
      try {
        const res = await cartService.getAll();
        const data = res.data;
        setDataCartList(data);
      } catch (err) {
        console.log(err);
      }
    };

    getCartList();
  }, []);

  const handleSubQuantity = () => {
    const quantity = Number.parseInt(formInputQuantityRef.current.value);
    if (quantity > 1) {
      setQuantityProduct(quantity - 1);
    }
  };

  const handleAddQuantity = () => {
    const quantity = Number.parseInt(formInputQuantityRef.current.value);
    setQuantityProduct(quantity + 1);
  };

  const addProductToCart = async (id) => {
    const quantity = Number.parseInt(formInputQuantityRef.current.value);

    for (let i = 0; i < dataCartList.length; i++) {
      if (dataCartList[i].id) {
        let productCartList = dataCartList[i].products;
        for (let j = 0; j < productCartList.length; j++) {
          if (productCartList[j].product_id === id) {
            const quantityData = productCartList[j].quantity;
            await cartService.update({
              id: dataCartList[i].id,
              user_id: 1,
              products: [
                {
                  product_id: id,
                  quantity: quantityData + quantity,
                },
              ],
            });
            toast.success("Thêm vào giỏ hàng thành công");
            return;
          }
        }
      }
    }

    const objectCart = {
      user_id: 1,
      products: [
        {
          product_id: id,
          quantity: quantity,
        },
      ],
    };

    try {
      const res = await cartService.add(objectCart);
      if (res.status === StatusCodes.CREATED) {
        toast.success("Thêm vào giỏ hàng thành công");
      } else {
        toast.error("Thêm vào giỏ hàng thất bại");
      }
    } catch (err) {
      toast.error("Thêm vào giỏ hàng thất bại");
      console.log(err);
    }
  };

  return (
    <Page className="product-detail" id="product-detail">
      <Box className="product-detail-thumbnail">
        <img
          src={dataProductDetail.thumbnail}
          alt={dataProductDetail.title}
          width={"100%"}
          loading="lazy"
          className="product-detail-thumbnail-img"
        />
        <Box className="product-detail-images">
          <Slider
            {...imagesProductDetailSetting}
            className="product-detail-slider"
          >
            {dataProductDetailImages.map((item, idx) => (
              <Box key={idx} className="product-detail-slider-item">
                <img
                  src={item}
                  alt={dataProductDetail.title}
                  width={"100%"}
                  loading="lazy"
                  className="product-detail-slider-img"
                />
              </Box>
            ))}
          </Slider>
        </Box>
      </Box>
      <Box className="product-detail-content">
        <Box className="product-detail-content-title">
          <Text.Title size="large" className="product-detail-title">
            {dataProductDetail.title}
          </Text.Title>
        </Box>
        <Box className="product-detail-content-price">
          <Text.Title className="product-detail-price">
            {dataProductDetail.price}$
          </Text.Title>
          <Box className="product-detail-form">
            <Button
              icon={<Dash size={25} className="product-detail-form-icon" />}
              className="product-detail-form-button button-quantity-sub"
              onClick={handleSubQuantity}
            ></Button>
            <input
              type="text"
              min={1}
              value={quantityProduct}
              ref={formInputQuantityRef}
              className="product-detail-form-input"
            />
            <Button
              icon={<Plus size={25} className="product-detail-form-icon" />}
              className="product-detail-form-button button-quantity-add"
              onClick={handleAddQuantity}
            ></Button>
          </Box>
        </Box>
        <Box className="product-detail-content-description">
          <Text className="product-detail-description">
            {dataProductDetail.description}
          </Text>
        </Box>
        <Box className="product-detail-content-buy">
          <Button
            size="large"
            suffixIcon={<BagFill size={25} />}
            className="product-detail-content-cart"
            onClick={() => addProductToCart(dataProductDetail.id)}
          >
            Thêm vào giỏ hàng
          </Button>
          <Button
            size="large"
            suffixIcon={<Icon size={25} icon="zi-arrow-right" />}
            className="product-detail-content-shop"
          >
            Mua ngay
          </Button>
        </Box>
      </Box>
    </Page>
  );
}

export default ProductDetail;
