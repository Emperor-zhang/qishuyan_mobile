import Vue from 'vue'
const FormatDate = (time, format = "yyyy-MM-dd") => {
    const yyyy = new Date(time).getFullYear()
    const MM = (new Date(time).getMonth() + 1) < 10 ? '0' + (new Date(time).getMonth() + 1) : (new Date(time).getMonth() + 1)
    const dd = new Date(time).getDate() < 10 ? '0' + new Date(time).getDate() : new Date(time).getDate()
    const HH = new Date(time).getHours() < 10 ? '0' + new Date(time).getHours() : new Date(time).getHours()
    const mm = new Date(time).getMinutes() < 10 ? '0' + new Date(time).getMinutes() : new Date(time).getMinutes()
    const ss = new Date(time).getSeconds() < 10 ? '0' + new Date(time).getSeconds() : new Date(time).getSeconds()
    return getFormat(format,yyyy,MM,dd,HH,mm,ss)
};
function getFormat(format,yyyy,MM,dd,HH,mm,ss){
    let str = ``
    if(format.includes('y')){
        let num = format.lastIndexOf('y');
        let lastStr = format.slice(num+1,num+2)
        str+=`${yyyy}${lastStr}`
    }
    if(format.includes('M')){
        let num = format.lastIndexOf('M');
        let lastStr = format.slice(num+1,num+2)
        str+=`${MM}${lastStr}`
    }
    if(format.includes('d')){
        let num = format.lastIndexOf('d');
        let lastStr = format.slice(num+1,num+2)
        str+=`${dd}${lastStr}`
    }
    if(format.includes('H')){
        let num = format.lastIndexOf('H');
        let lastStr = format.slice(num+1,num+2)
        str+=`${HH}${lastStr}`
    }
    if(format.includes('m')){
        let num = format.lastIndexOf('m');
        let lastStr = format.slice(num+1,num+2)
        str+=`${mm}${lastStr}`
    }
    if(format.includes('s')){
        str+=`${ss}`
    }
    return str
};
Vue.prototype.FormatDate = FormatDate

