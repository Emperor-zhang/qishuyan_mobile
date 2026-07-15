<template>
  <view class="content">
    <u-mask :show="show">
      <view class="warp">
        <u-loading show></u-loading><span style="padding:0 10rpx"></span>
        加载错误，请重新打开小程序
      </view>
    </u-mask>
  </view>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      show: true,
    };
  },
  onLoad() {},
  onShow() {},
  methods: {},
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: 100%;
  .warp {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ccc;
    font-size: 32rpx;
  }
}
</style>
