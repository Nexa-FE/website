import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

// interceptors
axios.interceptors.response.use((response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const config = error.config as AxiosRequestConfig & { retryCount?: number };

    if (error.response?.status === 502 && !config.retryCount) {
      config.retryCount = 1;
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return axios(config);
    }

    return Promise.reject(error);
  }
);

axios.interceptors.request.use((config) => {
  config.headers["Content-Type"] = "application/json";
  config.timeout = 30000;
  // 线上 Nginx 挂在 /nexaideas/website；本地 next dev 无此前缀
  config.baseURL =
    process.env.NODE_ENV === "production" ? "/nexaideas/website" : "";
  return config;
}, (error) => {
  return Promise.reject(error);
});

export interface GetAxiosParams {
  url: string,
  params?: any,
  headers?: any,
}

export interface PostAxiosParams {
  url: string,
  data?: any,
  headers?: any,
}

export const getAxios = async ({ url, params = {}, headers = {} }: GetAxiosParams) => {
  return new Promise((resolve, reject) => {
    axios.get(url, {
      params,
      headers,
    }).then(res => {
      resolve(res.data);
    }).catch(err => {
      reject(err.response?.data || '');
    });
  }) as Promise<any>
}

export const postAxios = async({ url, data = {}, headers = {} }: PostAxiosParams) => {
  return new Promise((resolve, reject) => {
    axios({
      url,
      method: "post",
      data,
      headers
    })
    .then(res => {
      resolve(res.data);
    })
    .catch(error => {
      console.error(`POST request to ${url} failed:`, error.response || error);
      reject(error.response?.data || 'An error occurred during the request.');
    });
  });
};

export default axios;
