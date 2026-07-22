import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: function (id) {
          if (id.includes('node_modules')) {
            //分割JavaScript檔的程式邏輯
            return id.toString().split('node_modules/')[1].split('/')[0];
          }
        }
      }
    }
  },
  server: {
    proxy: {
      // 後端 controller 全部掛在 /api/** 底下，這裡整段原封不動轉發，
      // 跟正式環境 nginx.conf 的 /api/ 反向代理規則行為一致
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true, // 改變來源
        secure: false, // 如果後端是使用 http 協議，設置為 false
        ws: true  // 開啟 WebSocket 支援（如果有使用 WebSocket）
      },
    },
  },
});
