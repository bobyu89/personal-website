/**
 * 工具準備站的投影（帶著學員一步一步做）。圖都在 public/img/zotmax/，說明文字跟 zotmax-guide.ts 一致但更短。
 * layout：side＝左文右圖（直的、方的截圖）；stack＝上文下圖（很寬的截圖）。
 */

export interface DeckStep {
  part: number;
  title: string;
  do: string[];
  img: string;
  note?: string;
  warn?: string;
}

export const deckParts = [
  { no: 1, title: "下載與安裝" },
  { no: 2, title: "接上 Obsidian 和 Notion" },
  { no: 3, title: "AI 怎麼用" },
  { no: 4, title: "做出第一篇" },
];

export const deckSteps: DeckStep[] = [
  {
    part: 1,
    title: "下載 Zotero 10",
    do: ["打開 zotero.org/download", "按藍色的 Download，照一般程式安裝", "右邊的 Connector 也裝起來"],
    img: "zm-01-zotero-win",
    note: "Mac 也是同一頁，網站會自動認出你的電腦。",
  },
  {
    part: 1,
    title: "下載 Obsidian，建立 vault",
    do: ["打開 obsidian.md/download，下載安裝", "打開 Obsidian →「建立新的 vault」", "取名「研究筆記」，放在「文件」資料夾"],
    img: "zm-02-obsidian-win",
    note: "記住 vault 放在哪裡，等一下要用。",
  },
  {
    part: 1,
    title: "下載 ZotMax（.xpi 檔）",
    do: ["打開 ZotMax 的下載頁", "在 Assets 點 zotero-bridge-x.y.z.xpi", "存在「下載」資料夾，不用解壓縮"],
    img: "zm-03-zotmax-release",
    warn: "用 Firefox：在連結上按右鍵 →「另存連結為…」。",
  },
  {
    part: 1,
    title: "打開附加元件",
    do: ["Zotero 上方選單：工具", "附加元件（英文：Tools › Plugins）"],
    img: "zm-04-tools-menu",
  },
  {
    part: 1,
    title: "從檔案安裝",
    do: ["右上角的齒輪", "Install Plugin From File…"],
    img: "zm-05-gear",
  },
  {
    part: 1,
    title: "選剛剛下載的 .xpi",
    do: ["到「下載」資料夾", "選 zotero-bridge-x.y.z.xpi", "按 Open"],
    img: "zm-06-pick-xpi",
  },
  {
    part: 1,
    title: "裝好了",
    do: ["清單出現 ZotMax", "開關是藍色＝啟用", "之後 Zotero 會自動更新它"],
    img: "zm-07-installed",
    note: "裝好後，ZotMax 會自動打開設定精靈。",
  },
  {
    part: 2,
    title: "（用 Notion 的話）先準備 Notion",
    do: [
      "notion.so/profile/integrations → New integration，名稱 ZotMax",
      "複製 ntn_ 開頭的 token",
      "建一個空白資料庫 → ••• › Connections 加入 ZotMax",
      "••• › Copy link 複製資料庫連結",
    ],
    img: "zs-notion",
    warn: "token 跟密碼一樣，不要貼到群組或公開的地方。",
  },
  {
    part: 2,
    title: "設定精靈 ① 歡迎",
    do: ["一共 6 步，大約 3 分鐘", "按右下角「開始設定」"],
    img: "zm-08-wiz1",
  },
  {
    part: 2,
    title: "設定精靈 ② 選模式",
    do: ["新手選「研究生引導」", "按「下一步」"],
    img: "zm-09-wiz2",
    note: "研究生引導：找文獻和寫作留給你自己，整理和評讀交給它。",
  },
  {
    part: 2,
    title: "設定精靈 ③ 筆記放哪裡",
    do: ["選「兩個都要」（或只選一個）", "Obsidian：按「選擇資料夾…」", "Notion：貼 token 和資料庫連結 → 測試連線"],
    img: "zm-10-wiz3",
  },
  {
    part: 2,
    title: "選 vault 資料夾",
    do: ["到「文件」資料夾", "選 vault 的那一層（例如「研究筆記」）", "按 Open，看到「是 Obsidian vault」就對了"],
    img: "zm-11-pick-vault",
    warn: "不要選到裡面的子資料夾。",
  },
  {
    part: 3,
    title: "API key 是什麼",
    do: [
      "一串很長的密碼：讓 ZotMax 用你的帳號去叫 AI",
      "像綁了帳戶的外送會員卡：它幫你點，筆記直接送進 Obsidian",
      "用多少付多少，要先儲值；跟 Plus、Pro 月費是分開的兩本帳",
      "誰拿到就能花你的錢：只顯示一次，不要外流",
    ],
    img: "zs-ai",
    note: "不想處理也沒關係：網頁版 AI（複製貼上）一樣做得出 AI 筆記。",
  },
  {
    part: 3,
    title: "先決定：要不要申請？",
    do: [
      "上課、偶爾讀幾篇：「不用 key：網頁版 AI」，今天用這個",
      "想自動、不花錢：OpenRouter 免費 key，每天約 50 篇",
      "論文要讀很多篇：Claude 或 OpenAI 選一家，先儲值",
    ],
    img: "zm-13-wiz4-noapi",
    note: "選了之後隨時可以在 ZotMax 設定裡改。",
    warn: "不管哪一種，都不要送病人資料。",
  },
  {
    part: 3,
    title: "Claude ① 進到 API 金鑰頁",
    do: ["登入 platform.claude.com", "先到 Billing 儲值（最小金額就好）", "左邊選「API 金鑰」", "右上角按「建立金鑰」"],
    img: "ak-anthropic-1",
    warn: "沒儲值的 key 建好了也叫不動。",
  },
  {
    part: 3,
    title: "Claude ② 選其他地方",
    do: ["要拿到一把 API 金鑰，選「其他地方」", "另外三種是工程師用、不需要金鑰的登入方式"],
    img: "ak-anthropic-2",
  },
  {
    part: 3,
    title: "Claude ③ 填名稱、到期",
    do: ["名稱：看得懂用途的名字（例如 AI課程）", "到期時間：預設 30 天，照進度調整", "範圍：預設工作區", "按「建立金鑰」"],
    img: "ak-anthropic-3",
    note: "名稱取清楚，以後才分得出哪一把是哪裡用的。",
  },
  {
    part: 3,
    title: "Claude ④ 複製、存好",
    do: ["sk-ant- 開頭的金鑰只顯示這一次", "按「複製金鑰」，貼到安全的地方", "存好了才按「完成」"],
    img: "ak-anthropic-4",
    warn: "忘了存：刪掉這一把，再建一把新的就好。",
  },
  {
    part: 3,
    title: "OpenAI ① 進到 API keys",
    do: ["登入 platform.openai.com", "左下角有「Add credits」＝還沒儲值，先儲值", "左邊選「API Keys」", "右上角「Create new secret key」"],
    img: "ak-openai-1",
  },
  {
    part: 3,
    title: "OpenAI ② 名稱與有效期限",
    do: ["Name：看得懂用途的名字（例如 AI課程）", "Project：預設的 Default project", "有效期限一定要選，才能建立"],
    img: "ak-openai-2",
  },
  {
    part: 3,
    title: "OpenAI 注意：不要選「永不」",
    do: ["選「永不」會跳出紅色安全警告", "長期有效的金鑰一旦外流，風險很高", "課程練習選 30 天，用完就刪"],
    img: "ak-openai-warn",
  },
  {
    part: 3,
    title: "OpenAI ③ 確認後建立",
    do: ["有效期限：30 天", "Permissions：預設的 All", "按「Create secret key」"],
    img: "ak-openai-3",
  },
  {
    part: 3,
    title: "OpenAI ④ 複製、存好",
    do: ["sk-proj- 開頭的 key 只顯示這一次", "按「Copy」，貼到安全的地方", "存好了才按「Done」"],
    img: "ak-openai-4",
    warn: "忘了存：列表右邊按垃圾桶刪掉，再建一把。",
  },
  {
    part: 3,
    title: "貼回 ZotMax",
    do: ["回到設定精靈第 4 步", "服務商選你申請的那一家", "貼上 key →「儲存並繼續」", "拿一篇文獻試一次 AI 筆記"],
    img: "zm-12-wiz4-key",
    warn: "存在密碼管理程式；不要貼到群組、簡報或截圖裡。",
  },
  {
    part: 4,
    title: "用 PMID 把文獻加進 Zotero",
    do: ["按上方的魔杖按鈕", "貼上 PMID 或 DOI，按 Enter", "有全文 PDF 的，拖到那一筆文獻上"],
    img: "zm-14-wand",
  },
  {
    part: 4,
    title: "文獻進到 Zotero 了",
    do: ["清單裡出現標題、作者", "點一篇，右邊是書目資料"],
    img: "zm-15-library",
  },
  {
    part: 4,
    title: "同步到 Obsidian 和 Notion",
    do: ["選取文獻（可以一次很多篇）", "工具列的 ZotMax 按鈕", "同步到 Notion + Obsidian（或只同步到 Obsidian）"],
    img: "zm-16-sync-menu",
  },
  {
    part: 4,
    title: "打開 Obsidian 看看",
    do: ["vault 裡多了 Zotero 資料夾", "「00 首頁」告訴你下一篇讀哪篇", "總覽：讀了幾篇、AI 筆記幾篇"],
    img: "zm-17-obsidian-home",
  },
  {
    part: 4,
    title: "產生 AI 筆記（免 API key）",
    do: ["在文獻上按右鍵", "ZotMax ›「AI 筆記（複製貼上，免 API key）」"],
    img: "zm-18-rightclick",
  },
  {
    part: 4,
    title: "複製 → 貼到 AI → 貼回來",
    do: ["① 複製提示詞", "② 開 ChatGPT 或 Claude，貼上送出", "③ 把 AI 的回答整段貼回來"],
    img: "zm-19-manual-ai",
    warn: "書目、摘要會送到你選的 AI 網站。含病人資料的不要用。",
  },
  {
    part: 4,
    title: "ZotMax 自動檢查",
    do: ["看到兩個 ✓：格式對了", "填上用的是哪個 AI", "按「儲存 AI 筆記並同步」"],
    img: "zm-20-pasted",
  },
  {
    part: 4,
    title: "可引用句逐句對回原文",
    do: ["右邊面板：重點自動整理好", "可引用句對得上原文的才打 ✅", "對不上的，第 3 站一起找原因"],
    img: "zm-21-saved",
  },
  {
    part: 4,
    title: "成果：一頁看完一篇文獻",
    do: ["研究設計、樣本數、證據等級一眼看完", "下面是一句話、PICO、評讀初稿", "評讀是 AI 的初稿，要自己核對"],
    img: "zm-22-ai-note",
  },
  {
    part: 4,
    title: "主要發現、下一步、我的筆記",
    do: ["主要發現附數字和信賴區間", "「✍️ 我的筆記」寫自己的想法", "重新同步不會蓋掉你寫的"],
    img: "zm-23-ai-note2",
  },
];

export const deckCheck = [
  "Zotero 裡看得到 ZotMax（開關是藍色）",
  "Obsidian 的 vault 裡有 Zotero 資料夾",
  "（用 Notion 的話）資料庫裡多了文獻",
  "至少一篇文獻有 AI 筆記",
];
