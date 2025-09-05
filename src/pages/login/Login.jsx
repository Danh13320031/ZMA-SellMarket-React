import { yupResolver } from "@hookform/resolvers/yup";
import SHA256 from "crypto-js/sha256";
import { useState } from "react";
import { Facebook, Google } from "react-bootstrap-icons";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
import { Box, Button, Icon, Page, Text, useNavigate } from "zmp-ui";
import InputForm from "../../components/form-control/InputForm";
import { emailRegex, strongPasswordRegex } from "../../constants/regex";
import userService from "../../services/user-service";
import "./login.scss";

Login.propTypes = {};

const loginFormSchema = yup.object({
  email: yup
    .string()
    .required("Vui lòng nhập email")
    .matches(emailRegex, "Email không đúng định dạng"),
  password: yup
    .string()
    .required("Vui lòng nhập mật khẩu")
    .matches(
      strongPasswordRegex,
      "Mật khẩu phải bao gồm cả chữ hoa, chữ thường, số, ký tự đặc biệt và ít nhất 8 ký tự"
    ),
});

function Login(props) {
  const [displayPassword, setDisplayPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: {
      onChange: true,
      onSubmit: true,
    },
    resolver: yupResolver(loginFormSchema),
  });

  const handleSubmitData = async (data) => {
    try {
      const userList = await userService.getAll();
      const userListData = userList.data;
      const user = userListData.find((user) => user.email === data.email);

      if (!user) {
        toast.error("Email chưa được đăng ký");
        return;
      }

      const res = await userService.getOne(user.id);
      const userData = res.data;

      if (data.email !== userData.email) {
        toast.error("Email không đúng hoặc chưa đăng ký");
        return;
      }

      const hashPassword = SHA256(data.password).toString();

      if (hashPassword !== userData.password) {
        toast.error("Mật khẩu không đúng");
        return;
      }

      localStorage.setItem("token", userData.token);
      localStorage.setItem("userId", JSON.stringify(userData.id));
      toast.success("Đăng nhập thành công");
      navigate("/");
    } catch (err) {
      console.log(err);
      toast.error("Đăng nhập thất bại");
    }
  };

  const handleSubmitError = (errors) => {
    toast.error("Đăng nhập thất bại");
    console.log(errors);
  };

  return (
    <Page className="login" id="login">
      <form
        action=""
        className="login-form"
        onSubmit={handleSubmit(handleSubmitData, handleSubmitError)}
      >
        <Box className="login-form-box login-form-title">
          <Text.Title className="form-title-text">Đăng nhập</Text.Title>
        </Box>

        <InputForm
          classFormType="login"
          classInput="email"
          title="Địa chi email"
          name="email"
          type="text"
          label="Địa chi email"
          placeholder="Nhập địa chi email"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-user" />}
        />

        <InputForm
          classFormType="login"
          classInput="password"
          title="Mật khẩu"
          name="password"
          type="password"
          label="Mật khẩu"
          placeholder="Nhập mật khẩu"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-hide" />}
          icon2={<Icon icon="zi-unhide" />}
          displayPassword={displayPassword}
          setDisplayPassword={setDisplayPassword}
        />

        <Box className="login-form-box form-box-redirect">
          <Text
            className="login-form-register"
            onClick={() => navigate("/register")}
          >
            Đăng ký
          </Text>
          <Text
            className="login-form-forgot"
            onClick={() => navigate("/forgotpass")}
          >
            Quên mật khẩu
          </Text>
        </Box>
        <Box className="login-form-box form-box-submit">
          <Button
            htmlType="submit"
            fullWidth
            size="large"
            className="form-submit-button"
          >
            Đăng nhập
          </Button>
        </Box>
        <Box className="login-form-box form-box-social">
          <Button
            type="button"
            icon={<Facebook size={25} />}
            className="login-form-social form-social-facebook"
          ></Button>
          <Button
            type="button"
            icon={<Google size={25} />}
            className="login-form-social form-social-google"
          ></Button>
        </Box>
      </form>
    </Page>
  );
}

export default Login;
