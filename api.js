import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    const message =
      error.response?.data?.message || error.message || '接口请求失败';

    return Promise.reject(new Error(message));
  },
);

export const get = (url, params = {}, config = {}) => {
  return apiClient.get(url, {params, ...config});
};

export const post = (url, data = {}, config = {}) => {
  return apiClient.post(url, data, config);
};

export const put = (url, data = {}, config = {}) => {
  return apiClient.put(url, data, config);
};

export const del = (url, config = {}) => {
  return apiClient.delete(url, config);
};

export default apiClient;
