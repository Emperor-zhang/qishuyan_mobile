import http from "./qsy-request.js";
export const getResquest = (url, params) => {
  return http.get(url, { params });
};
export const postResquest = (url, data = {}, header = "application/json;") => {
  return http({
    url: url,
    data: data,
    method: "post",
    headers: {
      "Content-Type": header,
    },
  });
};
