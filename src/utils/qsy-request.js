import axios from "axios";
import URL from "/config/url.js"
const http = axios.create({
  baseURL: URL,
  timeout: 50000,
});
http.interceptors.request.use(
  (config) => {
    if(!config.headers["Content-Type"]){
      config.headers["Content-Type"] = "application/json";
    }
    try {
      let token = uni.getStorageSync("token");
      let cookie = uni.getStorageSync("cookie");
      if (token) {
        // 判断是否存在token，如果存在的话，则每个http header都加上token
        config.headers.token = token; //Authorization是登录接口返回
      }
      if (cookie) {
        config.headers.cookie = cookie;
      }
      return config;
    } catch (e) {
      uni.showToast({
        title: "发生错误,请稍后重试",
        position: "center",
        icon: "none",
        duration: 2000,
      });
    }
  },
  (err) => {
    return Promise.reject(err);
  }
);
// http response 拦截器
http.interceptors.response.use(
  (response) => {
    // console.log('response',response);
    // console.group("全局响应拦截");
    // console.log("response",response);
    // console.groupEnd();
    //拦截响应，做统一处理

    if (response.data.code != 0) {
      if (response.data.code == 1) {
        uni.reLaunch({
          url: "/pages/login/index",
        });
        uni.clearStorage();
        uni.showToast({
          title: "未登录或登录过期",
          icon: "none",
          duration: 3000,
        });
      } else {
        uni.showToast({
          title: response.data.msg,
          icon: "none",
          duration: 2000,
          mask: true,
        });
      }
      // if (process.env.NODE_ENV === 'development') {
      //     console.error(response.data.msg)
      // }
    }
    return response;
  },
  //接口错误状态处理，也就是说无响应时的处理
  (error) => {
    
    const {
      response: {
        status,
        errMsg: statusText,
        data: { message },
      },
    } = error;
    const token = uni.getStorageSync("token");
    if (status == 401 && token) {
      // 登录过期处理
      uni.clearStorageSync();
      uni.showToast({
        title: "登录已过期，请重新登录",
        icon: "none",
        duration: 2000,
      });
    } else {
      uni.showToast({
        title: `请求错误，请稍后重试`,
        position: "center",
        icon: "none",
        duration: 2000,
      });
      console.error(`请求错误${status || ""}:${statusText || message || ""}`);
    }
    return Promise.reject(error); // 返回接口返回的错误信息
  }
);
//真机获取
axios.defaults.adapter = function (config) {
  return new Promise((resolve, reject) => {
    var settle = require("axios/lib/core/settle");
    var buildURL = require("axios/lib/helpers/buildURL");
    var buildFullPath = require("axios/lib/core/buildFullPath");
    let fullurl = buildFullPath(config.baseURL, config.url);
    uni.request({
      method: config.method.toUpperCase(),
      url: buildURL(fullurl, config.params, config.paramsSerializer),
      header: config.headers,
      data: config.data,
      dataType: config.dataType,
      responseType: config.responseType,
      sslVerify: config.sslVerify !== undefined ? config.sslVerify : true,
      complete: function complete(response) {
        if(response.errMsg && response.errMsg == 'request:fail timeout'){
          uni.showToast({
            title:"请求超时",
            icon:"error",
            mask:true
          })
        }
        response = {
          data: response.data,
          status: response.statusCode,
          errMsg: response.errMsg,
          header: response.header,
          config: config,
        };

        settle(resolve, reject, response);
      },
    });
  });
};
export default http;