<template>
  <view class="content assetcheck">
    <scroll-view
      class="assetinfo"
      scroll-y="true"
      :style="'height:' + wHeight + 'px'"
    >
      <view class="info_content">
        <view class="info_title">资产信息</view>
        <view class="info_content_title title1">
          <view class="title">资产编号</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.pdzcFafileCode }}</view>
        </view>
        <view class="info_content_title title2">
          <view class="title">资产名称</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.pdzcFafileName }}</view>
        </view>
        <view class="info_content_title title3">
          <view class="title">规格型号</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileGgxh }}</view>
        </view>
        <view class="info_content_title title4">
          <view class="title">生产厂商</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileProducer }}</view>
        </view>
        <view class="info_content_title title5">
          <view class="title">入账金额</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileRzje }}</view>
        </view>
        <view class="info_content_title title6">
          <view class="title">入账日期</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileRzrq }}</view>
        </view>
        <view class="info_content_title title7">
          <view class="title">所属公司</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileOrgidName }}</view>
        </view>
        <view class="info_content_title title8"
          ><view class="title">使用部门</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.pdzcFafileXqbmidName }}</view></view
        >
        <view class="info_content_title title9"
          ><view class="title">使用状态</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileFastate }}</view></view
        >
        <view class="info_content_title title10"
          ><view class="title">存放地点</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileStlocation }}</view></view
        >
        <view class="info_content_title title11"
          ><view class="title">使用人</view>
          <view class="point">:</view>
          <view class="content">{{ formInfo.fafileKeeperName }}</view></view
        >
      </view>
      <view class="info_content_bottom">
        <view class="info_title">资产盘点</view>
        <view class="forminput forminput3">
          <view class="labeltext labeltext3">是否异常:</view>
          <u-radio-group
            v-model="queryform.unusual"
            size="42"
            @change="radioGroupChange"
          >
            <u-radio v-for="item in list" :key="item.id" :name="item.name">
              {{ item.name }}
            </u-radio>
          </u-radio-group>
        </view>
        <view
          class="forminput forminput5"
          @click="useOutClickSide"
          v-if="isdes"
        >
          <view class="labeltext labeltext5">异常类型:</view>
          <easy-select
            ref="easySelect"
            size="mini"
            :value="queryform.selectvalue"
            :valueID="queryform.selectID"
            @selectOne="selectOne"
            :options="selectList"
          ></easy-select>
        </view>
        <block v-if="isdes">
          <view class="forminput forminput4">
            <view class="labeltext labeltext4">异常描述:</view>
            <u-input
              class="input"
              :border="true"
              v-model="queryform.describe"
              :type="type"
            ></u-input>
          </view>
        </block>
        <view class="button_mini primary" @click="setFilesShow">上传图片</view>
      </view>
      <view class="info_buttom">
        <view class="btn_item sure" @click="sure">确定</view>
        <view class="btn_item cancel" @click="cancel">取消</view>
      </view>
    </scroll-view>
  </view>
