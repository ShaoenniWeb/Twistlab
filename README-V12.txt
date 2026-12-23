Twistlab V12.3 首頁修正版 ｜ Supabase 版
從 V12.2 更新時先匯出 JSON 備份，解壓縮後將網站完整覆蓋到原網站發布目錄，保留 vendor。無須重跑 SQL。若已自行修改 config.js，請保留你的設定。
填色固定白頂綠前。若各面填寫方向不同，唯一可行的修正會列在驗證結果，確認後按「套用旋轉並分析」。多解時請依畫面核對上方中心色。
公式庫、特訓、填色解法各自記住六色選擇，預設黃底。特訓成績按底色與模式統計，舊特訓紀錄視為黃底。分析結果可以換底重算，送到計時器時保留原局面並換回白頂綠前。陀螺儀校正時仍請白頂綠前，再轉為練習指定的持方。
Twistlab V12 ｜ 安裝、練習與同步

一、直接使用
更新前請從舊網站匯出 JSON 備份。瀏覽器依網址來源分開保存資料，換網站、裝置或瀏覽器時請自行匯入。別清除原站資料。
解壓縮後將 index.html、vendor 整個資料夾和其餘網站檔案放在 GitHub Pages 的發布目錄。若選 main / (root)，index.html 就放在 main 最外層。不要只上傳 ZIP。README-V12.txt 和 setup 資料夾不用上傳。無需安裝 Node 或執行建置。
開啟 HTTPS 網址，第一次請保持連網直到離線快取完成。若仍看到舊版，關閉所有舊分頁再重開。右上角「？」提供安裝指引。
未登入時為訪客。成績和重播保存在本機 IndexedDB，純計時不生成步數或分段。統計與建議均使用本地程式，無 AI API 或 Token 用量。

二、練習
白頂、綠前、紅右、黃底。公式庫選擇 Case 和公式後開始練習，特訓可直接選 C、F、O、P。未連線時可用虛擬魔方。歷史頁可設定 Sub 秒數，分段建議需要完整還原資料。
威龍 V10 AI 請先還原、喚醒並中斷其他 App 的連線。在支援 Web Bluetooth 的桌機或 Android Chrome 開啟網站，按「連接魔方」並選取裝置。保持白頂綠前靜止，再按「校正持方」。依打亂逐步轉動，轉錯請依畫面提示復原。階段完成時若實體尚未復原，請先還原再進入下題。
同一分頁內切換功能會保留連線。重新整理、切到背景、訊號中斷或裝置關機可能需要重連。若掉步請先還原並重新同步。姿態重播需裝置實際傳送姿態資料，轉體判斷為估算。不同韌體可能需要實機調整。

三、Supabase 已填入公開設定
本版已設定專案 ilbetqnhfmlvwftrcctj。已執行 setup/setup.sql 則不必重新執行。
在 Supabase 的 Authentication → URL Configuration，將 Site URL 設為下方網址，並在 Redirect URLs 加入同一網址，保留原本需要的其他網址。
https://shaoenniweb.github.io/Twistlab/
使用上方網址開啟，請勿加上 index.html。確認已啟用 Email 登入，使用同一瀏覽器開啟驗證信。Google 登入須另設定 OAuth。
3. 開啟 Email 密碼登入，依需要設定信箱驗證與 SMTP。若要使用 Google，建立 Google OAuth 網頁用戶端，授權重新導向 URI 使用 Supabase 顯示的回呼網址，通常是 https://PROJECTREF.supabase.co/auth/v1/callback 。將 Google Client ID 和 Secret 只填入 Supabase 的 Google 供應商設定。
5. 重新部署自己的網站並連網重開。此設定只影響你部署的副本。點「訪客 · 登入」，登入後可在「我的帳號」預覽並匯入同一瀏覽器的訪客成績。訪客與各帳號分別保存，本機仍會留存資料。
6. 測試一筆成績，在另一台裝置登入同帳號驗證同步，再測試離線新增後重新連網。避免兩端同時編輯同一筆，較晚的修改可能覆蓋先前版本。定期另存 JSON。
姿態預設同步最近 500 次並保留 PB 及收藏，可在帳號調整。雲端用量估算不等於專案實際餘額，請查看 Supabase 的用量和方案。網站不會自行升級付費方案。
參考 https://supabase.com/docs/guides/auth/social-login/auth-google
https://supabase.com/docs/guides/auth/redirect-urls
