<template>
  <view class="content">
    <image :src="$url + 'img1.png'" mode="widthFix" />
    <image :src="$url + 'webp.png'" mode="widthFix" class="webp_img" />
    <view class="title">
      <view class="title_top">中车戚墅堰所</view>
      <view>-</view>
      <view class="title_bottom">固定资产管理</view>
    </view>
    <view class="box">
      <view class="login_tip">账号登陆</view>
      <u-form :model="form" ref="uForm">
        <u-form-item
          :class="[
            'account ',
            { 'account1 ': account1 },
            { account2: account2 },
          ]"
          prop="username"
          :border-bottom="false"
          left-icon="account"
          :left-icon-style="lefticon1"
          ><u-input
            style="fontsize: 32rpx"
            placeholder="请输入账号"
            :value="form.username"
            @input="changeUsername"
        /></u-form-item>
        <u-form-item
          :class="[
            'password ',
            { 'password1 ': password1 },
            { password2: password2 },
          ]"
          prop="password"
          :border-bottom="false"
          left-icon="lock"
          :left-icon-style="lefticon2"
          ><u-input
            type="password"
            style="fontsize: 32rpx"
            placeholder="请输入密码"
            :value="form.password"
            @input="changePassword"
        /></u-form-item>
      </u-form>
      <view class="setcheckbox">
        <u-checkbox-group>
          <u-checkbox v-model="userpass" active-color="#57a3f3"
            >记住账号密码</u-checkbox
          >
        </u-checkbox-group>
      </view>
      <view
        :class="['submit', { isclick: !flag }]"
        size="medium"
        @click="submit"
        >登录</view
      >
    </view>
    <u-mask :show="maskshow">
      <view class="loadingtext">
        <u-loading mode="flower" size="46"></u-loading>
        <span style="padding-left: 10rpx">正在登录</span>
      </view>
    </u-mask>
  </view>
