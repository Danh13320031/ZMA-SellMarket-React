import PropTypes from "prop-types";
import { useRef } from "react";
import { Dash, Plus } from "react-bootstrap-icons";
import { Box, Button, Icon, Text, useNavigate } from "zmp-ui";

ProductCartItem.propTypes = {
  item: PropTypes.object,
  deleteProductCart: PropTypes.func,
  handleQuantityProduct: PropTypes.func,
};

function ProductCartItem(props) {
  const {
    item = null,
    deleteProductCart = null,
    handleQuantityProduct = null,
  } = props;
  const quantityProductCartRef = useRef(0);
  const navigate = useNavigate();

  return (
    <li className="cart-box-list-item">
      <Box className="cart-box-list-content">
        <Box className="cart-box-list-thumbnail">
          <img
            src={item.thumbnail}
            alt={item.title}
            width={"50px"}
            loading="lazy"
            onClick={() => navigate(`/products/${item.product_id}`)}
          />
        </Box>

        <Box className="cart-box-list-text">
          <Box className="cart-box-list-info">
            <Text.Title
              className="cart-box-list-title"
              onClick={() => navigate(`/products/${item.product_id}`)}
            >
              {Number.parseFloat(item.price * item.quantity).toFixed(2)}$
            </Text.Title>
            <Text
              className="cart-box-list-subtitle"
              onClick={() => navigate(`/products/${item.product_id}`)}
            >
              {item.title}
            </Text>
          </Box>
          <Button
            icon={<Icon icon="zi-delete" />}
            className="cart-box-list-icon icon-delete"
            onClick={() => deleteProductCart(item.cart_id)}
          ></Button>
        </Box>
      </Box>

      <Box className="cart-box-list-quantity">
        <Button
          icon={<Dash size={25} className="cart-box-quantity-icon icon-sub" />}
          className="cart-box-quantity-button button-sub"
          onClick={() =>
            handleQuantityProduct(
              item.cart_id,
              item.product_id,
              Number.parseInt(quantityProductCartRef.current.value) - 1
            )
          }
        ></Button>
        <input
          type="text"
          value={item.quantity}
          className="cart-box-quantity-input"
          ref={quantityProductCartRef}
        />
        <Button
          icon={<Plus size={25} className="cart-box-quantity-icon icon-add" />}
          className="cart-box-quantity-button button-add"
          onClick={() =>
            handleQuantityProduct(
              item.cart_id,
              item.product_id,
              Number.parseInt(quantityProductCartRef.current.value) + 1
            )
          }
        ></Button>
      </Box>
    </li>
  );
}

export default ProductCartItem;
