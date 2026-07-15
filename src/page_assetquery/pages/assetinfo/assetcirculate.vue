<template>
  <view class="content">
    <scroll-view
      scroll-y
      class="subject_content"
      :style="'height:' + (scrollviewHeight - 5) + 'px'"
    >
      <view style="padding: 0 32rpx">
        <u-form :model="queryForm" :label-width="150">
          <u-form-item label="资产编码">
            <u-input
              v-model="queryForm.ZCJYGH_CODE"
              placeholder=" "
              :clearable="false"
              disabled
            />
          </u-form-item>
          <u-form-item label="资产名称">
            <u-input
              v-model="queryForm.ZCJYGH_NAME"
              placeholder=" "
              :clearable="false"
              disabled
            />
          </u-form-item>
          <u-form-item label="借出部门">
            <u-input
              v-model="queryForm.ZCJYGH_XQBMID"
              placeholder=" "
              :clearable="false"
              disabled
            />
          </u-form-item>
          <u-form-item label="借出人">
            <u-input
              v-model="queryForm.ZCJYGH_KEEPER"
              placeholder=" "
              :clearable="false"
              disabled
            />
          </u-form-item>
          <u-form-item label="借用部门" required>
            <u-input
              v-model="queryForm.ZCJYGH_JYBM"
              border
              placeholder="请输入"
              :clearable="false"
            />
          </u-form-item>
          <u-form-item label="借用人" required>
            <u-input
              v-model="queryForm.ZCJYGH_JYR"
              :clearable="false"
              placeholder="请输入"
              border
            />
          </u-form-item>
          <u-form-item label="借出时间" required>
            <!-- <u-input
              v-model="queryForm.ZCJYGH_JYSJ"
              placeholder=" "
              border
              :clearable="false"
            /> -->

            <view>
              <picker mode="date" @change="changeOutDate">
                <view class="uni-input">{{ queryForm.ZCJYGH_JYSJ }} </view>
              </picker>
              <view class="pickerbox" v-if="queryForm.ZCJYGH_JYSJ">
                <u-icon
                  @click="clearOutDate"
                  size="30"
                  name="close-circle"
                  class="closeIcon"
                ></u-icon>
              </view>
            </view>
          </u-form-item>
          <u-form-item label="归还时间" :required="required">
            <view>
              <picker mode="date" @change="changeDate">
                <view class="uni-input">{{ queryForm.ZCJYGH_GHSJ }} </view>
              </picker>
              <view class="pickerbox" v-if="queryForm.ZCJYGH_GHSJ">
                <u-icon
                  @click="clearDate"
                  size="30"
                  name="close-circle"
                  class="closeIcon"
                ></u-icon>
              </view>
            </view>
          </u-form-item>
          <u-form-item label="借用状态" required>
            <picker
              @change="changeStatus"
              :value="queryForm.ZCJYGH_JYZT"
              :range="selectlist"
              range-key="label"
            >
              <view class="uni-input">{{
                selectlist[queryForm.ZCJYGH_JYZT].label
              }}</view>
            </picker>
          </u-form-item>
        </u-form>
        <view class="btnGroup">
          <u-button @click="btnCancel" type="error">取消</u-button>
          <u-button @click="btnSave" type="primary">确定</u-button>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
