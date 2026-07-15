<template>
  <view class="files_content">
    <view class="btn_group">
      <view
        slot="addBtn"
        class="button_mini primary"
        @click="uploadFiles"
        v-show="!selectFlag"
      >
        上传图片
      </view>
      <view
        class="button_mini primary"
        style="margin-right: 0px"
        @click="selectBtn"
        v-show="!selectFlag"
      >
        选择
      </view>
      <view class="button_mini warning" @click="cancelBtn" v-show="selectFlag">
        取消
      </view>
      <view class="button_mini error" @click="deleteBtn" v-show="selectFlag">
        删除
      </view>
      <u-checkbox-group class="checkbox_group" v-show="selectFlag">
        <u-checkbox v-model="selectall" :size="26" :label-size="23"
          >全选</u-checkbox
        >
      </u-checkbox-group>
    </view>
    <scroll-view
      class="files"
      scroll-y="true"
      :style="'height:' + wHeight + 'px'"
    >
      <view class="images_box">
        <view
          class="image_item"
          v-for="(item, index) in imageList"
          :key="index"
        >
          <!-- <u-lazy-load
            height="333rpx"
            :image="item.url"
            @click.self="clickImage(item, index)"
            img-mode="scaleToFill"
          ></u-lazy-load> -->
          <image
            style="width: 333rpx; height: 333rpx"
            mode="scaleToFill"
            :src="item.url"
          />
          <u-checkbox-group v-show="selectFlag" class="image_checkbox">
            <u-checkbox v-model="item.checked"></u-checkbox>
          </u-checkbox-group>
        </view>
      </view>
    </scroll-view>
    <u-modal
      v-model="modalFlag"
      content="是否删除所选附件"
      title="删除提示"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
      showCancelButton
    ></u-modal>
    <u-mask :show="showMask" :mask-click-able="false">
      <view class="mast_box"
        ><u-loading size="50" color="#03a9f4" mode="flower"></u-loading
        ><span style="color: #03a9f4">{{ maskText }}</span></view
      >
    </u-mask>
  </view>
