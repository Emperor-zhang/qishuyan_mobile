<template>
  <view class="content">
    <image :src="$url + 'query-info-img1.png'" mode="widthFix" class="topimg" />
    <view class="mine_info">
      <image class="mine_avatar" :src="$url + 'logo.png'" mode="widthFix" />
      <view class="mine_name">{{ userName }}</view>
    </view>
    <scroll-view scroll-y :style="'height:' + scrollviewHeight + 'px'">
      <block v-for="(item, index) in list" :key="item.name">
        <view
          :class="'mine_list item' + index"
          @click="jumpto(item.name, index)"
        >
          <view class="list_item_text">{{ item.name }}</view>
          <u-icon name="arrow-right" color="#ccc" size="28"></u-icon>
        </view>
      </block>
    </scroll-view>
    <view class="dropout" @click="dropout"> 退出 </view>
    <!-- <u-modal
      v-model="modalshow"
      :content="content"
      show-cancel-button
      confirm-color="#008BD5"
      @cancel="cancel"
    >
      <view slot="confirm-button" @click="confirm">确认</view>
    </u-modal> -->
    <view class="modalBox" v-if="modalshow">
      <view class="modal">
        <view class="tip">提示</view>
        <view class="content"> 是否退出登录 </view>
        <view class="modalBnt">
          <u-button type="warning" text="取消" @click.stop="cancel"
            >取消</u-button
          >
          <u-button
            type="primary"
            :disabled="disabled"
            text="确定"
            @click.stop="confirm"
            >确定</u-button
          >
        </view>
      </view>
    </view>
    <u-mask :show="maskshow">
      <view class="loadingtext">
        <u-loading mode="flower" size="46"></u-loading>
        <span style="padding-left: 10rpx">正在退出</span>
      </view>
    </u-mask>
  </view>
</template>

<script>
import { postResquest } from "@/utils/api.js";
export default {
  data() {
    return {
      title: "Hello",
      $url: "../../static/styles/icon/",
      userName: "",
      scrollviewHeight: 0,
      disabled: false,
      modalshow: false,
      maskshow: false,
      list: [{ name: "盘点记录" }, { name: "借还记录" }], //, { name: "维修记录" }
    };
  },
  onLoad() {
    let query = uni.createSelectorQuery().in(this);
    // let query2 = uni.createSelectorQuery().in(this);
    query
      .select(".topimg")
      .boundingClientRect((data) => {
        this.scrollviewHeight =
          uni.getWindowInfo().windowHeight -
          (uni.getWindowInfo().windowWidth * 336) / 1125 -
          8 -
          uni.getWindowInfo().screenTop;
      })
      .exec();
  },
  onShow() {
    this.userName = this.$store.state.name;
  },
  methods: {
    jumpto(name, i) {
      let url = "";
      if (name == "盘点记录") {
        url = "/page_check/pages/checkrecord/index";
      } else if (name == "借还记录") {
        url = "/page_check/pages/circulatecord/index";
      }
      if (url) {
        uni.navigateTo({
          url: url,
          animationType: "pop-in",
          animationDuration: 1500,
        });
      } else {
        uni.showToast({
          title: "此功能暂未开放",
          mask: true,
          icon: "error",
        });
      }
    },
    // 退出
    dropout() {
      this.modalshow = true;
    },
    // 确定退出
    confirm() {
      this.disabled = true;
      this.maskshow = true;
      this.modalshow = false;
      setTimeout(() => {
        this.disabled = false;
      }, 3000);
      postResquest("mobile/auth/logout")
        .then((res) => {
          if (res.data.code == 0) {
            this.$store.commit("logout");
            setTimeout(() => {
              this.maskshow = false;
              uni.reLaunch({
                url: "/pages/login/index",
              });
            }, 1000);
          }
        })
        .catch((err) => {
          this.maskshow = false;
          uni.showToast({
            title: "退出请求失败",
            icon: "error",
          });
        });
    },
    // 取消退出
    cancel() {
      this.modalshow = false;
    },
  },
};
</script>

<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: 100%;
  .topimg {
    margin-bottom: 8px;
  }
  .mine_info {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    padding: 0 40rpx;
    position: absolute;
    top: 70rpx;
    .mine_avatar {
      width: 96rpx;
      height: 96rpx;
      border-radius: 100rpx;
    }
    .mine_name {
      color: #fff;
      margin-left: 36rpx;
      font-size: 36rpx;
    }
  }
  .mine_list {
    width: 100%;
    height: 112rpx;
    background-color: #fff;
    margin-bottom: 16rpx;
    padding: 0 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 32rpx;
    color: rgba(0, 0, 0, 0.9);
  }
  .dropout {
    width: 368rpx;
    height: 80rpx;
    margin-left: 192rpx;
    letter-spacing: 12rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f2f2f2;
    border-radius: 8rpx;
    font-size: 32rpx;
    color: #008bd5;
    position: absolute;
    bottom: 0;
  }
  .modalBox {
    position: absolute;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.5s linear both;
    .modal {
      border-radius: 20rpx;
      width: 70vw;
      height: 30vh;
      background-color: #fff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-around;
      .tip {
        font-size: 30rpx;
        color: #fab752;
        padding: 20rpx 20rpx 0rpx;
      }
      .content {
        font-size: 34rpx;
        color: #000;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .modalBnt {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-around;
        padding: 0 20rpx 20rpx;
      }
    }
  }
  .dropout:active {
    background-color: #b4c4cc;
  }
  .loadingtext {
    height: 100%;
    color: #d4d4d4;
    font-size: 38rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
