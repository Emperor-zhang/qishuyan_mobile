import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)
const store = new Vuex.Store({
    state: {
        hasLogin: false,
        userinfo: {},
        scancodeFlag:false,
        token:"",
        name:"",
    },
    mutations: {
        login(state, userinfo) {
            state.hasLogin = true
            state.userinfo = userinfo.info
            state.token = userinfo.token
            state.name = userinfo.name 
            uni.setStorage({ //缓存用户登陆状态
                key: 'userInfo',
                data: userinfo
            })
        },
        logout(state) {
            state.hasLogin = false;
            state.userinfo = null;
            uni.removeStorageSync('token')
            // uni.removeStorageSync('cookie')
            uni.removeStorageSync('userInfo')
        },
        scancode(state,type){
            state.scancodeFlag = type
        },
    },
    actions: {}
})
export default store