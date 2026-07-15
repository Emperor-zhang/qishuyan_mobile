<template>
<view class="files_content">
    <scroll-view
      class="files"
      scroll-y="true"
      :style="'height:' + wHeight + 'px'"
    ></scroll-view>
</view>
</template>
<script>
export default {
  name:'files',
data () {
return {
    wHeight:0,
}
},
  methods: {},
  created () {
    this.wHeight = uni.getWindowInfo().windowHeight;
  },
  watch: {},
}
</script>
<style lang='scss' scoped>
    .files_content{
        background-color: #ff0000;
    }
</style>