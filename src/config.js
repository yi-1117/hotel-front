// 開發模式走 Vite proxy、正式環境走 Nginx 反向代理，兩者都只轉發 /api/ 開頭的請求，
// 所以這裡用相對路徑，瀏覽器會打到目前頁面所在的 origin，不需要寫死後端網址。
export const API_BASE_URL = '';
