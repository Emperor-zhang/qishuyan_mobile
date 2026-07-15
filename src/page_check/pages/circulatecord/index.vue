<template>
  <view class="content">
    <!-- 查询数据列表 -->
    <view class="subject_search">
      <u-icon
        class="search_icon"
        name="search"
        color="#a3a5ab"
        size="40"
        @click="searchInfo"
      ></u-icon>
      <u-input
        v-model="search_text"
        placeholder="资产编码或名称"
        class="search_text"
      />
    </view>
    <view
      class="tip"
      :style="'height:' + scrollviewHeight + 'px'"
      v-if="!list[0]"
    >
      <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
      <view class="tip_text">
        <view>暂无资产信息</view>
        <view>请进行搜索或扫一扫进行查询</view>
      </view>
    </view>
    <scroll-view
      @scrolltolower="scrollLower"
      scroll-y
      v-if="list[0]"
      class="subject_list"
      :style="'height:' + scrollviewHeight + 'px'"
    >
      <!-- 按资产信息查询 -->
      <template>
        <block v-for="item in list" :key="item.zcjyghId">
          <view class="subject_content_item">
            <!-- <image
              :src="$url + 'query_info_next.png'"
              mode="widthFix"
              class="nextimg"
            /> -->
            <view class="info">
              <view class="item_info">
                <span class="infoleft">资产编号:</span>
                <span class="inforight">{{ item.zcjyghCode }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">资产名称:</span>
                <span class="inforight">{{ item.zcjyghName }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">借用部门:</span>
                <span class="inforight">{{ item.zcjyghJybm }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">借用人:</span>
                <span class="inforight">{{ item.zcjyghJyr }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">借用时间:</span>
                <span class="inforight">{{ item.zcjyghJysj }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">归还时间:</span>
                <span class="inforight">{{ item.zcjyghGhsj?item.zcjyghGhsj:'***' }}</span>
              </view>
            </view>
          </view>
        </block>
      </template>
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
  data() {
    return {
      list: [],
      search_text: "",
      scrollviewHeight: 0,
      $url: "../../../static/styles/icon/",
      listFlag: true,
      load: {
        page: 1, // 第一页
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
  onLoad() {
    let query = uni.createSelectorQuery().in(this);
    query
      .select(".subject_search")
      .boundingClientRect((data) => {
        this.scrollviewHeight =
          uni.getWindowInfo().windowHeight - data.height - 32;
      })
      .exec();
    this.getInfo("");
  },
  onShow() {},
  methods: {
    // 上拉加载
    scrollLower() {
      if (this.listFlag) {
        this.load.status = "loading";
        this.getInfo("");
      }
    },
    searchInfo() {
      this.load.page = 1;
      this.getInfo(this.search_text);
    },
    getInfo(val) {
      this.$postResquest("mobile/queryZcjyghInfo", {
        search: val,
        pageNum: this.load.page,
        pageSize: 10,
      }).then((res) => {
        if (res.data.code == 0) {
          if (res.data.data.list.length == 0) {
            this.load.status = "nomore";
            this.listFlag = false;
            return;
          }
          let info = res.data.data.list;
          this.load.page++;
          if (info.length < 10) {
            this.listFlag = false;
            this.load.status = "nomore";
          }
          if (info.length > 0) {
            this.list = info;
          }
        }
        this.notInfoFalg = true;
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
  display: inline-block;
  .tip {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    animation: fadeInRight 0.1s linear both;
    .nothing {
      width: 200rpx;
    }
    .tip_text {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
  }
  .subject_search {
    width: 690rpx;
    height: 80rpx;
    background-color: #fff;
    border: 1px solid #008bd5;
    line-height: 80rpx;
    margin-top: 16px;
    margin-bottom: 16px;
    margin-left: 30rpx;
    .search_icon {
      margin-left: 12rpx;
    }
    .search_text {
      margin-left: 12rpx;
      width: 600rpx;
      font-size: 28rpx;
      display: inline-block;
    }
  }
  .subject_list {
    .subject_content_item {
      width: 750rpx;
      background-color: #fff;
      position: relative;
      box-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.06);
      margin-bottom: 40rpx;
      .nextimg {
        position: absolute;
        width: 40rpx;
        top: 20rpx;
        left: auto;
        right: 20rpx;
      }
      .info {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-around;
        padding: 0 32rpx;
        .item_info {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: flex-start;
          height: 72rpx;
          .infoleft {
            color: #000;
            opacity: 0.9;
            font-size: 32rpx;
            width: 140rpx;
          }
          .inforight {
            color: rgba(0, 0, 0, 0.49);
            font-size: 32rpx;
            width: 520rpx;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 1;
            overflow: hidden;
          }
        }
      }
    }
  }
}
</style>
