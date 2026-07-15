<template>
  <view class="content">
    <image :src="$url + 'img1.png'" mode="widthFix" />
    <image
      :src="$url + 'img2.png'"
      mode="widthFix"
      class="animate1 main_img2"
    />
    <view class="main_top_large_text">快捷、便利资产管理</view>
    <view class="main_top_small_text">搜索、扫码双通道查询</view>
    <!-- 中部方框 -->
    <view class="main_middle">
      <image :src="$url + 'middleh.png'" mode="widthFix" class="middleh" />
      <image :src="$url + 'middles.png'" mode="widthFix" class="middles" />
      <view class="main_middle_item middle_item1" @click="navigator('m1')">
        <image :src="$url + 'middle1.png'" mode="widthFix" />
        <view class="middle_item_text middle_text1">资产信息查询</view>
      </view>
      <view class="main_middle_item middle_item2" @click="navigator('m2')">
        <image :src="$url + 'middle2.png'" mode="widthFix" />
        <view class="middle_item_text middle_text2">资产盘点</view>
      </view>
      <view class="main_middle_item middle_item3" @click="navigator('m3')">
        <image :src="$url + 'middle4.png'" mode="widthFix" />
        <view class="middle_item_text middle_text3">资产借还</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      $url: "../../static/styles/icon/",
    };
  },
  onLoad() {
    uni.showTabBar();
  },
  onShow() {},
  methods: {
    navigator(val) {
      if (val == "m1") {
        uni.navigateTo({
          url: "/page_assetquery/pages/assetinfoquery/index?title=资产信息查询",
        });
      } else if (val == "m2") {
        uni.navigateTo({
          url: "/page_assetquery/pages/assetcheckgroup/index",
        });
      } else if (val == "m3") {
        uni.navigateTo({
           url: "/page_assetquery/pages/assetinfoquery/index?title=资产借还",
        });
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: 100%;
  .top_img_large {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
  }
  .main_top_large_text {
    position: absolute;
    font-size: 36rpx;
    color: #fff;
    top: 64rpx;
    left: 90rpx;
  }
  .main_top_small_text {
    position: absolute;
    top: 146rpx;
    left: 90rpx;
    font-size: 24rpx;
    color: #fff;
    opacity: 0.9;
  }
  .main_img2 {
    width: 50%;
    left: auto;
    right: 70rpx;
    top: 22rpx;
  }
  .main_middle {
    position: absolute;
    background-color: #fff;
    width: 688rpx;
    height: 688rpx;
    left: 30rpx;
    top: 326rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    .middleh {
      position: absolute;
      width: 100%;
      height: 50%;
      top: 0;
      left: 0;
      z-index: 1;
    }
    .middles {
      position: absolute;
      width: 50%;
      height: 100%;
      top: 0;
      left: 0;
      z-index: 1;
    }
    .main_middle_item {
      width: 344rpx;
      height: 344rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 2;
      image {
        width: 128rpx;
        height: 128rpx;
      }
      .middle_item_text {
        padding-top: 20rpx;
      }
    }
  }
}
</style>
