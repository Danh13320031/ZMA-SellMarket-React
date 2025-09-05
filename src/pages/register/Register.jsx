import { yupResolver } from "@hookform/resolvers/yup";
import SHA256 from "crypto-js/sha256";
import { StatusCodes } from "http-status-codes";
import jwtEncode from "jwt-encode";
import { useState } from "react";
import { Facebook, Google } from "react-bootstrap-icons";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
import { Box, Button, Icon, Page, Text, useNavigate } from "zmp-ui";
import InputForm from "../../components/form-control/InputForm";
import {
  emailRegex,
  strongPasswordRegex,
  vnPhoneNumberRegex,
} from "../../constants/regex";
import userService from "../../services/user-service";
import "./register.scss";

Register.propTypes = {};

const loginFormSchema = yup.object({
  fullname: yup
    .string()
    .required("Vui lòng nhập họ tên")
    .min(6, "Họ tên phải nhất 6 ký tự"),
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
  confirm: yup
    .string()
    .required("Vui lòng xác nhận mật khẩu")
    .oneOf([yup.ref("password")], "Mật khẩu không khớp"),
  phone: yup
    .string()
    .required("Vui lòng nhập số điện thoại")
    .matches(vnPhoneNumberRegex, "Số điện thoại không hợp lệ"),
});

function Register(props) {
  const [displayPassword, setDisplayPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullname: "",
      email: "",
      password: "",
      confirm: "",
      phone: "",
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
      const existEmail = userListData.find((user) => user.email === data.email);
      const existPhone = userListData.find((user) => user.phone === data.phone);

      if (existEmail) {
        toast.error("Email đã được đăng ký");
        return;
      }

      if (existPhone) {
        toast.error("Số diện thoại đã được đăng ký");
        return;
      }

      const hashPassword = SHA256(data.password).toString();
      const objectUser = {
        fullname: data.fullname,
        email: data.email,
        password: hashPassword,
        phone: data.phone,
      };
      const token = jwtEncode(objectUser, import.meta.env.VITE_JSON_TOKEN_KEY);

      const res = await userService.add({
        ...objectUser,
        token,
      });
      const userData = res.data;

      if (res.status === StatusCodes.CREATED) {
        toast.success("Đăng ký thành công");
        console.log(userData);
        navigate("/login");
      }
    } catch (err) {
      toast.error("Đăng ký thất bại");
      console.log(err);
    }
  };

  const handleSubmitError = (errors) => {
    toast.error("Đăng ký thất bại");
    console.log(errors);
  };

  return (
    <Page className="register" id="register">
      <form
        action=""
        className="register-form"
        onSubmit={handleSubmit(handleSubmitData, handleSubmitError)}
      >
        <Box className="register-form-box register-form-title">
          <Text.Title className="form-title-text">Đăng ký</Text.Title>
        </Box>

        <InputForm
          classFormType="register"
          classInput="fullname"
          title="Họ và tên"
          name="fullname"
          type="text"
          label="Họ và tên"
          placeholder="Nhập họ tên"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-user-circle" />}
        />

        <InputForm
          classFormType="register"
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
          classFormType="register"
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

        <InputForm
          classFormType="register"
          classInput="confirm"
          title="Xác nhận mật khẩu"
          name="confirm"
          type="password"
          label="Xác nhận mật khẩu"
          placeholder="Nhập lại mật khẩu"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-hide" />}
          icon2={<Icon icon="zi-unhide" />}
          displayPassword={displayPassword}
          setDisplayPassword={setDisplayPassword}
        />

        <InputForm
          classFormType="register"
          classInput="phone"
          title="Số điện thoại"
          name="phone"
          type="text"
          label="Số điện thoại"
          placeholder="Nhập số điện thoại"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-call" />}
        />

        <Box className="register-form-box form-box-redirect">
          <Text
            className="register-form-register"
            onClick={() => navigate("/login")}
          >
            Đăng nhập
          </Text>
          <Text className="register-form-forgot">Quên mật khẩu</Text>
        </Box>
        <Box className="register-form-box form-box-submit">
          <Button
            htmlType="submit"
            fullWidth
            size="large"
            className="form-submit-button"
          >
            Đăng ký
          </Button>
        </Box>
        <Box className="register-form-box form-box-social">
          <Button
            type="button"
            icon={<Facebook size={25} />}
            className="register-form-social form-social-facebook"
          ></Button>
          <Button
            type="button"
            icon={<Google size={25} />}
            className="register-form-social form-social-google"
          ></Button>
        </Box>
      </form>
    </Page>
  );
}

export default Register;
