<template>
  <view class="content">
    <view ref="refTag" class="toptags" @click="btnclick">
      <view
        :class="['button button1', { selectbutton: isClass == '1' }]"
        data-index="1"
        >按照盘点计划查询</view
      >
      <view :class="['button', { selectbutton: isClass == '2' }]" data-index="2"
        >按照资产信息查询</view
      >
    </view>
    <!-- <view class="select_check_plan" v-show="isbtn == 1 && planlist[0]"> -->

    <view
      ref="refTop"
      class="select_check_plan"
      :style="'display: ' + (isbtn == 1 ? 'flex' : 'none')"
    >
      <view class="cell" v-show="isbtn == 1">选择盘点计划:</view>
      <view class="cell"
        ><u-field
          @click="showAction"
          label-width="0"
          disabled
          :clearable="false"
          :border-bottom="false"
          v-model="year"
          placeholder="请选择年份"
          right-icon="arrow-down-fill"
        ></u-field
      ></view>
      <u-picker
        mode="selector"
        :safe-area-inset-bottom="true"
        v-model="actionFlag"
        :range="actionList"
        :default-selector="defaultInfo"
        range-key="text"
        :params="params"
        @confirm="clickItem"
      ></u-picker>
    </view>
    <!-- 按盘点计划查询没有按钮的时候显示 -->
    <view
      class="tip"
      :style="'height:' + scrollplanHeight + 'px'"
      v-if="isbtn == 1 && !planlist[0] && notInfoFalg"
    >
      <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
      <view class="tip_text">
        <view>暂无资产信息</view>
      </view>
    </view>
    <!-- 盘点计划选择按钮 -->
    <scroll-view
      v-if="isbtn == 1 && planlist[0]"
      scroll-y
      class="subject_content"
      :style="'height:' + scrollplanHeight + 'px'"
    >
      <tebmplate class="pattern">
        <block v-for="(item, index) in planlist" :key="item.pdjhId">
          <view
            :class="['check_plan_item', { selectplan: isClick == index }]"
            @click="jumpto(item.pdjhId, index)"
          >
            <view
              :class="['plan_item_text', { selectplanText: isClick == index }]"
              >{{ item.pdjhName }}</view
            >
            <view class="plan_item_icon">
              <view>{{ item.assetsNum }}</view>
              <u-icon
                size="30"
                name="checkmark"
                v-if="isClick == index"
                color="#008BD5"
              ></u-icon>
            </view>
          </view>
        </block>
      </tebmplate>
      <!-- <template v-else>
        <block v-for="(item, index) in 10" :key="index"> </block>
      </template> -->
    </scroll-view>

    <!-- 查询数据列表 -->
    <view class="subject_search" ref="refsearch" v-show="isbtn == 2">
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
    <!-- 数据详情页没有数据的时候显示 -->
    <view
      class="tip"
      :style="'height:' + listHeight + 'px'"
      :class="[{ subject_list_animate: isAnimate }]"
      v-if="isbtn == 2 && !list[0] && notInfoFalg"
    >
      <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
      <view class="tip_text">
        <view>暂无资产信息</view>
        <view>请进行搜索或扫一扫进行查询</view>
      </view>
    </view>
    <!-- 列表数据 -->
    <scroll-view
      v-if="isbtn == 2 && list[0]"
      @scrolltolower="scrollLower"
      scroll-y
      :class="['subject_list ', { subject_list_animate: isAnimate }]"
      :style="'height:' + listHeight + 'px'"
    >
      <!-- 按照盘点计划查询 -->
      <template v-if="isClass == '1'">
        <block v-for="item in list" :key="item.pdzcFafileId">
          <view class="subject_content_item" @click="todetail(item)">
            <image
              :src="$url + 'query_info_next.png'"
              mode="widthFix"
              class="nextimg"
            />
            <view class="info">
              <view class="item_info">
                <span class="infoleft">资产编号:</span>
                <span class="inforight">{{ item.pdzcFafileCode }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">资产名称:</span>
                <span class="inforight">{{ item.pdzcFafileName }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">规格型号:</span>
                <span class="inforight">{{ item.fafileGgxh }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">使用部门:</span>
                <span class="inforight">{{ item.pdzcFafileXqbmidName }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">使用状态:</span>
                <span class="inforight">{{ item.fafileFastate }}</span>
              </view>
            </view>
          </view>
        </block>
      </template>
      <!-- 按资产信息查询 -->
      <template v-if="isClass == '2'">
        <block v-for="item in list" :key="item.FAFILE_ID">
          <view class="subject_content_item" @click="todetail(item)">
            <image
              :src="$url + 'query_info_next.png'"
              mode="widthFix"
              class="nextimg"
            />
            <view class="info">
              <view class="item_info">
                <span class="infoleft">资产编号:</span>
                <span class="inforight">{{ item.FAFILE_CODE }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">资产名称:</span>
                <span class="inforight">{{ item.FAFILE_NAME }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">规格型号:</span>
                <span class="inforight">{{ item.FAFILE_GGXH }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">使用部门:</span>
                <span class="inforight">{{ item.FAFILE_XQBMID_NAME }}</span>
              </view>
              <view class="item_info">
                <span class="infoleft">使用状态:</span>
                <span class="inforight">{{ item.FAFILE_FASTATE }}</span>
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
  components: {},
  data() {
    return {
      clicktype: "1",
      isClass: "1", //点击顶部tab
      isClick: -1, //选择盘点计划
      notInfoFalg: false,
      year: "",
      actionList: [],
      actionFlag: false,
      scrollplanHeight: 300,
      scrollviewHeight: 300,
      listHeight: 300, //查询列表的高度
      toptagHeight: 0, //顶部tags高度
      reference: 0,
      isAnimate: false, //控制数据列表进入动画
      $url: "../../../static/styles/icon/",
      calendar: false, //日历显示
      mode: "range",
      isInfo: true, //是否有数据
      isStart: true, //记录第一次进页面
      isbtn: 1, //1盘点计划按钮页  2为信息列表页
      search: "", //列表查询
      search_text: "", //查询内容
      planlist: [], //选择盘点计划的按钮列表
      defaultInfo: [0],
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
      listFlag: true,
      pdjhId: "",
      list: [], //按盘点计划查询
    };
  },
  onLoad() {
    let e = { target: { dataset: { index: "1" } } }; //初始化调用"所有"接口
    this.year = new Date().getFullYear() + "";
    let year = new Date().getFullYear();
    for (let i = 2000; i <= year; i++) {
      this.actionList.push({
        text: i + "年",
        value: i,
      });
    }
    this.btnclick(e);
    this.getBtnGroup(this.year);
  },
  onShow() {},
  methods: {
    getHeight() {
      let query = uni.createSelectorQuery().in(this);
      let query1 = uni.createSelectorQuery().in(this);
      query
        .select(".toptags")
        .boundingClientRect((data) => {
          this.toptagHeight = data.height;
          this.scrollviewHeight =
            uni.getWindowInfo().windowHeight - data.height;
        })
        .exec();
      query1
        .select(".select_check_plan")
        .boundingClientRect((data) => {
          this.scrollplanHeight =
            uni.getWindowInfo().windowHeight - data.height - this.toptagHeight;
        })
        .exec();
    },
    btnclick(e) {
      this.load.page = 1;
      this.listFlag = true;
      this.list = [];
      let num = e.target.dataset.index;
      if (this.isClass != num || this.isStart) {
        //不是重复点击一个按钮 或者是第一次进入
        this.isStart = false;
        this.isClass = num;
        if (this.isClass == "1") {
          // 如果盘点计划没有按钮
          this.isbtn = 1;
        }
        if (this.isClass == "2") {
          this.getLsitInfo();
          this.clicktype = "2"; //2是按资产信息查询的数据列表
          this.isbtn = 2;
          this.isAnimate = true;
          setTimeout(() => {
            this.isAnimate = false;
          }, 300);
          setTimeout(() => {
            this.getstorage();
          });
        }
      }
    },
    // 上拉加载
    scrollLower() {
      if (this.listFlag) {
        this.load.status = "loading";
        if (this.clicktype == "1") {
          this.getZcpdList(this.pdjhId);
        } else if (this.clicktype == "2") {
          this.getLsitInfo();
        }
      }
    },
    // 选择资产计划
    jumpto(id, index) {
      this.pdjhId = id;
      this.getZcpdList(id);
      this.isClick = index;
      this.clicktype = "1"; //1是按盘点计划查询的数据列表
      setTimeout(() => {
        this.isbtn = 2;
        this.isAnimate = true;
        setTimeout(() => {
          this.isAnimate = false;
        }, 300);
        setTimeout(() => {
          this.getstorage();
        });
      }, 100);
    },
    showAction(e) {
      this.actionList.some((v, i) => {
        if (v.value == this.year) {
          this.defaultInfo = [i];
        }
      });
      this.actionFlag = true;
    },
    clickItem(item) {
      this.year = this.actionList[item[0]].value + "";
      this.actionFlag = false;
      this.planlist = [];
      this.getBtnGroup(this.year);
    },
    // 盘点计划按钮组
    getBtnGroup(year) {
      this.notInfoFalg = false;
      this.$postResquest("mobile/inventory/queryPlanList", { year }).then(
        (res) => {
          this.planlist = [];
          if (res.data.code == 0) {
            this.planlist.push(...res.data.data);
            this.notInfoFalg = true;
            setTimeout(() => {
              this.getHeight();
            }, 0);
          }
        }
      );
    },
    // 搜索
    searchInfo() {
      this.load.page = 1;
      this.list = [];
      if (this.isClass == "1") {
        this.$postResquest("mobile/inventory/queryInventoryAssets", {
          pdzcPid: this.pdjhId,
          search: this.search_text,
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
              this.load.status = "nomore";
              this.listFlag = false;
            }
            if (info.length > 0) {
              this.list.push(...info);
            }
          }
        });
      }
      if (this.isClass == "2") {
        this.$postResquest("mobile/assets/queryDeviceList", {
          search: this.search_text,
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
              this.list.push(...info);
            }
          }
        });
      }
    },
    // 盘点计划数据列表
    getZcpdList(pdjhId) {
      this.notInfoFalg = false;
      this.$postResquest("mobile/inventory/queryInventoryAssets", {
        pageNum: this.load.page,
        pageSize: 10,
        pdzcPid: pdjhId,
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
            this.load.status = "nomore";
          }
          if (info.length > 0) {
            this.list.push(...info);
          }
        }
        this.notInfoFalg = true;
      });
    },
    // 资产信息查询
    getLsitInfo() {
      this.notInfoFalg = false;
      this.$postResquest("mobile/assets/queryDeviceList", {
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
            this.load.status = "nomore";
          }
          if (info.length > 0) {
            this.list.push(...info);
          }
        }
        this.notInfoFalg = true;
      });
    },
    // 资产详情
    todetail(item) {
      let info = encodeURIComponent(JSON.stringify(item));
      if (this.clicktype == "1") {
        //按盘点计划查询
        uni.navigateTo({
          url: `/page_check/pages/checkplan/index?param=${info}`,
        });
      }
      if (this.clicktype == "2") {
        //按资产信息查询
        uni.navigateTo({
          url: `/page_check/pages/checkrecordinfo/index?param=${info}`,
        });
      }
    },
    getsearch() {
      let query2 = uni.createSelectorQuery().in(this);
      query2
        .select(".subject_search")
        .boundingClientRect((data) => {
          this.listHeight =
            uni.getWindowInfo().windowHeight -
            data.height -
            this.toptagHeight -
            32;
          uni.setStorageSync("dataheight", data.height);
          uni.setStorageSync("toptagHeight", this.toptagHeight);
        })
        .exec();
    },
    getstorage() {
      let dataheight = uni.getStorageSync("dataheight");
      let toptagHeight = uni.getStorageSync("toptagHeight");
      if (!dataheight || !toptagHeight) {
        this.getsearch();
      } else {
        this.listHeight =
          uni.getWindowInfo().windowHeight - dataheight - toptagHeight - 32;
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
  // overflow: hidden;
  .toptags {
    width: 100%;
    height: 94rpx;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-around;
    .button {
      width: 50%;
      height: 100%;
      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0rpx;
      overflow-wrap: break-word;
      color: rgba(0, 0, 0, 0.5);
      font-size: 16px;
      letter-spacing: 1px;
      white-space: nowrap;
      border: none;
    }
    .button1 {
      border-right: 1px solid #dedede;
    }
    .selectbutton {
      color: #008bd5;
      transition: all 0.4s;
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
  .select_check_plan {
    overflow-wrap: break-word;
    color: #008bd5;
    font-size: 36rpx;
    padding: 32rpx 0rpx 16rpx 60rpx;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .cell {
      flex: 1;
      ::v-deep .u-field {
        padding: 0 20rpx 0 0;
      }
    }
    .popup_content {
      height: 600rpx;
      overflow: hidden;
      .popup_box {
        height: 500rpx;
        margin-top: 100rpx;
        overflow-y: auto;
        .item {
          text-align: center;
          padding: 20rpx 0;
          border-bottom: 1px solid #eee;
        }
      }
    }
  }
  .subject_content {
    width: 750rpx;
    .pattern {
      display: flex;
      flex-direction: column;
      align-items: center;
      .check_plan_item {
        width: 624rpx;
        height: 88rpx;
        background-color: rgba(255, 255, 255, 1);
        color: rgba(0, 0, 0, 0.9);
        overflow-wrap: break-word;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 0rpx 0 16rpx 34rpx;
        padding: 0 28rpx 0 34rpx;
        box-shadow: 0 4rpx 8rpx 0 rgba(0, 0, 0, 0.09);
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
            color: #ccc;
          }
        }
      }
      .selectplan {
        border: 1px solid rgba(0, 139, 213, 1);
        transition: all 0.5s;
      }
      .selectplanText {
        font-weight: 600;
      }
      .subject_content_item {
      }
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
      height: 368rpx;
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
  .subject_list_animate {
    animation: fadeInRight 0.1s linear both;
  }
}
</style>
