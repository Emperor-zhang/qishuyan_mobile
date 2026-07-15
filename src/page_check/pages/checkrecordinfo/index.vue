<template>
  <view class="content assetcheck">
    <scroll-view class="assetinfo" scroll-y :style="'height:' + wHeight + 'px'">
      <view class="info_content">
        <view class="info_title">资产信息</view>
        <view class="info_content_title title1">
          <view class="title">资产编号</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_CODE }}</view>
        </view>
        <view class="info_content_title title2">
          <view class="title">资产名称</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_NAME }}</view>
        </view>
        <view class="info_content_title title3">
          <view class="title">规格型号</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_GGXH }}</view>
        </view>
        <view class="info_content_title title4">
          <view class="title">生产厂商</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_PRODUCER === null ? '' : info.FAFILE_PRODUCER}}</view>
        </view>
        <view class="info_content_title title5">
          <view class="title">入账金额</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_RZJE === null ? '' : info.FAFILE_RZJE }}</view>
        </view>
        <view class="info_content_title title6">
          <view class="title">入账日期</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_RZRQ }}</view>
        </view>
        <view class="info_content_title title7">
          <view class="title">所属公司</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_ORGID_NAME }}</view>
        </view>
        <view class="info_content_title title8"
          ><view class="title">使用部门</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_XQBMID_NAME }}</view></view
        >
        <view class="info_content_title title9"
          ><view class="title">使用状态</view>
          <view class="point">:</view>
          <view class="content">{{ info.FAFILE_FASTATE }}</view></view
        >
        <view class="info_content_title title10"
          ><view class="title">存放地点</view>
          <view class="point">:</view>
          <view class="content">{{info.fafileStlocation}}</view
        ></view>
        <view class="info_content_title title11"
          ><view class="title">使用人</view>
          <view class="point">:</view>
          <view class="content">{{info.fafileKeeperName}}</view
        ></view>
      </view>
      <view class="check_plan_item" @click="jumpto">
        <view class="plan_item_text">盘点记录</view>
        <view class="plan_item_icon">
          <view>{{ count }}</view>
          <u-icon size="30" name="arrow-right" color="#ccc"></u-icon>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
<script>
export default {
  props: {},
  components: {},
  data() {
    return {
      wHeight: 0,
      count: 0,
      info: {},
      infoList: [],
    };
  },
  onLoad(options) {
    this.wHeight = uni.getWindowInfo().windowHeight;
    this.info = JSON.parse(decodeURIComponent(options.param));
    this.getList();
  },
  onShow() {},
  methods: {
    //   跳转盘点记录预览页面
    jumpto() {
      if (this.infoList.length > 0) {
        let info = encodeURIComponent(JSON.stringify(this.info));
        uni.navigateTo({
          url: `/page_check/pages/checkrecordinfo/recordcount/index?param=${info}`,
        });
      } else {
        uni.showToast({
          title: "该资产没有盘点记录",
          mask: true,
          icon: "none",
        });
      }
    },
    getList() {
      this.$postResquest("mobile/inventory/queryInventoryAssets", {
        id: this.info.FAFILE_ID || this.info.pdzcFafileId,
      }).then((res) => {
        if (res.data.code == "0") {
          this.count = res.data.data.list.length;
          this.infoList = [];
          this.infoList.push(...res.data.data.list);
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: auto;
  .assetinfo {
    .info_content {
      background-color: #fff;
      padding: 32rpx 28rpx;
      .info_title {
        font-size: 32rpx;
        color: rgba(0, 0, 0, 0.9);
        padding-bottom: 10rpx;
        font-weight: 600;
        font-family: auto;
      }
      .info_content_title {
        font-size: 28rpx;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        height: 44rpx;
        line-height: 44rpx;
        margin: 8rpx 0;
        .title {
          width: 140rpx;
          color: rgba(0, 0, 0, 0.9);
          text-align: center;
        }
        .point {
          font-weight: 600;
        }
        .content {
          padding-left: 10rpx;
          color: rgba(0, 0, 0, 0.49);
          height: 50rpx;
          line-height: 50rpx;
          width: 580rpx;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
    .check_plan_item {
      width: 750rpx;
      height: 104rpx;
      background-color: rgba(255, 255, 255, 1);
      color: rgba(0, 0, 0, 0.9);
      overflow-wrap: break-word;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 32rpx 0 0 0;
      box-shadow: 0 4rpx 8rpx 0 rgba(0, 0, 0, 0.09);
      padding: 0 32rpx;
      .plan_item_text {
        display: flex;
        align-items: center;
        font-size: 32rpx;
      }
      .plan_item_icon {
        width: 100rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        view {
          color: rgba(0, 0, 0, 0.9);
        }
      }
    }
  }
}
</style>
