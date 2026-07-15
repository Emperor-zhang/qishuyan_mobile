// const DEV_URL = 'http://www.eco-syh.com:455/interface/'
const DEV_URL = "https://eam.crrcqsyri.com:7908/";
const PRO_URL = "https://eam.crrcqsyri.com:7908/";
export default process.env.NODE_ENV === "development" ? DEV_URL : PRO_URL;
// export default DEV_URL
