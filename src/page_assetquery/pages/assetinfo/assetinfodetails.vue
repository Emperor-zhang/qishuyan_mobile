<template>
  <view>
    <scroll-view
      class="headerv"
      :scroll-x="true"
      :scroll-left="offsetnum"
      @scroll="scrollset"
    >
      <view
        class="headerv_list"
        :class="{ headerv_list_sc: titsel == idx }"
        v-for="(tit, idx) in titlist"
        :key="tit.name"
        @click="didSeltit(idx)"
        >{{ tit.name }}</view
      >
    </scroll-view>

    <scroll-view
      @touchstart="start"
      @touchend="end"
      class="scrollview"
      scroll-y="true"
      :style="'height:' + mainHeight + 'px'"
    >
      <!-- 资产信息 -->
      <template v-if="titsel == 0">
        <block v-if="list.length > 0">
          <block v-for="item1 in list" :key="item1.column">
            <view class="item" v-if="item1.isHide == 0">
              <span class="item_title">{{ item1.name }}</span>
              <span class="item_point">:</span>
              <span class="item_info">
                {{ info1[item1.column] || "***" }}
              </span>
            </view>
          </block>
        </block>
        <view
          class="tip"
          :style="'height:' + mainHeight + 'px'"
          v-if="list.length <= 0 && notInfoFalg"
        >
          <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
          <view class="tip_text">
            <view>暂无资产信息</view>
          </view>
        </view>
      </template>
      <!-- 维修记录 -->
      <template v-if="titsel == 1">
        <block v-if="info2.length > 0">
          <block v-for="item1 in info2" :key="item1.wbzcId">
            <view class="card_list">
              <view class="card_item item1">
                <view class="info_content_title title1">
                  <view class="title">资产编号</view>
                  <view class="point">:</view>
                  <view class="content">{{
                    item1.wbzcFafileCode || "***"
                  }}</view>
                </view>
                <view class="info_content_title title2">
                  <view class="title">资产名称</view>
                  <view class="point">:</view>
                  <view class="content">{{
                    item1.wbzcFafileName || "***"
                  }}</view>
                </view>
                <view class="info_content_title title3">
                  <view class="title">规格型号</view>
                  <view class="point">:</view>
                  <view class="content">{{ item1.fafileGgxh || "***" }}</view>
                </view>
              </view>
            </view>
          </block>
        </block>
        <view
          class="tip"
          :style="'height:' + mainHeight + 'px'"
          v-if="info2.length <= 0 && notInfoFalg"
        >
          <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
          <view class="tip_text">
            <view>暂无资产信息</view>
          </view>
        </view>
      </template>
      <!-- 调拨记录 -->
      <template v-if="titsel == 2">
        <block v-if="info3.length > 0">
          <block v-for="item1 in info3" :key="item1.GZDB_ID">
            <view class="card_list">
              <view class="card_item item1">
                <view class="info_content_title title1">
                  <view class="title">资产编号</view>
                  <view class="point">:</view>
                  <view class="content">{{
                    item1.GZDBMX_FAFILECODE || "***"
                  }}</view>
                </view>
                <view class="info_content_title title2">
                  <view class="title">资产名称</view>
                  <view class="point">:</view>
                  <view class="content">{{
                    item1.GZDBMX_FAFILENAME || "***"
                  }}</view>
                </view>
                <view class="info_content_title title3">
                  <view class="title">规格型号</view>
                  <view class="point">:</view>
                  <view class="content">{{ item1.GZDBMX_GGXH || "***" }}</view>
                </view>
              </view>
            </view>
          </block>
        </block>
        <view
          class="tip"
          :style="'height:' + mainHeight + 'px'"
          v-if="info3.length <= 0 && notInfoFalg"
        >
          <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
          <view class="tip_text">
            <view>暂无资产信息</view>
          </view>
        </view>
      </template>
      <!-- 盘点记录 -->
      <template v-if="titsel == 3">
        <block v-if="info4.length > 0">
          <block v-for="item1 in info4" :key="item1.pdzcId">
            <view class="card_list">
              <view class="card_item item1">
                <view class="info_content_title title1">
                  <view class="title">资产编号</view>
                  <view class="point">:</view>
                  <view class="content">{{
                    item1.pdzcFafileCode || "***"
                  }}</view>
                </view>
                <view class="info_content_title title2">
                  <view class="title">资产名称</view>
                  <view class="point">:</view>
                  <view class="content">{{
                    item1.pdzcFafileName || "***"
                  }}</view>
                </view>
                <view class="info_content_title title3">
                  <view class="title">规格型号</view>
                  <view class="point">:</view>
                  <view class="content">{{ item1.fafileGgxh || "***" }}</view>
                </view>
                <view class="info_content_title title4">
                  <view class="title">盘点时间</view>
                  <view class="point">:</view>
                  <view class="content">{{ FormatDate(item1.pdzcPdsj,'yyyy-MM-dd HH:mm:ss') || "***" }}</view>
                </view>
              </view>
            </view>
          </block>
        </block>
        <view
          class="tip"
          :style="'height:' + mainHeight + 'px'"
          v-if="info4.length <= 0 && notInfoFalg"
        >
          <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
          <view class="tip_text">
            <view>暂无资产信息</view>
          </view>
        </view>
      </template>

      <!-- 评估记录 -->
      <template v-if="titsel == 4">
        <block v-if="info5.length > 0">
          <block v-for="item1 in info5" :key="item1.ZCPG_ID">
            <view class="card_list">
              <view class="info_content_title title1">
                <view class="title">资产编号</view>
                <view class="point">:</view>
                <view class="content">{{
                  item1.ZCPGMX_FAFILECODE || "***"
                }}</view>
              </view>
              <view class="info_content_title title2">
                <view class="title">资产名称</view>
                <view class="point">:</view>
                <view class="content">{{
                  item1.ZCPGMX_FAFILENAME || "***"
                }}</view>
              </view>
              <view class="info_content_title title3">
                <view class="title">规格型号</view>
                <view class="point">:</view>
                <view class="content">{{ item1.ZCPGMX_GGXH || "***" }}</view>
              </view>
            </view>
          </block>
        </block>
        <view
          class="tip"
          :style="'height:' + mainHeight + 'px'"
          v-if="info5.length <= 0 && notInfoFalg"
        >
          <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
          <view class="tip_text">
            <view>暂无资产信息</view>
          </view>
        </view>
      </template>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      $url: "../../../static/styles/icon/",
      titsel: 0,
      notInfoFalg: false,
      offsetnum: 0,
      navtitle: "",
      infoId: "",
      mainHeight: "",
      numArr: [0],
      list: [], //每个tab下的数据列表
      info1: {},
      info2: [],
      info3: [],
      info4: [],
      info5: [],
      titlist: [
        {
          name: "资产信息",
        },
        {
          name: "维保记录",
        },
        {
          name: "调拨记录",
        },
        {
          name: "盘点记录",
        },
        {
          name: "评估记录",
        },
      ],
      dataList: [],
      startData: {
        clientX: "",
        clientY: "",
      },
    };
  },
  watch: {
    titsel: {
      handler(newval, olaval) {
        if (!this.numArr.includes(newval)) {
          this.numArr.push(newval);
          if (newval == 1) {
            this.getnuminfo2();
          } else if (newval == 2) {
            this.getnuminfo3();
          } else if (newval == 3) {
            this.getnuminfo4();
          } else if (newval == 4) {
            this.getnuminfo5();
          }
        }
      },
      deep: true,
    },
  },
  onLoad(options) {
    this.navtitle = options.navtitle;
    this.infoId = JSON.parse(decodeURIComponent(options.info)).FAFILE_ID;
    //   动态设置标题
    uni.setNavigationBarTitle({
      title: this.navtitle,
    });
    this.getLsitInfo();
    this.getnuminfo1();
  },
  onShow() {},
  onReady() {
    this.mainHeight = uni.getWindowInfo().windowHeight - 50; //获取屏幕的高度使得全屏左右滑动
  },
  methods: {
    start(e) {
      this.startData.clientX = e.changedTouches[0].clientX;
      this.startData.clientY = e.changedTouches[0].clientY;
    },
    end(e) {
      const subX = e.changedTouches[0].clientX - this.startData.clientX;
      const subY = e.changedTouches[0].clientY - this.startData.clientY;
      if (subY > 50 || subY < -50) {
      } else {
        if (subX > 100) {
          if (this.titsel <= 0) {
            return;
          }
          this.titsel--;
          this.offsetnum -= 60;
        } else if (subX < -100) {
          if (this.titsel >= this.titlist.length - 1) {
            return;
          }
          this.titsel++;
          this.offsetnum += 60;
        } else {
          console.log("无效");
        }
      }
    },
    scrollset: function (e) {
      //监听滑动tabs
    },

    didSeltit(idx) {
      this.titsel = idx;
    },
    getLsitInfo() {
      this.notInfoFalg = false;
      this.$postResquest("mobile/assets/queryPageField", {
        id: this.infoId,
      }).then((res) => {
        if (res.data.code == 0) {
          this.notInfoFalg = true;
          this.list = [];
          res.data.data.forEach((v) => {
            if (v.column == "FAFILE_FALB") {
              this.$set(v, "column", "FAFILE_FALB_NAME");
            }
            if (v.column == "FAFILE_FALBMX") {
              this.$set(v, "column", "FAFILE_FALBMX_NAME");
            }
            if (v.column == "FAFILE_SAPZCLB") {
              this.$set(v, "column", "FAFILE_SAPZCLB_NAME");
            }
          });
          this.list.push(...res.data.data);
        }
      });
    },
    getnuminfo1() {
      //资产信息
      this.$postResquest("mobile/assets/queryDeviceInfo", {
        id: this.infoId,
      }).then((res) => {
        if (res.data.code == 0){
          this.info1 = Object.assign({}, res.data.data);
        }
        
      });
    },
    getnuminfo2() {
      //维修记录
      this.notInfoFalg = false;
      this.$postResquest("mobile/repair/queryInventoryAssets", {
        id: this.infoId,
      }).then((res) => {
        if (res.data.code == 0){
          this.info2 = [];
        this.notInfoFalg = true;
        this.info2.push(...res.data.data.list);
        }
      });
    },
    getnuminfo3() {
      //调拨记录
      this.notInfoFalg = false;
      this.$postResquest("mobile/allocation/queryAssetsAllocation", {
        id: this.infoId,
      }).then((res) => {
        if (res.data.code == 0){
          this.info3 = [];
        this.notInfoFalg = true;
        this.info3.push(...res.data.data.list);
        }
        
      });
    },
    getnuminfo4() {
      //盘点记录
      this.notInfoFalg = false;
      this.$postResquest("mobile/inventory/queryInventoryAssets", {
        id: this.infoId,
      }).then((res) => {
        if (res.data.code == 0){
          this.info4 = [];
        this.notInfoFalg = true;
        this.info4.push(...res.data.data.list);
        }
        
      });
    },
    getnuminfo5() {
      //评估记录
      this.notInfoFalg = false;
      this.$postResquest("mobile/assessment/queryAssetsAssessment", {
        id: this.infoId,
      }).then((res) => {
        if (res.data.code == 0){
          this.info5 = [];
        this.notInfoFalg = true;
        this.info5.push(...res.data.data.list);
        }
      });
    },
  },
};
</script>

