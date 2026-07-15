<template>
  <view class="content">
    <scroll-view
      scroll-y
      @scrolltolower="scrollLower"
      class="record_list"
      :style="'height:' + scrollviewHeight + 'px'"
    >
      <block v-for="item in list" :key="item.id">
        <view class="record_item">
          <view class="info_item item1">
            <view class="detail"
              >盘点计划:<span>{{ item.pdzcPname }}</span></view
            >
          </view>
          <view class="info_item item2">
            <view class="detail"
              >使用人:<span>{{ item.fafileKeeperName }}</span></view
            >
          </view>
          <view class="info_item item3">
            <view class="detail"
              >存放地点:<span>{{ item.fafileStlocation }}</span></view
            >
          </view>
          <view class="info_item item4">
            <view class="detail"
              >盘点时间:<span>{{ FormatDate(item.pdzcPdsj,'yyyy-MM-dd HH:mm:ss') || "***" }}</span></view
            >
          </view>
          <view class="info_item item5">
            <view class="detail"
              >是否异常:<span>{{
                item.pdzcPdzt == 1 ? "否" : item.pdzcPdzt == 0 ? "null" : "是"
              }}</span></view
            >
          </view>
          <view class="info_item item6" v-if="item.pdzcPdzt == '-1'">
            <view class="detail description"
              >异常描述:
              <view class="desc_info">{{ item.pdzcPdms2 }}</view>
            </view>
          </view>
        </view>
      </block>
      <view class="loadmore" v-if="list[0]">
        <u-loadmore
          :status="load.status"
          :icon-type="load.iconType"
          :load-text="load.loadText"
        />
      </view>
    </scroll-view>
  </view>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      scrollviewHeight: 0,
      list: [],
      info:{},
      listFlag:true,
      load: {
        page: 1, // 第一页
        allpage: 5, // 总页数
        status: "loading", // 加载状态
        iconType: "flower",
        loadText: {
          loadmore: "轻轻上拉",
          loading: "数据请求中",
          nomore: "没有更多数据了哦",
        },
      },
    };
  },
  onLoad(options) {
    this.scrollviewHeight = uni.getWindowInfo().windowHeight;
    this.info = JSON.parse(decodeURIComponent(options.param));
    this.getList()
  },
  onShow() {},
  methods: {
     // 上拉加载
    scrollLower() {
      if (this.listFlag) {
        this.load.status = "loading";
        this.getList()
      }
    },
    getList() {
      this.$postResquest("mobile/inventory/queryInventoryAssets", {
        id: this.info.FAFILE_ID || this.info.pdzcFafileId,
        pageNum: this.load.page,
        pageSize: 10,
      }).then((res) => {
        if (res.data.code == "0") {
            if (res.data.data.list.length == 0) {
              this.load.status = "nomore";
              this.listFlag = false;
              return;
            }
            let info = res.data.data.list;
            this.load.page++;
            if (info.length < 10) {
              this.load.status = "nomore";
              this.listFlag = false;
            }
            if (info.length > 0) {
              this.list.push(...info);
            }
        }
      }).catch(err=>{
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
  .record_list {
    .record_item {
      padding: 10rpx 30rpx;
      margin-bottom: 32rpx;
      background-color: #fff;
      box-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.1);
      .info_item {
        min-height: 60rpx;
        line-height: 60rpx;
        overflow-wrap: break-word;
        color: rgba(0, 0, 0, 0.9);
        font-size: 28rpx;
        .detail {
          span {
            overflow-wrap: break-word;
            color: rgba(0, 0, 0, 0.5);
            font-size: 26rpx;
          }
          .desc_info {
            padding: 0 10rpx;
            color: rgba(0, 0, 0, 0.5);
            width: 100%;
            background-color: #f7f7f7;
          }
        }
      }
      .item5 {
        padding-bottom: 24rpx;
      }
    }
  }
}
</style>
