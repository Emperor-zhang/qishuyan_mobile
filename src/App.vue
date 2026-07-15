<script>
import { mapState, mapMutations } from "vuex";
import { postResquest } from "@/utils/api.js";
export default {
  globalData: {
    route: "",
    value: "",
    open: 0,
    power: "",
    subState: "",
    openid: "",
    userid: "",
  },
  onLaunch: function (e) {
    let that = this;
    uni.hideTabBar();
    if (e.referrerInfo.extraData && e.referrerInfo.extraData.ticket) {
      uni.setStorageSync("token", e.referrerInfo.extraData.ticket);
      postResquest("mobile/auth/ssoLogin", {
        ticket: e.referrerInfo.extraData.ticket,
      }).then((res) => {
        uni.setStorageSync("cookie", res.header["Set-Cookie"]);
          postResquest("mobile/auth/info").then((ret) => {
          if (ret.data.code == 0) {
            this.$store.commit("login", {
              info: this.form,
              hasLogin: true,
              token: e.referrerInfo.extraData.ticket,
              name: ret.data.data.name,
            });
            uni.switchTab({
              url: "/pages/index/index",
            });
          } else {
            uni.showToast({
              title: "单点登录失败",
            });
          }
        });
      });
    }
  },
  onShow: function (e) {
    if (uni.getStorageSync("userInfo")) {
      this.$store.commit("login", uni.getStorageSync("userInfo"));
    }
    let scancodeFlag = this.$store.state.scancodeFlag;
    if (scancodeFlag) {
      //如果调起扫码功能 扫描后从后台切到前台
      this.$store.commit("scancode", false);
    } else {
      let userinfo = uni.getStorageSync("userInfo");
      if (userinfo.token) {
        uni.switchTab({
          url: "/pages/index/index",
        });
      }
    }
  },
  onHide: function () {},
  computed: {
    ...mapState["userinfo"],
  },
};
</script>

<style>
/*每个页面公共css */
@import "./styles/main.css";
@import "./styles/icon.css";
@import "./styles/animate.css";
@import "./styles/bass.wxss";
</style>
<style lang="scss">
@import "uview-ui/index.scss";
</style>
