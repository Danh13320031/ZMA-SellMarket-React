import { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Icon,
  List,
  Page,
  Text,
  useNavigate,
} from "zmp-ui";
import userService from "../../services/user-service";
import "./account.scss";
import { toast } from "react-toastify";

Account.propTypes = {};

function Account(props) {
  const [userData, setUserData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const getUser = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const id = userId.replaceAll('"', "");
        const res = await userService.getOne(id);
        const data = res.data;

        setUserData(data);
      } catch (err) {
        console.log(err);
      }
    };

    getUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    toast.success("Đăng xuất thành công");
    navigate("/login");
  };

  return (
    <Page className="account" id="account">
      <Box className="account-header">
        <Box className="account-header-info">
          <Avatar online size={48} src={userData.avatar ? userData.avatar : ""}>
            D
          </Avatar>
          <Text.Title className="account-header-info-name">
            {userData.fullname ? userData.fullname : "User Name"}
          </Text.Title>
          <Text className="account-header-info-email">
            <Icon icon="zi-at" className="account-header-email-icon" />
            {userData.email ? userData.email : "User email"}
          </Text>
        </Box>
        <Box className="account-header-overlay"></Box>
        <img
          src={
            userData.cover
              ? userData.cover
              : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStVn21zs1TYwIQnSkdsi2Ty0bRFxFAOK7lUNvjrfWUeZFb3bzFb1v5YogWnVlHYy3mpDw&usqp=CAU"
          }
          alt=""
          width={"100%"}
          loading="lazy"
          className="account-header-img-cover"
        />
      </Box>
      <Box className="account-body">
        <List noSpacing className="account-body-list">
          <List.Item
            prefix={
              <Button
                icon={<Icon icon="zi-call" />}
                className="account-body-list-icon"
              ></Button>
            }
            subTitle="Sô điện thoại"
            title={userData.phone ? userData.phone : "User phone"}
            className="account-body-list-item"
          />
          <List.Item
            prefix={
              <Button
                icon={<Icon icon="zi-location" />}
                className="account-body-list-icon"
              ></Button>
            }
            subTitle="Vị trí hiện tại"
            title={userData.location ? userData.location : "User location"}
            className="account-body-list-item"
          />
          {userData.password && (
            <List.Item
              prefix={
                <Button
                  icon={<Icon icon="zi-hide" />}
                  className="account-body-list-icon"
                ></Button>
              }
              subTitle="Mật khẩu"
              title="*********"
              className="account-body-list-item"
            />
          )}
        </List>
      </Box>
      <Box className="account-footer">
        <Button
          suffixIcon={<Icon icon="zi-post" />}
          fullWidth
          className="account-footer-button"
          onClick={() => navigate("/account-update")}
        >
          Chỉnh sửa thống tin
        </Button>
        <Button
          suffixIcon={<Icon icon="zi-leave" />}
          fullWidth
          className="account-footer-button"
          onClick={handleLogout}
        >
          Đăng xuat
        </Button>
      </Box>
    </Page>
  );
}

export default Account;
