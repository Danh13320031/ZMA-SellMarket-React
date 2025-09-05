import axiosClient from "./axios-client";

const userService = {
  getAll() {
    const url = "/users";
    return axiosClient.get(url);
  },
  getOne(id) {
    const url = `/users/${id}`;
    return axiosClient.get(url);
  },
  add(data) {
    const url = "/users";
    return axiosClient.post(url, data);
  },
  update(data) {
    const url = `/users/${data.id}`;
    return axiosClient.patch(url, data);
  },
  remove(id) {
    const url = `/users/${id}`;
    return axiosClient.delete(url);
  },
};

export default userService;