<style lang="scss">
.headerv {
  width: 100%;
  background-color: #ffffff;
  border-top: 1px solid #f1f1f1;
  white-space: nowrap;
  height: 40px;
  .headerv_list {
    font-size: 28rpx;
    height: 40px;
    line-height: 40px;
    margin-left: 30rpx;
    padding-right: 30rpx;
    text-align: center;
    display: inline-block;
  }

  .headerv_list_sc {
    color: #008bd5;
  }
}
.scrollview {
  display: flex;
  flex-direction: column;
  width: 100%;
  .item {
    width: 100%;
    font-size: 28rpx;
    height: 52rpx;
    line-height: 52rpx;
    padding: 0 28rpx;
    word-break: break-all;
    text-overflow: ellipsis;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    .item_point {
      padding: 0 14rpx;
    }
    .item_title {
      color: rgba(0, 0, 0, 0.9);
    }
    .item_info {
      color: rgba(0, 0, 0, 0.49);
    }
  }
  .card_list {
    width: 100%;
    padding: 10rpx 28rpx;
    box-shadow: 0px 4rpx 20rpx 0px #ccc;
    margin-bottom: 20rpx;
    .info_content_title {
      font-size: 28rpx;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      height: 44rpx;
      line-height: 44rpx;
      margin: 8rpx 0;
      padding-left: 10rpx;
      .title {
        width: 126rpx;
        color: rgba(0, 0, 0, 0.9);
        text-align: left;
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
}
</style>
