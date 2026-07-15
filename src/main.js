import Vue from "vue";
import App from "./App";
import store from "./store"; //引入vuex
import uView from "uview-ui";
import './utils/filterTime'
import { postResquest } from "@/utils/api.js";
Vue.config.productionTip = false;
Vue.prototype.$height = uni.getWindowInfo().windowHeight;
Vue.prototype.$postResquest = postResquest
Vue.use(uView);
App.mpType = "app";
const app = new Vue({
  store,
  ...App,
});
app.$mount();
