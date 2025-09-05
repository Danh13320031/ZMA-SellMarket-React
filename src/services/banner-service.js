import axiosClient from "./axios-client";

const bannerService = {
  getAll() {
    const url = "/banners";
    return axiosClient.get(url);
  },
  getOne(id) {
    const url = `/banners/${id}`;
    return axiosClient.get(url);
  },
  add(data) {
    const url = "/banners";
    return axiosClient.post(url, data);
  },
  update(data) {
    const url = `/banners/${data.id}`;
    return axiosClient.patch(url, data);
  },
  remove(id) {
    const url = `/banners/${id}`;
    return axiosClient.delete(url);
  },
};

export default bannerService;
