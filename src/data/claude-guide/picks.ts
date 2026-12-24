/** 第 2 章「先用哪一個」：建議是依官方定位整理給新手的起點，不是評比。 */
export const picks = [
  { task: "把一大堆短文分類、抓欄位", model: "Haiku 5.5", effort: "先用預設", why: "事情簡單、數量多，官方定位就是做這類工作，也比較省用量。做完抽查十則，錯太多再換 Sonnet。" },
  { task: "改寫、摘要、日常問答", model: "Sonnet 5.6", effort: "先用預設", why: "速度和能力最平衡，免費版也能用。平常用這個就好。" },
  { task: "讀很多篇文獻，整理和比較", model: "Opus 5.6", effort: "先用預設，漏看檔案再調高", why: "要讀很多份，還要找出互相矛盾的地方。需要 Pro 以上；免費版先用 Sonnet，一次給少一點。每一筆引用都要自己核對。" },
  { task: "做一個網頁或互動小工具", model: "Opus 5.6", effort: "先用預設", why: "Pro、Max、Ultra 的 Claude Code，預設就是它。小修改可以換 Sonnet，比較省額度。免費版在 Claude 裡做小互動頁，用 Sonnet 就能開始。" },
  { task: "跑好幾小時的大工程", model: "Fable 5.2", effort: "先用選單上標 Default 的", why: "先用 Opus 試。資料都給夠了還是做不好，再換它。Pro 要另外付費；Max 和 Ultra 最多用到每週額度的一半。" },
  { task: "判斷病人該怎麼處理", model: "都不要直接用", effort: "不適用", why: "四個模型都會說錯。臨床判斷由合格的醫療人員負責。AI 可以幫忙整理公開資料，但不能放病人資料。" },
];
