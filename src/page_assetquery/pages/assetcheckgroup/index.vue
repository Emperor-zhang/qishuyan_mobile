<template>
  <view class="content">
    <!-- 有数据时显示 -->
    <view v-show="btnlist[0]" class="select_check_plan">
      <view class="cell">选择盘点计划:</view>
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
    <!-- 无数据时显示 -->
    <view
      class="tip"
      :style="'height:' + scrollplanHeight + 'px'"
      v-if="btnlist.length == 0 && notInfoFalg"
    >
      <image :src="$url + 'nothing.png'" mode="widthFix" class="nothing" />
      <view class="tip_text">
        <view>暂无可盘点数据</view>
      </view>
    </view>
    <scroll-view
      v-if="btnlist[0]"
      scroll-y
      class="subject_content"
      :style="'height:' + scrollplanHeight + 'px'"
    >
      <tebmplate class="pattern">
        <block v-for="(item, index) in btnlist" :key="item.pdjhId">
          <view
            :class="['check_plan_item', { selectplan: isClick == index }]"
            @click="jumpto(item.pdjhId, index, item.pdjhName, item)"
          >
            <view
              :class="['plan_item_text', { selectplanText: isClick == index }]"
              >{{ item.pdjhName }}</view
            >
          </view>
        </block>
      </tebmplate>
    </scroll-view>
  </view>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      $url: "../../../static/styles/icon/",
      notInfoFalg: false,
      scrollplanHeight: 0,
      windowHeight: uni.getWindowInfo().windowHeight,
      isClick: -1,
      btnlist: [],
      pdjhid: "",
      year: "",
      actionList: [],
      actionFlag: false,
      defaultInfo: [0],
    };
  },
  onLoad() {
    this.year = new Date().getFullYear() + "";
    let year = new Date().getFullYear();
    for (let i = 2000; i <= year; i++) {
      this.actionList.push({
        text: i + "年",
        value: i,
      });
    }
    this.getList(this.year);
  },
  onShow() {},
  methods: {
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
      this.btnlist = [];
      this.getList(this.year);
    },
    getHeight() {
      let query = uni.createSelectorQuery().in(this);
      query
        .select(".select_check_plan")
        .boundingClientRect((data) => {
          this.scrollplanHeight =
            uni.getWindowInfo().windowHeight - data.height;
        })
        .exec();
    },
    jumpto(id, index, pdjhName, row) {
      let departmentIdList = [];
      for (let child of row.children) {
        departmentIdList.push(child.pdjhmxBmid);
      }
      let departmentIdStr = departmentIdList.join(",");
      this.isClick = index;
      setTimeout(() => {
        uni.navigateTo({
          url: `/page_assetquery/pages/assetinfoquery/index?title=资产盘点&pdjhId=${id}&pdjhName=${pdjhName}&departmentIdStr=${departmentIdStr}`,
        });
      });
    },
    getList(year) {
      this.notInfoFalg = false;
      this.$postResquest("mobile/inventory/queryPlanList", { year }).then(
        (res) => {
          this.btnlist = [];
          if (res.data.code == 0) {
            this.notInfoFalg = true;
            this.btnlist.push(...res.data.data);
            setTimeout(() => {
              this.getHeight();
            }, 0);
          }
        }
      );
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: auto;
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
      .u-field {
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
      padding-top: 10rpx;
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
        transition: all 0.1s;
        font-weight: 600;
      }
      .selectplanText {
        font-weight: 600;
      }
    }
  }
}
</style>