</template>
<script>
import { mapMutations } from "vuex";
import URL from "/config/url";
export default {
  name: "assetfiles",
  data() {
    return {
      selectall: false, //全选
      selectFlag: false, //选择
      showMask: false, //显示遮罩层
      maskText: "上传中...", //加载文字
      modalFlag: false,
      uploadNum:0,//已上传附件的数量
      pdzcID: "",
      wHeight: 0,
      imageList: [],
    };
  },
  methods: {
    ...mapMutations(["scancode"]),
    query() {
      this.$postResquest("mobile/file/getList", { groupid: this.pdzcID }).then(
        (res) => {
          if (res.data.code == 0 && res.data.data) {
            this.imageList = [];
            let arr = [];
            let url = URL + "mobile/file";
            arr.push(...res.data.data);
            arr.forEach((ret) => {
              this.$set(ret, "url", url + ret.url);
            });
            this.imageList.push(...arr);
          }
        }
      );
    },
    // 选择按钮
    selectBtn() {
      this.selectall = false;
      this.imageList.forEach((res) => {
        this.$set(res, "checked", false);
      });
      this.selectFlag = true;
    },
    // 取消按钮
    cancelBtn() {
      this.selectall = false;
      this.imageList.forEach((res) => {
        this.$set(res, "checked", false);
      });
      this.selectFlag = false;
    },
    // 删除按钮
    deleteBtn() {
      this.checkedImgID = [];
      this.imageList.forEach((res) => {
        if (res.checked) {
          this.checkedImgID.push(res.filedocId);
        }
      });
      if (this.checkedImgID.length == 0) {
        uni.showToast({
          title: "请选择要删除的附件",
          icon: "error",
          mask: true,
        });
        return;
      }
      this.modalFlag = true;
    },
    // 删除确定
    confirmDelete() {
      this.maskText = "正在删除";
      this.showMask = true;
      this.$postResquest(URL + "mobile/file/delete", {
        filedocId: this.checkedImgID.join(","),
      }).then((res) => {
        if (res.data.code == 0) {
          setTimeout(() => {
            uni.showToast({
              title: "删除成功",
              mask: true,
              success: () => {
                this.query();
                this.cancelBtn();
                this.showMask = false;
              },
            });
            this.modalFlag = false;
          }, 1000);
        }
      });
    },
    // 取消删除
    cancelDelete() {
      this.modalFlag = false;
      this.cancelBtn();
    },
    // 上传图片
    uploadFiles() {
      const that = this;
      this.uploadNum = 0
      this.scancode(true);
      uni.chooseImage({
        count: 1000, //默认9
        sizeType: ["original", "compressed"], //可以指定是原图还是压缩图，默认二者都有
        sourceType: ["album", "camera"], //album从相册选择,camera//相机拍照
        success: (res) => {
          this.maskText = "上传中...";
          this.showMask = true;
          res.tempFiles.forEach(async (ret, index) => {
            let result = await this.uploadServe(ret, this.uploadNum);
            if (result == res.tempFiles.length) {
              setTimeout(() => {
                this.showMask = false;
                this.query();
              }, 1000);
            }
          });
        },
      });
    },
    // 上传接口
    uploadServe(ret) {
      const that = this;
      return new Promise((resolve, reject) => {
        uni.uploadFile({
          url: URL + "mobile/file/upload",
          filePath: ret.path,
          name: "file",
          formData: {
            groupid: that.pdzcID,
          },
          header: {
            "content-type": "multipart/form-data", // 默认值
            "Set-Cookie": uni.getStorageSync("cookie"),
            cookie: uni.getStorageSync("cookie"),
            token: uni.getStorageSync("token"),
          },
          success: (uploadFileRes) => {
          },
          file: (err) => {
            uni.showToast({
              title: "上传失败",
              icon: "error",
            });
          },
          complete: (complete) => {
            if(complete.data && JSON.parse(complete.data).code != 0){
              uni.showToast({
                title: complete.data.msg,
                icon: "error",
              });
            }
            this.uploadNum++;
            resolve(this.uploadNum);
          },
        });
      });
    },
    // 点击图片
    clickImage(item, index) {
      const that = this;
      that.scancode(true);
      uni.previewImage({
        urls: that.images,
        current: index,
        success: (res) => {},
      });
    },
  },
  onShow() {},
  onLoad(options) {
    this.pdzcID = options.pdzcID;
    this.$nextTick(() => {
      let query = uni.createSelectorQuery().in(this);
      query
        .select(".btn_group")
        .boundingClientRect((data) => {
          this.wHeight = uni.getWindowInfo().windowHeight - data.height - 6;
        })
        .exec();
      this.query();
    });
  },
  computed: {
    // 计算图片数量
    images() {
      return this.imageList.map((res) => res.url);
    },
  },
  watch: {
    selectall: {
      handler(newval) {
        if (newval) {
          this.imageList.forEach((res) => {
            this.$set(res, "checked", true);
          });
        } else {
          this.imageList.forEach((res) => {
            this.$set(res, "checked", false);
          });
        }
      },
      immediate: true,
    },
  },
};
</script>
<style lang="scss" scoped>
.files_content {
  background-color: #fff;
  box-sizing: border-box;
  padding: 0 32rpx;
  .btn_group {
    width: 100%;
    height: 70rpx;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    .button_mini {
      margin-right: 30rpx;
    }
    .checkbox_group {
      height: 70rpx;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      ::v-deep .u-checkbox__label {
        margin-right: 0;
      }
    }
  }
  .images_box {
    width: 100%;
    display: inline-flex;
    justify-content: space-between;
    flex-wrap: wrap;
    .image_item {
      width: 333rpx;
      height: 333rpx;
      position: relative;
      border: 1px solid #ccc;
      margin: 10rpx 0;
      .image_checkbox {
        position: absolute;
        top: 20rpx;
        right: 20rpx;
        ::v-deep .u-checkbox__label {
          display: none !important;
        }
      }
    }
  }
  ::v-deep .mast_box {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
  }
  ::v-deep .u-mask-zoom {
    background-color: rgba(0, 0, 0, 0.2) !important;
  }
}
</style>