</template>
<script>
import { mapState, mapMutations } from "vuex";
import { JSEncrypt } from "@/utils/jscencrypt";
import { postResquest } from "@/utils/api.js";
export default {
  components: {},
  data() {
    return {
      $url: "../../static/styles/icon/",
      account1: false,
      account2: false,
      password1: false,
      password2: false,
      userpass: false,
      form: {
        username: "",
        password: "",
      },
      maskshow: false, //正在登录遮罩层
      flag: true,
      lefticon1: {
        fontSize: "32rpx",
        color: "#ccc", // 0.#ccc  1.#fa3534  2.#008BD5
        padding: "24rpx 0rpx 0rpx 24rpx",
      },
      lefticon2: {
        fontSize: "32rpx",
        color: "#ccc", // 0.#ccc  1.#fa3534  2.#008BD5
        padding: "24rpx 0rpx 0rpx 24rpx",
      },
      rules: {
        username: [
          {
            required: true,
            message: "请输入账号",
            trigger: ["change", "blur"], //, "blur"
          },
        ],
        password: [
          {
            required: true,
            message: "请输入密码",
            trigger: ["change", "blur"], //, "blur"
          },
        ],
      },
    };
  },
  onReady() {
    this.$refs.uForm.setRules(this.rules);
    this.userpass = uni.getStorageSync("userpass");
    if (!this.userpass) {
      this.userpass = false;
      if (uni.getStorageSync("username") && uni.getStorageSync("password")) {
        uni.removeStorageSync("username");
        uni.removeStorageSync("password");
      }
    } else {
      this.form.username = uni.getStorageSync("username");
      this.form.password = uni.getStorageSync("password");
    }
  },
  onLoad() {},
  onShow() {},
  methods: {
    changePassword(e) {
      this.form.password = e;
    },
    changeUsername(e) {
      this.form.username = e;
    },
    submit() {
      if (this.flag) {
        this.flag = false;
        setTimeout(() => {
          this.flag = true; //登录按钮防抖
        }, 3000);
        if (uni.getStorageSync("cookie")) {
          uni.removeStorageSync("cookie");
        }
        this.$refs.uForm.validate((valid) => {
          if (valid) {
            let name = "";
            let word = "";
            name = this.rsaEncrypt(this.form.username);
            word = this.rsaEncrypt(this.form.password);
            this.maskshow = true;
            postResquest("mobile/auth/login", {
              username: name,
              password: word,
            })
              .then((res) => {
                if (res.data.code == 0) {
                  uni.setStorageSync("token", res.data.data.token);
                  uni.setStorageSync("cookie", res.header["Set-Cookie"]);
                  postResquest("mobile/auth/info", {})
                    .then((ret) => {
                      if (ret.data.code == 0) {
                        this.$store.commit("login", {
                          info: this.form,
                          hasLogin: true,
                          token: res.data.data.token,
                          name: ret.data.data.name,
                        });
                        if (this.userpass) {
                          uni.setStorageSync("username", this.form.username);
                          uni.setStorageSync("password", this.form.password);
                        } else {
                          if (
                            uni.getStorageSync("username") &&
                            uni.getStorageSync("password")
                          ) {
                            uni.removeStorageSync("username");
                            uni.removeStorageSync("password");
                          }
                        }
                        uni.setStorageSync("userpass", this.userpass);
                        setTimeout(() => {
                          this.maskshow = false;
                          uni.switchTab({
                            url: "/pages/index/index",
                          });
                        }, 1000);
                      } else {
                        this.maskshow = false;
                      }
                    })
                    .catch((err) => {});
                } else {
                  this.maskshow = false;
                }
              })
              .catch((err) => {
                this.maskshow = false;
                uni.showToast({
                  title: "请求失败",
                  icon: "error",
                });
                console.log(err);
              });
          } else {
            console.log("验证失败");
          }
        });
      }
    },
    // 非对称加密
    rsaEncrypt(data) {
      // 公钥,，复制前面生成的公钥
      const PUBLIC_KEY = `MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC6NQjZs1ljK5O/7RvcRp6q+Kaz
apXGLh/JQnrgwC+c8ThzCzcVsgpOjofeB0dcNtLlu5EQTNhL9uRzN4+qVyNKrDUg
yqdgxShl0h5oCzTRSaAeJikZkk/3+oIbY0d5bK5DtVVbp1cO161eStrzH/+O7FVB
h3evwGmPRY58KcIxUQIDAQAB`;
      // 使用公钥加密
      const encrypt = new JSEncrypt();
      encrypt.setPublicKey(PUBLIC_KEY);
      let result = encrypt.encrypt(data);
      return result;
    },
  },
  computed: {
    ...mapState(["hasLogin"]),
  },
  watch: {
    "form.username"(newVal, oldVal) {
      if (newVal) {
        this.account2 = true;
        this.lefticon1.color = "#008BD5";
      }
      if (!newVal && oldVal) {
        //本来有值，都删除的情况
        this.account2 = false;
        this.account1 = true;
        this.lefticon1.color = "#fa3534";
      }
    },
    "form.password"(newVal, oldVal) {
      if (newVal) {
        this.password2 = true;
        this.lefticon2.color = "#008BD5";
      }
      if (!newVal && oldVal) {
        //本来有值，都删除的情况
        this.password2 = false;
        this.password1 = true;
        this.lefticon2.color = "#fa3534";
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: auto;
  .webp_img {
    position: absolute;
    top: 100rpx;
    left: auto;
    right: 0;
    width: 242rpx;
  }
  .title {
    font-size: 36rpx;
    color: #fff;
    position: absolute;
    display: flex;
    align-items: center;
    top: 170rpx;
    left: 66rpx;
    .title_top {
    }
    .title_bottom {
      color: #f5f5f5;
    }
  }
  .box {
    position: absolute;
    width: 690rpx;
    height: 690rpx;
    padding: 34rpx;
    top: 292rpx;
    left: 30rpx;
    background-color: #fff;
    .login_tip {
      font-size: 36rpx;
      color: #008bd5;
      padding-bottom: 20rpx;
    }
    .submit {
      position: absolute;
      top: 486rpx;
      left: 161rpx;
      width: 368rpx;
      height: 80rpx;
      background-color: #008bd5;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40rpx;
      color: #fff;
      border-radius: 8rpx;
      letter-spacing: 10rpx;
    }
    .isclick {
      background-color: #006aa3;
    }
  }
  .loadingtext {
    height: 100%;
    color: #d4d4d4;
    font-size: 38rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .setcheckbox {
    position: absolute;
    top: 400rpx;
  }
}
</style>
<style lang="scss">
.box {
  .u-form-item--right__content__slot {
    padding-right: 24rpx;
  }
}
.account {
  height: 150rpx;
  position: absolute;
  width: 624rpx;
  top: 102rpx;
}
.account .u-form-item__body {
  border: 1px solid #ccc;
  height: 88rpx;
}
.account1 .u-form-item__body {
  border: 1px solid #fa3534;
  height: 88rpx;
}
.account2 .u-form-item__body {
  border: 1px solid #008bd5;
  height: 88rpx;
}
.password {
  height: 150rpx;
  position: absolute;
  width: 624rpx;
  top: 254rpx;
}
.password .u-form-item__body {
  border: 1px solid #ccc;
  height: 88rpx;
}
.password1 .u-form-item__body {
  border: 1px solid #fa3534;
  height: 88rpx;
}
.password2 .u-form-item__body {
  border: 1px solid #008bd5;
  height: 88rpx;
}
</style>
