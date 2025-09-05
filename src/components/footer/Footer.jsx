import { Cart2 } from "react-bootstrap-icons";
import { BottomNavigation, Icon, useNavigate } from "zmp-ui";

Footer.propTypes = {};

function Footer(props) {
  const navigate = useNavigate();

  return (
    <footer className="footer" id="footer">
      <BottomNavigation fixed>
        <BottomNavigation.Item
          key="home"
          icon={<Icon icon="zi-home" />}
          label="Trang chủ"
          onClick={() => navigate("/")}
        />
        <BottomNavigation.Item
          key="cart"
          icon={<Cart2 />}
          label="Giỏ hàng"
          onClick={() => navigate("/cart")}
        />
        <BottomNavigation.Item
          key="personal"
          icon={<Icon icon="zi-user-circle-solid" />}
          label="Tài khoản"
          onClick={() => navigate("/account")}
        />
        <BottomNavigation.Item
          key="settings"
          icon={<Icon icon="zi-setting" />}
          label="Cài đặt"
          onClick={() => navigate("/setting")}
        />
      </BottomNavigation>
    </footer>
  );
}

export default Footer;