</template>
<script>
import { mapMutations } from "vuex";
import easySelect from "@/page_assetquery/components/easy-select/easy-select.vue";
export default {
  components: {
    easySelect,
  },
  watch: {
    info: {
      handler(newval, oldval) {
        if (newval) {
          this.formInfo = JSON.parse(decodeURIComponent(newval));
        }
      },
      deep: true,
      immediate: true,
    },
  },
  data() {
    return {
      wHeight: 0,
      selectShow: false,
      index: 0,
      location: "", //经纬度
      queryform: {
        unusual: "是", //是否异常
        selectvalue: "",
        selectID: "",
        describe: "", //异常描述
      },
      radioId: "-1", //单选id
      isdes: true, //true为是  false未否
      flag: true, //防抖
      type: "textarea",
      list: [
        { name: "是", id: "-1" },
        { name: "否", id: "1" },
      ],
      formInfo: {},
      selectList: [
        { value: "未找到实物", label: "未找到实物" },
        { value: "信息不符", label: "信息不符" },
        { value: "信息不全", label: "信息不全" },
        { value: "其他", label: "其他" },
      ],
    };
  },
  onLoad(options) {
    this.wHeight = uni.getWindowInfo().windowHeight;
    this.navtitle = options.navtitle;
    this.index = options.index;
    this.location = options.location;
    this.formInfo = JSON.parse(decodeURIComponent(options.info));
    //   动态设置标题
    uni.setNavigationBarTitle({
      title: this.navtitle,
    });
    if (this.formInfo.pdzcPdzt == "0") {
      this.$set(this.queryform, "unusual", "");
    }
    if (this.formInfo.pdzcPdzt == "-1") {
      this.$set(this.queryform, "unusual", "是");
    }
    if (this.formInfo.pdzcPdzt == "1") {
      this.$set(this.queryform, "unusual", "否");
    }
    this.$set(this.queryform, "selectID", this.formInfo.pdzcPdms1);
    this.$set(this.queryform, "describe", this.formInfo.pdzcPdms2);
    this.radioGroupChange(this.queryform.unusual);
  },
  onShow() {},
  methods: {
    ...mapMutations(["scancode"]),
    //单选
    radioGroupChange(name) {
      if (name == "是") {
        this.radioId = "-1";
        this.isdes = true;
      } else {
        this.radioId = "1";
        this.isdes = false;
      }
    },
    //选择异常类型
    selectOne(options) {
      this.queryform.selectvalue = options.label;
      this.queryform.selectID = options.value;
    },
    useOutClickSide() {
      this.$refs.easySelect.hideOptions && this.$refs.easySelect.hideOptions();
    },
    // 上传图片
    setFilesShow() {
      uni.navigateTo({
        url: `/page_assetquery/pages/assetinfo/assetfiles?pdzcID=${this.formInfo.pdzcId}`,
      });
    },
    // 确定
    sure() {
      if (this.flag) {
        this.flag = false;
        setTimeout(() => {
          this.flag = true;
        }, 2000);
        if (this.radioId == "") {
          uni.showToast({
            title: "请选择是否异常",
            mask: true,
            icon: "none",
          });
          return false;
        }
        if (this.radioId == "-1" && this.queryform.describe == "") {
          uni.showToast({
            title: "请输入异常描述",
            mask: true,
            icon: "none",
          });
          return false;
        }
        if (this.radioId == "1") {
          this.queryform.describe = "";
          this.queryform.selectvalue = "";
          this.queryform.selectID = "";
        }
        this.$postResquest("mobile/inventory/editAssetsInventory", {
          pdzcPdzt: this.radioId,
          location: this.location,
          pdzcPdms1: this.queryform.selectID,
          pdzcPdms2: this.queryform.describe,
          pdzcId: this.formInfo.pdzcId,
        }).then((res) => {
          let code = res.data.code;
          let icon = "";
          if (code == 0) {
            icon = "success";
          } else {
            icon = "none";
          }
          uni.showToast({
            title: res.data.msg,
            icon: icon,
            mask: true,
            duration: 2000,
          });
          if (code == 0) {
            let pages = getCurrentPages();
            let prevPage = pages[pages.length - 2];
            let listinfo = prevPage.$vm.list[this.index];
            prevPage.$vm.pdzcId = this.formInfo.pdzcId;
            this.$set(listinfo, "pdzcPdzt", this.radioId);
            this.$set(listinfo, "pdzcPdms1", this.queryform.selectID);
            this.$set(listinfo, "pdzcPdms2", this.queryform.describe);
            setTimeout(() => {
              uni.navigateBack({
                delta: 1,
              });
            }, 2000);
          }
        });
      } else {
        uni.showToast({
          title: "不要频繁提交",
          icon: "error",
          mask: true,
        });
      }
    },
    // 取消
    cancel() {
      uni.navigateBack({
        delta: 1,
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
    .info_content_bottom {
      margin-top: 16rpx;
      background-color: #fff;
      padding: 32rpx 28rpx;
      .info_title {
        height: 44rpx;
        line-height: 44rpx;
        font-size: 32rpx;
        color: rgba(0, 139, 213, 1);
        font-weight: 600;
      }
      .forminput {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 2rpx solid rgba(0, 0, 0, 0.01);
        box-shadow: inset 0px -1px 0px 0px rgba(0, 0, 0, 0.1);
        padding: 10rpx 0;
        .labeltext {
          width: 114rpx;
          color: rgba(0, 0, 0, 0.9);
        }
        .input {
          width: 580rpx;
          margin-top: 30rpx;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
      .forminput2 {
        .labeltext {
          width: 130rpx;
        }
        .input {
          width: 564rpx;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
      .forminput3 {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        .labeltext {
          width: 150rpx;
        }
      }
      .forminput5 {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        .labeltext {
          width: 150rpx;
        }
      }
      .forminput4 {
        display: flex;
        align-items: flex-start;
        justify-content: flex-start;
        flex-direction: column;
        border: none;
        padding: 20rpx 0;
        box-shadow: none;
        .labeltext {
          width: 150rpx;
        }
        .input {
          width: 100%;
        }
      }
    }
    .info_buttom {
      display: flex;
      justify-content: space-around;
      align-items: center;
      flex-flow: row-reverse;
      padding-top: 20rpx;
      .btn_item {
        width: 240rpx;
        height: 80rpx;
        border: 1px solid #d6d6d6;
        border-radius: 8rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32rpx;
        color: #fff;
        letter-spacing: 16rpx;
      }

      .cancel {
        background-color: #fff;
        color: #5c5c5c;
      }
      .sure {
        background-color: #008bd5;
      }
      .sure:active {
        background-color: #006aa3;
      }
      .cancel:active {
        color: #006aa3;
        border-color: #006aa3;
      }
    }
  }
}
</style>
<style>
.info_content_bottom .u-radio__icon-wrap--checked {
  border-color: #008bd5 !important;
  background-color: #008bd5 !important;
}
</style>
