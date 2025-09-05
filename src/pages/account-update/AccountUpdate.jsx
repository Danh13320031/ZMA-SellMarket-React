import { yupResolver } from "@hookform/resolvers/yup";
import { HttpStatusCode } from "axios";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
import { Avatar, Box, Button, Icon, Page, Text, useNavigate } from "zmp-ui";
import InputForm from "../../components/form-control/InputForm";
import { emailRegex, vnPhoneNumberRegex } from "../../constants/regex";
import userService from "../../services/user-service";
import "./account-update.scss";

AccountUpdate.propTypes = {};

const loginFormSchema = yup.object({
  fullname: yup
    .string()
    .required("Vui lòng nhập họ tên")
    .min(6, "Họ tên phải nhất 6 ký tự"),
  email: yup
    .string()
    .required("Vui lòng nhập email")
    .matches(emailRegex, "Email không đúng định dạng"),
  location: yup.string().max(100, "Địa chỉ hiện tại tối đa 150 ký tự"),
  avatar: yup.string(),
  cover: yup.string(),
  phone: yup
    .string()
    .required("Vui lòng nhập số điện thoại")
    .matches(vnPhoneNumberRegex, "Số điện thoại không hợp lệ"),
});

function AccountUpdate(props) {
  const [userData, setUserData] = useState({});
  const avatarRef = useRef(null);
  const coverRef = useRef(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      fullname: userData.fullname ? userData.fullname : "",
      email: userData.email ? userData.email : "",
      location: userData.location ? userData.location : "",
      avatar: userData.avatar ? userData.avatar : "",
      cover: userData.cover ? userData.cover : "",
      phone: userData.phone ? userData.phone : "",
    },
    mode: {
      onChange: true,
      onSubmit: true,
    },
    resolver: yupResolver(loginFormSchema),
  });

  useEffect(() => {
    const getUser = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const id = userId.replaceAll('"', "");
        const res = await userService.getOne(id);
        const data = res.data;

        setUserData(data);

        reset({
          fullname: data.fullname ? data.fullname : "",
          email: data.email ? data.email : "",
          avatar: data.avatar ? data.avatar : "",
          cover: data.cover ? data.cover : "",
          location: data.location ? data.location : "",
          phone: data.phone ? data.phone : "",
        });
      } catch (err) {
        console.log(err);
      }
    };

    getUser();
  }, [reset]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      avatarRef.current.src = URL.createObjectURL(file);
    }
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      coverRef.current.src = URL.createObjectURL(file);
    }
  };

  const handleSubmitData = async (data) => {
    try {
      const userDataList = await userService.getAll();
      const existEmail = userDataList.data.find(
        (user) => user.email === data.email
      );
      const existPhone = userDataList.data.find(
        (user) => user.phone === data.phone
      );

      if (existEmail && existEmail.id !== userData.id) {
        toast.error("Email đã được đăng ký");
        return;
      }
      if (existPhone && existPhone.id !== userData.id) {
        toast.error("Số điện thoại đã đăng ký");
        return;
      }

      if (data.avatar) {
        data.avatar = avatarRef.current.src.replace("public\\", "");
      }
      if (data.cover) {
        data.cover = coverRef.current.src.replace("public\\", "");
      }

      const userId = localStorage.getItem("userId");
      const id = userId.replaceAll('"', "");
      const res = await userService.update({
        ...data,
        id: id,
      });

      if (res.status === HttpStatusCode.Ok) {
        toast.success("Cập nhật thành công");
        navigate("/account");
      }
    } catch (err) {
      toast.error("Cập nhật thất bại");
      console.log(err);
    }
  };

  const handleSubmitError = (errors) => {
    toast.error("Cập nhật thất bại");
    console.log(errors);
  };

  return (
    <Page className="account-update" id="account-update">
      <form
        action=""
        className="account-form"
        onSubmit={handleSubmit(handleSubmitData, handleSubmitError)}
      >
        <Box className="account-form-box account-form-title">
          <Text.Title className="form-title-text">
            Cập nhật thống tin
          </Text.Title>
        </Box>

        <InputForm
          classFormType="account"
          classInput="fullname"
          title="Họ và tên"
          name="fullname"
          type="text"
          defaultValues={userData.fullname ? userData.fullname : ""}
          label="Họ và tên"
          placeholder="Nhập họ tên"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-user-circle" />}
        />

        <InputForm
          classFormType="account"
          classInput="email"
          title="Địa chi email"
          name="email"
          type="text"
          defaultValues={userData.email ? userData.email : ""}
          label="Địa chi email"
          placeholder="Nhập địa chi email"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-user" />}
        />

        <InputForm
          classFormType="account"
          classInput="location"
          title="Địa chỉ hiện tại"
          name="location"
          type="text"
          defaultValues={userData.location ? userData.location : ""}
          label="Địa chi hiện tại"
          placeholder="Nhập địa chi hiện tại"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-location" />}
        />

        <Box className="account-form-box account-form-avatar-review">
          <Box className="account-form-avatar-review-box">
            <img
              src={
                userData.avatar
                  ? userData.avatar
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStVn21zs1TYwIQnSkdsi2Ty0bRFxFAOK7lUNvjrfWUeZFb3bzFb1v5YogWnVlHYy3mpDw&usqp=CAU"
              }
              alt="avatar image"
              width={"100%"}
              className="account-form-avatar"
              ref={avatarRef}
            />
          </Box>
          <Text.Title className="form-title-text">Ảnh đại diện</Text.Title>
        </Box>

        <InputForm
          classFormType="account"
          classInput="avatar"
          title="Ảnh đại diện"
          name="avatar"
          accept="image/*"
          type="file"
          label="Ảnh đại diện"
          placeholder="Chọn ảnh đại diện"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-add-photo" />}
          onChange={(e) => handleAvatarChange(e)}
        />

        <Box className="account-form-box account-form-cover-review">
          <Box className="account-form-cover-review-box">
            <img
              src={
                userData.cover
                  ? userData.cover
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStVn21zs1TYwIQnSkdsi2Ty0bRFxFAOK7lUNvjrfWUeZFb3bzFb1v5YogWnVlHYy3mpDw&usqp=CAU"
              }
              alt="cover image"
              width={"100%"}
              className="account-form-cover"
              ref={coverRef}
            />
          </Box>
          <Text.Title className="form-title-text">Ảnh nền</Text.Title>
        </Box>

        <InputForm
          classFormType="account"
          classInput="cover"
          title="Ảnh nền"
          name="cover"
          accept="image/*"
          type="file"
          label="Ảnh nền"
          placeholder="Chọn ảnh nền"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-add-photo" />}
          onChange={(e) => handleCoverChange(e)}
        />

        <InputForm
          classFormType="account"
          classInput="phone"
          title="Số điện thoại"
          name="phone"
          type="text"
          defaultValues={userData.phone ? userData.phone : ""}
          label="Số điện thoại"
          placeholder="Nhập số điện thoại"
          register={register}
          errors={errors}
          icon1={<Icon icon="zi-call" />}
        />

        <Box className="account-form-box form-box-submit">
          <Button
            htmlType="submit"
            fullWidth
            size="large"
            className="form-submit-button"
          >
            Cập nhật
          </Button>
        </Box>
      </form>
    </Page>
  );
}

export default AccountUpdate;