<script>
import { formatTimeTwo } from "@/utils/time.js";
export default {
  data() {
    return {
      navtitle: "",
      getInfo: {},
      getIndex: 0,
      getId: "",
      required: false,
      scrollviewHeight: 0,
      queryForm: {
        ZCJYGH_ID: "",
        ZCJYGH_CODE: "",
        ZCJYGH_NAME: "",
        ZCJYGH_XQBMID: "",
        ZCJYGH_KEEPER: "",
        ZCJYGH_KEEPERID: "",
        ZCJYGH_JYBM: "",
        ZCJYGH_JYR: "",
        ZCJYGH_JYSJ: "",
        ZCJYGH_GHSJ: "",
        ZCJYGH_JYZT: "",
      },
      showTime: false,
      selectshow: false,
      list: [
        {
          id: 1,
          name: "中国",
          children: [
            {
              id: 2,
              name: "广东",
              children: [
                {
                  id: 3,
                  name: "深圳",
                },
                {
                  id: 4,
                  name: "广州",
                },
              ],
            },
            {
              id: 5,
              name: "广西",
              children: [
                {
                  id: 6,
                  name: "南宁",
                },
                {
                  id: 7,
                  name: "桂林",
                },
              ],
            },
          ],
        },
        {
          id: 8,
          name: "美国",
          children: [
            {
              id: 9,
              name: "纽约",
              children: [
                {
                  id: 10,
                  name: "皇后街区",
                },
              ],
            },
          ],
        },
      ],
      selectlist: [
        { value: 0, label: "已归还" },
        { value: 1, label: "借用中" },
      ],
      params: {
        year: true,
        month: true,
        day: true,
        hour: false,
        minute: false,
        second: false,
      },
    };
  },
  onLoad(options) {
    this.scrollviewHeight = uni.getWindowInfo().windowHeight;
    this.navtitle = options.navtitle;
    this.getInfo = JSON.parse(decodeURIComponent(options.info));
    this.getIndex = options.index;
    this.queryForm = {
      ZCJYGH_CODE: this.getInfo.FAFILE_CODE,
      ZCJYGH_ID: this.getInfo.ZCJYGH_ID,
      ZCJYGH_NAME: this.getInfo.FAFILE_NAME,
      ZCJYGH_XQBMID: this.getInfo.FAFILE_XQBMID_NAME,
      ZCJYGH_KEEPER: this.getInfo.FAFILE_KEEPER_NAME,
      ZCJYGH_KEEPERID: this.getInfo.FAFILE_KEEPER,
      ZCJYGH_JYBM: this.getInfo.ZCJYGH_JYBM,
      ZCJYGH_JYR: this.getInfo.ZCJYGH_JYR,
      ZCJYGH_JYSJ: this.getInfo.ZCJYGH_JYSJ,
      ZCJYGH_GHSJ: this.getInfo.ZCJYGH_GHSJ,
      ZCJYGH_JYZT: parseInt(this.getInfo.ZCJYGH_JYZT),
    };
    if (this.queryForm.ZCJYGH_JYZT == 0 || this.queryForm.ZCJYGH_JYZT == -1) {
      this.queryForm.ZCJYGH_ID = ""
      this.queryForm.ZCJYGH_JYBM = ""
      this.queryForm.ZCJYGH_JYR = ""
      this.queryForm.ZCJYGH_JYSJ = formatTimeTwo(new Date(),'Y-M-D')
      this.queryForm.ZCJYGH_GHSJ = ""
      this.queryForm.ZCJYGH_JYZT = -1
    }
    if (!this.queryForm.ZCJYGH_JYSJ) {
      this.queryForm.ZCJYGH_JYSJ = formatTimeTwo(new Date(),'Y-M-D');
    }
    if (!this.queryForm.ZCJYGH_GHSJ) {
      this.queryForm.ZCJYGH_GHSJ = "";
    }
    //   动态设置标题
    uni.setNavigationBarTitle({
      title: this.navtitle,
    });
  },
  onShow() {},
  methods: {
    // 归还时间确定
    confirm(e) {
      this.queryForm.ZCJYGH_GHSJ = e.year + "-" + e.month + "-" + e.day;
    },
    // 打开归还时间
    change() {
      this.showTime = true;
    },
    // 打开借用状态
    selectStatus() {
      this.selectshow = true;
    },
    // 借用状态确定
    changeStatus(val) {
      this.queryForm.ZCJYGH_JYZT = JSON.parse(val.detail.value);
    },
    // 选择归还日期确定
    changeDate(e) {
      this.queryForm.ZCJYGH_GHSJ = e.detail.value;
    },
    //选择借出时间
    changeOutDate(e) {
      this.queryForm.ZCJYGH_JYSJ = e.detail.value;
    },
    // 清空归还日期
    clearDate() {
      this.queryForm.ZCJYGH_GHSJ = "";
    },
    // 清空借出日期
    clearOutDate() {
      this.queryForm.ZCJYGH_JYSJ = "";
    },
    btnCancel() {
      uni.navigateBack({
        delta: 1,
      });
    },
    btnSave() {
      if (!this.queryForm.ZCJYGH_JYBM) {
        this.toast("借用部门必填");
        return false;
      }
      if (!this.queryForm.ZCJYGH_JYR) {
        this.toast("借用人必填");
        return false;
      }
      if (!this.queryForm.ZCJYGH_JYSJ) {
        this.toast("借出时间必填");
        return false;
      }
      if (
        this.queryForm.ZCJYGH_JYZT == -1 ||
        (!this.queryForm.ZCJYGH_JYZT && this.queryForm.ZCJYGH_JYZT != 0)
      ) {
        this.toast("请选择借用状态");
        return false;
      }
      if (this.queryForm.ZCJYGH_GHSJ) {
        if (
          this.queryForm.ZCJYGH_JYZT == 1 ||
          (!this.queryForm.ZCJYGH_JYZT && this.queryForm.ZCJYGH_JYZT != 0)
        ) {
          this.toast("请修改借用状态");
          return false;
        }
      }
      if (this.queryForm.ZCJYGH_JYZT == 0 && !this.queryForm.ZCJYGH_GHSJ) {
        this.toast("归还时间必填");
        return false;
      }
      this.$postResquest("mobile/insertZcjygh", this.queryForm).then((res) => {
        this.planlist = [];
        if (res.data.code == 0) {
          let pages = getCurrentPages();
          let prevPage = pages[pages.length - 2];
          let listinfo = prevPage.$vm.list[this.getIndex];
          this.$set(listinfo, "ZCJYGH_JYZT", this.queryForm.ZCJYGH_JYZT);
          this.$set(
            listinfo,
            "ZCJYGH_ID",
            this.queryForm.ZCJYGH_ID || res.data.data.ZCJYGH_ID
          );
          this.$set(listinfo, "ZCJYGH_JYBM", this.queryForm.ZCJYGH_JYBM);
          this.$set(listinfo, "ZCJYGH_JYR", this.queryForm.ZCJYGH_JYR);
          this.$set(listinfo, "ZCJYGH_JYSJ", this.queryForm.ZCJYGH_JYSJ);
          this.$set(listinfo, "ZCJYGH_GHSJ", this.queryForm.ZCJYGH_GHSJ);
          uni.navigateBack({
            delta: 1,
          });
        }
      });
    },
    toast(val) {
      uni.showToast({
        title: val,
        icon: "error",
        mask: true,
      });
    },
  },
  watch: {
    "queryForm.ZCJYGH_JYZT": {
      handler(newval) {
        if (newval == 0) {
          this.required = true;
        } else {
          this.required = false;
        }
      },
      deep: true,
    },
  },
};
</script>
<style lang="scss" scoped>
.content {
  position: relative;
  width: 100%;
  height: auto;
  .subject_content {
    width: 750rpx;
    .pickerbox {
      width: 10%;
      height: 100%;
      position: absolute;
      top: 0;
      right: 0;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .closeIcon {
        position: absolute;
        right: 20rpx;
      }
    }
    .uni-input {
      min-height: 70rpx;
      width: 100%;
      border: 1px solid #dcdfe6;
      border-radius: 5px;
      padding: 0 20rpx;
    }

    .btnGroup {
      display: flex;
      align-items: center;
      justify-content: space-around;
      height: 120rpx;
    }
  }
}
</style>
