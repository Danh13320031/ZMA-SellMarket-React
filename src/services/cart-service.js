import axiosClient from "./axios-client";

const cartService = {
  getAll() {
    const url = "/carts";
    return axiosClient.get(url);
  },
  getOne(id) {
    const url = `/carts/${id}`;
    return axiosClient.get(url);
  },
  add(data) {
    const url = "/carts";
    return axiosClient.post(url, data);
  },
  update(data) {
    const url = `/carts/${data.id}`;
    return axiosClient.patch(url, data);
  },
  remove(id) {
    const url = `/carts/${id}`;
    return axiosClient.delete(url);
  },
};

export default cartService;
