import { useEffect, useState } from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { toast } from "react-toastify";
import { Box, Button, Icon, Page, Text, useNavigate } from "zmp-ui";
import cartService from "../../services/cart-service";
import productService from "../../services/product-service";
import "./cart.scss";
import ProductCartItem from "./components/ProductCartItem";

Cart.propTypes = {};

function Cart(props) {
  const navigate = useNavigate();
  const [loadding, setLoading] = useState(false);
  const [cartList, setCartList] = useState([]);
  const [cartTotalPrice, setCartTotalPrice] = useState(0);
  const [cartId, setCartId] = useState("");
  const [quantityProduct, setQuantityProduct] = useState(0);

  useEffect(() => {
    const getCartList = async () => {
      {
        try {
          setLoading(true);
          const res = await cartService.getAll();
          const data = res.data;

          // Get cart list
          let dataCartList = [];
          for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < data[i].products.length; j++) {
              const product = await productService.getOne(
                data[i].products[j].product_id
              );
              product.data.cart_id = data[i].id;
              product.data.quantity = data[i].products[j].quantity;
              product.data.product_id = data[i].products[j].product_id;
              dataCartList.push(product.data);
            }
          }
          setCartList(dataCartList);

          // Calculate total
          let total = 0;
          for (let i = 0; i < dataCartList.length; i++) {
            total += dataCartList[i].price * dataCartList[i].quantity;
          }
          setCartTotalPrice(total);
        } catch (err) {
          console.log(err);
        } finally {
          setLoading(false);
        }
      }
    };

    getCartList();
  }, [cartId, quantityProduct]);

  const deleteProductCart = async (id) => {
    try {
      const res = await cartService.remove(id);
      const data = res.data;
      setCartId(data.id);
      toast.success("Xóa sản phẩm thành công");
    } catch (err) {
      toast.error("Xóa sản phẩm thất bại");
      console.log(err);
    }
  };

  const handleQuantityProduct = async (id, product_id, quantity) => {
    try {
      if (quantity < 1) {
        const res = await cartService.remove(id);
        const data = res.data;
        setCartId(data.id);
        toast.success("Xóa sản phẩm thành công");
        return;
      } else {
        const res = await cartService.update({
          id: id,
          user_id: 1,
          products: [
            {
              product_id: product_id,
              quantity: quantity,
            },
          ],
        });
        const data = res.data;
        setQuantityProduct(quantity);
        console.log(data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Page className="cart" id="cart">
      <Box className="cart-box">
        {cartList.length === 0 && (
          <Box className="cart-box-empty">
            <Text className="cart-box-empty-text">Giỏ hàng trống</Text>
            <Button
              suffixIcon={<Icon icon="zi-arrow-right" />}
              className="cart-box-empty-button"
              onClick={() => navigate("/")}
            >
              Mua ngay
            </Button>
          </Box>
        )}

        <Box className="cart-box-list">
          {loadding ? (
            <SkeletonTheme
              baseColor="var(--skeleton-base-color)"
              highlightColor="var(--skeleton-highlight-color)"
              height={150}
            >
              <ul className="cart-box-list-skeleton">
                {cartList.map((item) => (
                  <Skeleton key={item.cart_id} count={cartList.length} />
                ))}
              </ul>
            </SkeletonTheme>
          ) : (
            <ul className="cart-box-list-box">
              {cartList.map((item) => (
                <ProductCartItem
                  key={item.cart_id}
                  item={item}
                  deleteProductCart={(id) => deleteProductCart(id)}
                  handleQuantityProduct={(id, product_id, quantity) =>
                    handleQuantityProduct(id, product_id, quantity)
                  }
                />
              ))}
            </ul>
          )}
        </Box>

        {cartList.length !== 0 && (
          <Box className="cart-box-checkout">
            <Box className="cart-box-checkout-total">
              <Text className="cart-box-checkout-text">Tổng tiền:</Text>
              <Text.Title className="cart-box-checkout-price">
                {Number.parseFloat(cartTotalPrice).toFixed(2)}$
              </Text.Title>
            </Box>
            <Button fullWidth className="cart-box-checkout-button">
              Thanh Toán
            </Button>
          </Box>
        )}
      </Box>
    </Page>
  );
}

export default Cart;
