<template>
  <view class="content">
    <image :src="$url + 'query-info-img1.png'" mode="widthFix" class="topimg" />
    <view v-if="pdjhName" class="topTitle"
      ><view>{{ pdjhName }}</view
      ><view style="margin: 0rpx 8rpx"
        >(已盘<span class="showtotal">{{ count }}</span
        >条,共<span class="showtotal">{{ zcTotal }}</span
        >条)</view
      ></view
    >
    <view class="search_widget">
      <u-search
        :value="search"
        :show-action="false"
        :animation="true"
        shape="shape"
        bg-color="#fff"
        :clearabled="false"
        :height="80"
        :searchIcon="searchIcon"
        :search-icon-color="sColor"
        placeholder="资产编码或名称"
        @change="changeSearch"
      ></u-search>
      <view class="kuang" @click="searchInfo('', '1', '')"></view>
      <image
        :src="$url1 + 'search_code.png'"
        mode="heightFix"
        class="search_code"
        @click="searchCode"
      />
    </view>
    <scroll-view
      scroll-y
      class="subject_content"
      @scrolltolower="scrollLower"
      :lower-threshold="100"
      :style="'height:' + scrollviewHeight + 'px'"
    >
      <view class="tip" v-if="!list[0] && notInfoFalg">
        <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
        <view class="tip_text">
          <view>暂无资产信息</view>
          <view>请进行搜索或扫一扫进行查询</view>
        </view>
      </view>
      <view class="tip" v-else-if="!list[0] && searchFlag">
        <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
        <view class="tip_text">
          <view>无权限查询或该资产不在此次盘点方案中</view>
        </view>
      </view>
      <template v-else>
        <template v-if="navtitle == '资产信息查询'">
          <block v-for="(item, index) in list" :key="item.FAFILE_ID">
            <view class="subject_content_item" @click="todetail(item, index)">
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
        <template v-if="navtitle == '资产借还'">
          <block v-for="(item, index) in list" :key="item.FAFILE_ID">
            <view class="subject_content_item" @click="todetail(item, index)">
              <image
                :src="$url + 'query_info_next.png'"
                mode="widthFix"
                class="nextimg"
              />
              <view class="info">
                <view :class="item.ZCJYGH_JYZT == 1 ? 'status1' : ''">{{
                  item.ZCJYGH_JYZT == 1 ? "已借出" : ""
                }}</view>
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
        <template v-if="navtitle == '资产盘点'">
          <block v-for="(item, index) in list" :key="item.pdzcId">
            <view class="subject_content_item" @click="todetail(item, index)">
              <image
                :src="$url + 'query_info_next.png'"
                mode="widthFix"
                class="nextimg"
              />
              <view class="info">
                <view
                  :class="
                    item.pdzcPdzt == 0
                      ? 'status1'
                      : item.pdzcPdzt == 1
                      ? 'status2'
                      : 'status3'
                  "
                  >{{
                    item.pdzcPdzt == 0
                      ? "未盘点"
                      : item.pdzcPdzt == 1
                      ? "已盘点"
                      : "状态异常"
                  }}</view
                >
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
import { mapState, mapMutations } from "vuex";
export default {
  components: {},
  data() {
    return {
      $url: "../../../static/styles/icon/",
      $url1: "../../static/img/",
      pdzcId: "",
      pdjhmxBmid: "",
      location: "", //经纬度
      departmentIdList: [],
      zcTotal: 0,
      search: "",
      checkWay: "",
      scrollviewHeight: 0, //scroll-view的高度
      notInfoFalg: false, //没有搜索到数据
      searchFlag: false, //没有扫码到数据
      searchIcon: "search",
      sColor: "rgba(0, 0, 0, 0.49)",
      wHeight: 0,
      count: 0,
      pdjhName: "",
      pdjhId: "",
      navtitle: "",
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
      list: [],
      listFlag: true,
    };
  },
  watch: {},
  onLoad(options) {
    this.wHeight = this.$height;
    let query = uni.createSelectorQuery().in(this);
    query
      .select(".topimg")
      .boundingClientRect((data) => {
        this.scrollviewHeight =
          uni.getWindowInfo().windowHeight -
          (uni.getWindowInfo().windowWidth * 336) / 1125;
      })
      .exec();
    if (options.pdjhId) {
      this.pdjhId = options.pdjhId;
    }
    if (options.title) {
      this.navtitle = options.title;
      uni.setNavigationBarTitle({
        title: options.title,
      });
    }
    if (options.pdjhName) {
      this.pdjhName = options.pdjhName;
    }
    if (options.pdjhmxBmid) {
      this.pdjhmxBmid = options.pdjhmxBmid;
    }
    if (options.departmentIdStr) {
      this.departmentIdList = options.departmentIdStr.split(",");
    }
    if (options.title == "资产盘点") {
      this.getZcpdList(this.pdjhId);
      this.getCount();
    } else if (options.title == "资产信息查询" || options.title == "资产借还") {
      this.getLsitInfo(options.title);
    }
  },
  onShow() {
    let pages = getCurrentPages();
    let currPage = pages[pages.length - 1]; //当前页面
    this.pdzcId = currPage.data.pdzcId;
  },
  methods: {
    ...mapMutations(["scancode"]),
    // 获取用户位置信息
    getUserLocation() {
      const that = this;
      uni.getLocation({
        type: "gcj02", // 使用国测局坐标系
        success: (result) => {
          if (result.errMsg == "getLocation:ok") {
            if (result.latitude) {
              this.location = [result.longitude, result.latitude].join(",");
              that.scancode(true);
              uni.scanCode({
                onlyFromCamera: false, //是否只能从相机扫码，不允许从相册选择图片
                scanType: ["qrCode"],
                success: function (res) {
                  if (res.result) {
                    let index = res.result.indexOf("FAFILE");
                    if (index !== -1) {
                      let ret = res.result.slice(index);
                      if (that.navtitle == "资产盘点") {
                        that.searchInfo(ret, "2", "scan");
                      } else {
                        that.searchInfo(ret, "2", "");
                      }
                    } else {
                      uni.showToast({ title: "无效二维码", icon: "none" });
                      return;
                    }
                  }
                },
                fail(err) {
                  uni.showToast({
                    title: "扫码失败",
                    mask: true,
                    icon: "none",
                  });
                },
              });
            }
          }
        },
        fail: (fail) => {
          uni.showToast({
            title: "获取位置信息失败",
            mask: true,
            icon: "none",
          });
        },
        complete: (complete) => {
          if (complete.errMsg == "getLocation:fail auth deny") {
            // 用户拒绝授权
            uni.showToast({
              title: "您已拒绝授权获取位置信息",
              mask: true,
              icon: "none",
            });
          }
        },
      });
    },

    //   扫码
    searchCode() {
      this.location = "";
      const that = this;
      uni.getSetting({
        success(result) {
          if (result.errMsg == "getSetting:ok") {
            if (result.authSetting["scope.userLocation"] === false) {
              //点击过拒绝授权
              uni.showModal({
                title: "提示",
                content: "您已拒绝位置授权，是否重新开启？",
                confirmText: "去设置",
                cancelText: "取消",
                success(res) {
                  if (res.confirm) {
                    uni.openSetting({
                      complete(res) {
                        if (res.authSetting["scope.userLocation"]) {
                          // 用户在设置页面开启了位置权限
                          uni.showToast({
                            title: "位置权限已开启",
                            icon: "success",
                          });
                          that.getUserLocation();
                        }
                      },
                    });
                  } else if (res.cancel) {
                    uni.showToast({
                      title: "您已取消授权获取位置信息",
                      mask: true,
                      icon: "none",
                    });
                  }
                },
              });
            } else if (result.authSetting["scope.userLocation"] === undefined) {
              // 首次请求授权
              uni.authorize({
                scope: "scope.userLocation",
                success() {
                  that.getUserLocation();
                },
                fail(err) {
                  uni.showToast({
                    title: "error:" + err.errMsg,
                    icon: "none",
                  });
                },
              });
            } else if (result.authSetting["scope.userLocation"] === true) {
              //已授权或其他情况
              that.getUserLocation();
            }
          } else {
            uni.showToast({
              title: "error:" + result.errMsg,
              mask: true,
              icon: "none",
            });
          }
        },
        fail(fail) {
          uni.showToast({
            title: "获取授权信息失败",
            mask: true,
            icon: "none",
          });
        },
      });
    },
    // 监听搜索框变化
    changeSearch(e) {
      this.search = e;
    },
    // 搜索
    searchInfo(id, num, way) {
      let url = "";
      this.notInfoFalg = false;
      this.searchFlag = false;
      let searchId = "";
      if (num == "1") {
        url = "mobile/assets/queryDeviceList";
        searchId = "";
      } else if (num == "2") {
        url = "mobile/assets/queryDeviceListByRole";
        searchId = id;
        this.search = "";
      }
      this.load.page = 1;
      this.list = [];
      if (this.navtitle == "资产信息查询" || this.navtitle == "资产借还") {
        this.$postResquest(url, {
          search: this.search,
          id: searchId,
          pageNum: this.load.page,
          pageSize: 10,
        }).then((res) => {
          if (res.data.code == 0) {
            if (res.data.data.list.length == 0) {
              this.load.status = "nomore";
              this.listFlag = false;
              if (num == 1) {
                this.notInfoFalg = true;
                this.searchFlag = false;
              } else if (num == 2) {
                this.notInfoFalg = false;
                this.searchFlag = true;
              }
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
      if (this.navtitle == "资产盘点") {
        this.$postResquest("mobile/inventory/queryInventoryAssets", {
          pdzcPid: this.pdjhId,
          search: this.search,
          pdzcFafileXqbmid: this.pdjhmxBmid,
          departmentIdList: this.departmentIdList,
          id: searchId,
          pageNum: this.load.page,
          pageSize: 10,
        }).then((res) => {
          if (res.data.code == 0) {
            this.zcTotal = res.data.data.total;
            if (res.data.data.list.length == 0) {
              this.load.status = "nomore";
              this.listFlag = false;
              if (num == 1) {
                this.notInfoFalg = true;
                this.searchFlag = false;
              } else if (num == 2) {
                this.notInfoFalg = false;
                this.searchFlag = true;
              }
              return;
            }
            let info = res.data.data.list;
            this.checkWay = way;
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
    },
    // 跳转详情页
    todetail(info, index) {
      let item = encodeURIComponent(JSON.stringify(info));
      let port = "";
      if (this.navtitle == "资产盘点") {
        port = "assetcheck";
      }
      if (this.navtitle == "资产信息查询") {
        port = "assetinfodetails";
      }
      if (this.navtitle == "资产借还") {
        port = "assetcirculate";
      }
      if (this.navtitle == "资产维修") {
        port = "assetservice";
      }
      if (this.navtitle == "资产盘点" && this.checkWay != "scan") {
        uni.showToast({
          title: "请扫码盘点",
          icon: "error",
          mask: true,
        });
        return;
      }
      uni.navigateTo({
        url: `/page_assetquery/pages/assetinfo/${port}?navtitle=${this.navtitle}&info=${item}&index=${index}&location=${this.location}`,
      });
    },
    // 上拉加载
    scrollLower() {
      if (this.listFlag) {
        this.load.status = "loading";
        if (this.navtitle == "资产盘点") {
          this.getZcpdList(this.pdjhId);
        } else if (
          this.navtitle == "资产信息查询" ||
          this.navtitle == "资产借还"
        ) {
          this.getLsitInfo(this.navtitle);
        }
      }
    },
    // 资产信息/借还查询
    getLsitInfo(val) {
      let url = "mobile/assets/queryDeviceList";
      this.$postResquest(url, {
        pageNum: this.load.page,
        pageSize: 10,
      }).then((res) => {
        if (res.data.code == 0) {
          if (res.data.data.list.length == 0) {
            this.load.status = "nomore";
            this.listFlag = false;
            this.notInfoFalg = true;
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
    },
    // 获取已盘数量
    getCount() {
      this.$postResquest("mobile/inventory/queryInventoryAssetsCount", {
        pdzcPid: this.pdjhId,
        pdzcFafileXqbmid: this.pdjhmxBmid,
        departmentIdList: this.departmentIdList,
      }).then((res) => {
        if (res.data.code == 0 && res.data.data) {
          this.count = res.data.data.count || 0;
        }
      });
    },
    // 资产盘点
    getZcpdList(pdjhId) {
      this.$postResquest("mobile/inventory/queryInventoryAssets", {
        pageNum: this.load.page,
        pdzcFafileXqbmid: this.pdjhmxBmid,
        departmentIdList: this.departmentIdList,
        pageSize: 10,
        pdzcPid: pdjhId,
      }).then((res) => {
        if (res.data.code == 0) {
          this.zcTotal = res.data.data.total;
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
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: auto;
  .search_widget {
    position: absolute;
    top: 100rpx;
    width: 690rpx;
    left: 30rpx;
    height: 80rpx;
    .kuang {
      position: absolute;
      width: 70rpx;
      height: 80rpx;
      left: 0;
      top: 0;
    }
    .search_code {
      position: absolute;
      top: 16rpx;
      right: 40rpx;
      height: 48rpx;
    }
  }
  .topTitle {
    width: calc(100% - 60rpx);
    position: absolute;
    top: 40rpx;
    left: 30rpx;
    font-size: 26rpx;
    color: rgba(255, 255, 255, 0.9);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    .showtotal {
      color: rgb(234, 223, 223);
      font-weight: bold;
      margin: 0 4rpx;
    }
  }

  .subject_content {
    width: 750rpx;
    .tip {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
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
        position: relative;
        .status1 {
          position: absolute;
          font-size: 26rpx;
          color: #ff0000;
          right: 50rpx;
          bottom: 30rpx;
        }
        .status2 {
          position: absolute;
          font-size: 26rpx;
          color: #00a900;
          right: 50rpx;
          bottom: 30rpx;
        }
        .status3 {
          position: absolute;
          font-size: 26rpx;
          color: #e0d20f;
          right: 50rpx;
          bottom: 30rpx;
        }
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
    .loadmore {
      padding: 0rpx 0 50rpx 0;
    }
  }
}
</style>
<style>
.search_widget .u-input {
  padding: 0 90rpx 0 0;
}
.search_widget .u-icon image {
  width: 50rpx !important;
  height: 50rpx !important;
}
</style>
