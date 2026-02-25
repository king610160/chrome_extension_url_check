# 網域防詐攔截器

## 說明
此插件目的為協助判斷網域是否為惡意網域，會跳出告警訊息
此為試用版，僅有部分網域為白名單，大部分為黑名單
但若是允許一次後，接下來就都會允許，此點請注意
<br>

## 使用方式
0. 將程式碼下載到本地

1. 選擇 Chrome 瀏覽器並進到 'chrome://extensions'，開啟開發人員模式
![Chrome 的擴充套件](./images/01_chrome_extension.png)

2. 進入載入分頁
![進入載入分頁](./images/02_ready_to_load_code.png)

3. 載入下載的資料夾
![載入下載的資料夾](./images/03_load_the_code.png)

4. 確認已完成載入
![確認已完成載入](./images/04_finish.png)

5. 情境：看郵件時並不一定會檢查網域
![郵件內的連結](./images/05_not_really_sure_the_website.png)

6. 點入連結，發現是可疑網域
![郵件內的連結](./images/06_malicious_domain.png)

## 技術原理 (Technical Logic)
本插件採用「白名單優先」與「關鍵字比對」雙重機制：
* **後綴過濾**：僅信任常見的頂級域名（如 `.com`, `.tw`, `.gov` 等），針對異常後綴（如 `.top`, `.app`, `.cc`）會自動攔截。
* **冒名辨識**：針對包含 `fetc`, `mvdis`, `ebill` 等官方關鍵字、但非官方授權的網域（如 `fetcnow.top`）進行深度識別。
* **攔截層級**：在瀏覽器建立連線前的 `onBeforeNavigate` 階段進行跳轉，有效阻斷惡意頁面加載。