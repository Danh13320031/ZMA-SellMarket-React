import PropTypes from "prop-types";
import { Cart2 } from "react-bootstrap-icons";
import { Box, Button, Icon, List, useNavigate } from "zmp-ui";

Sidebar.propTypes = {
  displaySidebar: PropTypes.bool,
  handleDisplaySidebar: PropTypes.func.isRequired,
};

function Sidebar(props) {
  const { displaySidebar = false, handleDisplaySidebar = null } = props;
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    handleDisplaySidebar(false);
  };

  return (
    <Box className={displaySidebar ? "sidebar active" : "sidebar"} id="sidebar">
      <Box
        className={
          displaySidebar ? "sidebar-overlay active" : "sidebar-overlay"
        }
        onClick={() => handleDisplaySidebar(false)}
      ></Box>
      <Button
        icon={<Icon icon="zi-close" />}
        className={
          displaySidebar
            ? "sidebar-button sidebar-close active"
            : "sidebar-button sidebar-close"
        }
        onClick={() => handleDisplaySidebar(false)}
      ></Button>
      <Box className={displaySidebar ? "sidebar-menu active" : "sidebar-menu"}>
        <List className="sidebar-menu-list">
          <List.Item
            prefix={
              <Button
                icon={<Icon icon="zi-home" />}
                className="sidebar-button"
              ></Button>
            }
            subTitle="Home page"
            suffix={<Icon icon="zi-chevron-right" />}
            title="Trang chủ"
            className="sidebar-menu-item"
            onClick={() => handleNavigate("/")}
          />
          <List.Item
            prefix={
              <Button
                icon={<Cart2 size={22} />}
                className="sidebar-button"
              ></Button>
            }
            subTitle="Cart page"
            title="Giỏ hàng"
            suffix={<Icon icon="zi-chevron-right" />}
            className="sidebar-menu-item"
            onClick={() => handleNavigate("/cart")}
          />
          <List.Item
            prefix={
              <Button
                icon={<Icon icon="zi-user-circle-solid" />}
                className="sidebar-button"
              ></Button>
            }
            subTitle="My account page"
            title="Tài khoản"
            suffix={<Icon icon="zi-chevron-right" />}
            className="sidebar-menu-item"
            onClick={() => handleNavigate("/account")}
          />
          <List.Item
            prefix={
              <Button
                icon={<Icon icon="zi-setting" />}
                className="sidebar-button"
              ></Button>
            }
            subTitle="Setting page"
            title="Cài đặt"
            suffix={<Icon icon="zi-chevron-right" />}
            className="sidebar-menu-item"
            onClick={() => handleNavigate("/setting")}
          />
        </List>
        <Box className="sidebar-menu-footer">
          <Button
            fullWidth
            className="sidebar-menu-footer-button sidebar-menu-footer-login"
            onClick={() => handleNavigate("/login")}
          >
            Đăng nhập
          </Button>
          <Button
            fullWidth
            className="sidebar-menu-footer-button sidebar-menu-footer-register"
            onClick={() => handleNavigate("/register")}
          >
            Đăng ký
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default Sidebar;
