import axiosClient from "./axios-client";
import queryString from "query-string";

const productService = {
  getAll(paramObj) {
    const params = queryString.stringify(paramObj);
    console.log(params);

    const url = `/products/?${params}`;
    return axiosClient.get(url);
  },

  getOne(id) {
    const url = `/products/${id}`;
    return axiosClient.get(url);
  },

  add(data) {
    const url = "/products";
    return axiosClient.post(url, data);
  },

  update(data) {
    const url = `/products/${data.id}`;
    return axiosClient.patch(url, data);
  },

  remove(id) {
    const url = `/products/${id}`;
    return axiosClient.delete(url);
  },
};

export default productService;
