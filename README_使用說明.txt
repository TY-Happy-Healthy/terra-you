Terra & You 森林探索式個人作品集網站

本機預覽：解壓縮完整資料夾，使用 Chrome 或 Edge 開啟 mywebsite.html（森林島）或 index.html（數位名片）。不需額外安裝套件或連線至外部 CDN。

部署：先備份原 GitHub Repository。確認所有照片、個人介紹與課程投影片皆適合公開，特別是童年照片及小組成員資料；目前版本供本機預覽。部分學號與組員姓名已對可搜尋 PDF 文字嘗試遮蔽，但並非完整隱私審查。請自行確認每頁圖片，不宜公開的素材應移除或改為安全版本。
建議透過 GitHub Desktop Clone 原 terra-you 專案，將本資料夾內的檔案（含 images、reports、.nojekyll）複製進本機儲存庫根目錄，Commit to main，再 Push origin。不要多包一層 terra_site 資料夾。GitHub Pages 保持 main / (root)。檔案數量較多，不建議在瀏覽器一次拖入所有圖片。

網址：
數位名片：https://ty-happy-healthy.github.io/terra-you/
森林島首頁：https://ty-happy-healthy.github.io/terra-you/mywebsite.html

七個獨立 HTML 頁面：index.html、mywebsite.html、about.html、brand.html、works.html、reports.html、contact.html。
style.css：全站樣式；app.js：森林島、導覽、輪播等功能；data.js：圖片與報告資料；images/：品牌與作品圖片；reports/：簡報逐頁 PNG。

如要刪除或新增作品，修改 data.js 中對應項目並同步 images/；若移除童年照片，同時清空 child 陣列。若要移除報告，修改 courses 對應項目並移除其 reports 子資料夾。
目前電話、Email、社群維持未公開，不會自行填入私人資料。

2026-12-29 修訂版 V2：
・六種動物統一為原創 SVG 扁平插畫；保留探索與跳轉功能。
・關於我與作品藝廊改用較高品質原始照片，保留比例、限制放大。低解析度原圖無法憑空增加細節。
・家鄉輪播縮小；品牌頁移除輔助圖形與品牌延伸應用；Logo 作品只留一張；七件蒐藏品白底去背，2011 校服調整光照（保留布料紋理，可能仍有自然陰影）。
・導覽列 #2B8A84；所有頁面移除右上角 pattern2，數位名片移除右上角裝飾圖形，重新分配留白。
・以 Chromium 內嵌網頁測試（環境限制直接開啟本機檔案）：六種手機視窗尺寸名片皆無垂直溢出，JS 無錯誤；各相對檔案路徑均存在。正式部署前仍應實機確認。
