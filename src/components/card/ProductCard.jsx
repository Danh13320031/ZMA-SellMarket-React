import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { Box, Button, Icon, Text, useNavigate } from "zmp-ui";
import "./card.scss";
import { Cart } from "react-bootstrap-icons";
import cartService from "../../services/cart-service";

ProductCard.propTypes = {
  id: PropTypes.string,
  thumbnail: PropTypes.string,
  title: PropTypes.string,
  price: PropTypes.number,
};

function ProductCard(props) {
  const navigate = useNavigate();
  const { id = "", thumbnail = "", title = "", price = 0 } = props;

  const handleAddToCart = async (id) => {
    try {
      if (!id) {
        toast.error("Thêm vào giỏ hàng thất bại");
        return;
      }

      const res = await cartService.getAll();
      const data = res.data;

      for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].products.length; j++) {
          let productId = data[i].products[j].product_id;

          if (productId === id) {
            const quantity = data[i].products[j].quantity;

            await cartService.update({
              id: data[i].id,
              user_id: 1,
              products: [
                {
                  product_id: id,
                  quantity: quantity + 1,
                },
              ],
            });
            toast.success("Thêm vào giỏ hàng thành công");
            return;
          }
        }
      }

      await cartService.add({
        user_id: 1,
        products: [
          {
            product_id: id,
            quantity: 1,
          },
        ],
      });
      toast.success("Thêm vào giỏ hàng thành công");
      
    } catch (err) {
      toast.error("Thêm vào giỏ hàng thất bại");
      console.log(err);
    }
  };

  const redirectProductDetailPage = (id) => {
    navigate(`/products/${id}`);
  };

  return (
    <Box className="product-card-bg">
      <img
        src={thumbnail}
        alt={title}
        width={"100%"}
        loading="lazy"
        className="product-card-img"
        onClick={() => redirectProductDetailPage(id)}
      />
      <Box className="product-card-content">
        <Text.Title
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          size="small"
          className="product-card-title"
          onClick={() => redirectProductDetailPage(id)}
        >
          {title}
        </Text.Title>
        <Box className="product-card-money">
          <Text size="normal" className="product-card-price">
            {price}$
          </Text>
          <Button
            size="small"
            icon={<Cart size={20} className="product-card-icon" />}
            fullWidth
            onClick={() => handleAddToCart(id)}
            className="product-card-button"
          ></Button>
        </Box>
      </Box>
    </Box>
  );
}

export default ProductCard;
