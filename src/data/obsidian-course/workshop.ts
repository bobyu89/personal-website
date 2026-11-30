/**
 * Obsidian 研究筆記課：實體工作坊。帶學員一路做完：裝好 Obsidian 和 Zotero → 裝 ZotMax →
 * 申請 OpenRouter API key → 跑設定精靈 → 請 AI 寫讀書筆記 → 自己查核。
 *
 * 截圖來源：
 * - ws-*：Bob 的 Windows 11 電腦實際操作（2026-11-30）：Zotero 10.0.6、ZotMax 0.39.0、Obsidian 1.15.0、Chrome。
 *   原始檔不進 repo；標註設定在 scripts/obsidian-shots/workshop-spec.json。畫面上的字照 notes.md 一字不差抄。
 * - ob-*：雲端環境實際操作 Obsidian 1.15.1（介面跟 Windows 相同）。
 * - zm-*：工具準備站的截圖（public/img/zotmax/）。
 * 時間有彈性，不卡死；每一步都可以停下來等大家。
 */

export interface WsStep {
  part: number;
  title: string;
  do: string[];
  img: string;
  /** 圖在哪個資料夾：oc＝obsidian-course，zm＝zotmax */
  from?: "oc" | "zm";
  note?: string;
  warn?: string;
  /** 這一頁另外列出三篇示範文獻的 DOI */
  dois?: boolean;
}

export const wsParts = [
  { no: 1, title: "裝好 Obsidian 和 Zotero" },
  { no: 2, title: "裝 ZotMax" },
  { no: 3, title: "申請 OpenRouter API key" },
  { no: 4, title: "跑設定精靈" },
  { no: 5, title: "讓 AI 寫讀書筆記" },
  { no: 6, title: "自己查核" },
  { no: 7, title: "之後怎麼用" },
];

/** 開場的三條規則 */
export const wsRules = [
  { t: "不放病人資料", d: "筆記、Zotero、送給 AI 的內容，都不能有病人資料，去掉名字的也不行。" },
  { t: "API key 不外流", d: "它跟信用卡一樣，誰拿到誰就能用。不要貼到群組、簡報或截圖裡。" },
  { t: "AI 寫的是初稿", d: "每一句都要對回原文。今天最後一段就是在練這件事。" },
];

/** 三篇開放取用的示範文獻（跟課前準備頁相同） */
export const demoDois = [
  { doi: "10.1001/jamanetworkopen.2021.38911", what: "Montero-Odasso 等（2021），跌倒預防臨床指引的系統性回顧，JAMA Network Open" },
  { doi: "10.1136/bmjoq-2024-003006", what: "Spoon 等（2024），醫院跌倒預防措施的導入策略，BMJ Open Quality" },
  { doi: "10.1186/s12877-024-04882-w", what: "Xiong 等（2024），長者害怕跌倒的盛行率與危險因子，BMC Geriatrics" },
];

export const wsSteps: WsStep[] = [
  /* 1 裝好 Obsidian 和 Zotero */
  {
    part: 1,
    title: "下載 Obsidian",
    do: ["打開 obsidian.md/download", "按「Download for Windows」（Mac 會顯示 Mac 版）", "照一般程式安裝"],
    img: "ws-ob-download",
    note: "線上課已經裝好的，這一段可以跳過，幫旁邊的人。",
  },
  {
    part: 1,
    title: "建立儲存庫",
    do: ["打開 Obsidian，選「建立新的儲存庫」→「建立」", "儲存庫名稱：研究筆記", "位置：按「瀏覽」"],
    img: "ob-02-vault",
  },
  {
    part: 1,
    title: "位置選「文件」",
    do: ["左邊點「文件」", "按「選擇資料夾」", "回到 Obsidian，按「建立」"],
    img: "ws-ob-picker",
    note: "路徑會是 C:\\Users\\你的名字\\Documents\\研究筆記。等一下 ZotMax 要找到它。",
  },
  {
    part: 1,
    title: "建 PARA 四個資料夾",
    do: ["按「新增資料夾」", "建「1 專案」「2 領域」「3 資源」「4 封存」"],
    img: "ob-04-new-folder",
    note: "ZotMax 會自己多建一個「Zotero」資料夾，放文獻筆記。",
  },
  {
    part: 1,
    title: "下載 Zotero 10",
    do: ["打開 zotero.org/download", "左邊下載 Zotero 10，照一般程式安裝", "右邊的 Connector 也裝起來"],
    img: "zm-01-zotero-win",
    from: "zm",
  },
  {
    part: 1,
    title: "放三篇文獻進 Zotero",
    do: ["① 按上方的魔術棒", "② 貼上 DOI，按 Enter", "三篇都加進來"],
    img: "ws-add-doi",
    dois: true,
    note: "有開放取用的 PDF，Zotero 會自動下載。",
  },

  /* 2 裝 ZotMax */
  {
    part: 2,
    title: "下載 ZotMax（.xpi 檔）",
    do: ["打開 ZotMax 的下載頁", "在 Assets 點 zotero-bridge-x.y.z.xpi", "存在「下載」資料夾，不用解壓縮"],
    img: "zm-03-zotmax-release",
    from: "zm",
    warn: "用 Firefox：在連結上按右鍵 →「另存連結為…」。",
  },
  {
    part: 2,
    title: "打開附加元件",
    do: ["Zotero 上方選單：工具", "附加元件"],
    img: "zm-04-tools-menu",
    from: "zm",
  },
  {
    part: 2,
    title: "從檔案安裝",
    do: ["右上角的齒輪", "Install Plugin From File…"],
    img: "zm-05-gear",
    from: "zm",
  },
  {
    part: 2,
    title: "選剛剛下載的 .xpi",
    do: ["到「下載」資料夾", "選 zotero-bridge-x.y.z.xpi", "按 Open（開啟）"],
    img: "zm-06-pick-xpi",
    from: "zm",
  },
  {
    part: 2,
    title: "裝好了",
    do: ["清單出現 ZotMax", "開關是藍色＝啟用"],
    img: "zm-07-installed",
    from: "zm",
    note: "裝好後 ZotMax 會打開設定精靈。先把它放著，我們先去拿 API key。",
  },

  /* 3 OpenRouter */
  {
    part: 3,
    title: "到 OpenRouter 註冊",
    do: ["打開 openrouter.ai", "右上角按「Sign up」"],
    img: "ws-or-home",
    note: "OpenRouter：一個帳號，就能用很多家公司的 AI 模型，也有免費的。",
  },
  {
    part: 3,
    title: "用 Google 帳號登入",
    do: ["四個圖示裡，按 Google 的「G」", "選你的 Google 帳號"],
    img: "ws-or-signin",
    note: "沒有 Google 帳號也可以在下面填 email。",
  },
  {
    part: 3,
    title: "到 API keys 頁",
    do: ["左邊選「Keys」", "右上角按「+ New key」"],
    img: "ws-or-keys",
    warn: "剛登入第一次按建立，如果跳出「No user or org id found in auth cookie」：重新整理頁面，再按一次。",
  },
  {
    part: 3,
    title: "填名稱、到期、額度上限",
    do: ["① Name：AI課程", "② Expiration：30 days", "③ Credit limit：選 Custom amount，填 1"],
    img: "ws-or-create",
    note: "三個都是必填。額度上限設 1 美元：就算不小心用到付費模型，最多花 1 美元。",
  },
  {
    part: 3,
    title: "按 Create",
    do: ["往下捲", "④ 按「Create」"],
    img: "ws-or-create2",
  },
  {
    part: 3,
    title: "立刻複製、存好",
    do: ["① sk-or-v1- 開頭的 key 只顯示這一次", "② 按右邊的複製鈕", "先貼到記事本或密碼管理程式"],
    img: "ws-or-key-once",
    warn: "畫面寫著 You will not be able to see it again. 忘了存就刪掉重建一把。",
  },
  {
    part: 3,
    title: "要不要儲值？先不用",
    do: ["免費模型：沒儲值時每天 50 次，上課夠用", "累計儲值滿 10 美元，免費模型每天 1,000 次", "要儲值時，Credits 頁按「Add credits」"],
    img: "ws-or-credits",
    note: "額度來源：OpenRouter 官方文件 Limits（2026-11-30）。",
  },

  /* 4 設定精靈 */
  {
    part: 4,
    title: "第 1 步　歡迎",
    do: ["回到 Zotero 的「ZotMax 設定精靈」", "一共 6 步，大約 3 分鐘", "按「開始設定」"],
    img: "ws-wiz1",
    note: "精靈被 Zotero 蓋住了：從工作列切回來。關掉了：ZotMax 按鈕 › 快速指令（Ctrl+Shift+P）› 打「設定精靈」。",
  },
  {
    part: 4,
    title: "第 2 步　選一個起點",
    do: ["選「研究生引導」（建議新手）", "按「下一步」"],
    img: "ws-wiz2",
    note: "研究生引導：找文獻與寫作留給你自己，整理、評讀和搜尋連結照常幫你。",
  },
  {
    part: 4,
    title: "第 3 步　筆記要放在哪裡？",
    do: ["① 選「Obsidian」", "② 按「選擇資料夾…」，選「文件」裡的「研究筆記」", "③ 看到「是 Obsidian vault」就對了", "④ 按「下一步」"],
    img: "ws-wiz3",
    warn: "要選「研究筆記」那一層，不是裡面的子資料夾。",
  },
  {
    part: 4,
    title: "第 4 步　AI 文獻筆記",
    do: ["① 服務商選「OpenRouter（有免費模型）」", "② API key 欄貼上剛剛複製的 key", "③ 按「儲存並繼續」"],
    img: "ws-wiz4",
    note: "這一步沒有選模型的地方，先用預設的免費模型。之後想換，在設定裡改。",
  },
  {
    part: 4,
    title: "第 5 步　同步一篇看看",
    do: ["① 按「同步這一篇」", "這次不呼叫 AI，不花錢", "看到「已寫入 Obsidian」，② 按「下一步」"],
    img: "ws-wiz5",
    note: "key 能不能用，要等第一次產生 AI 筆記才知道。",
  },
  {
    part: 4,
    title: "第 6 步　設定好了",
    do: ["記住這幾個入口：工具列的 ZotMax 按鈕、右側面板、快速指令 Ctrl+Shift+P", "按「完成」"],
    img: "ws-wiz6",
  },

  /* 5 AI 寫讀書筆記 */
  {
    part: 5,
    title: "在文獻上按右鍵",
    do: ["選一篇文獻，按右鍵", "① ZotMax", "② 「同步到 Notion + Obsidian（沒有 AI 筆記才產生）」"],
    img: "ws-menu",
    note: "名稱寫著 Notion，但只接 Obsidian 也是選這一項：沒有接 Notion 會自動跳過。「只同步到 Obsidian」不會叫 AI。",
  },
  {
    part: 5,
    title: "等 AI 寫完",
    do: ["右下角顯示「AI 產生筆記中…」", "一篇大約 1 到 3 分鐘", "完成後會跳出提示，寫著完成幾筆"],
    img: "ws-generating",
    note: "趁等的時候，打開那篇的 PDF 看一下摘要，等一下要對照。",
  },
  {
    part: 5,
    title: "在 Obsidian 打開",
    do: ["左邊「Zotero」資料夾裡多了文獻筆記", "① 研究設計、場域、證據等級", "② 一句話　③ PICO　④ 評讀初稿"],
    img: "ws-note1",
  },
  {
    part: 5,
    title: "往下看",
    do: ["主要發現、下一步", "① 點開「AI 文獻筆記」：AI 寫的完整內容", "② 「✍️ 我的筆記」：你的想法寫這裡"],
    img: "ws-note2",
    note: "重新同步不會蓋掉「我的筆記」。",
  },

  /* 6 查核 */
  {
    part: 6,
    title: "AI 也會寫錯",
    do: ["這篇是系統性回顧", "① AI 卻在括號裡寫 prospective cohort studies", "② 可引用句附頁碼：一句一句對回 PDF"],
    img: "ws-note3",
    warn: "這是實際產生的筆記，不是故意做的錯誤。AI 寫的是初稿，判斷是你的。",
  },
  {
    part: 6,
    title: "換你查核",
    do: ["挑一句可引用句，打開 PDF 找到它", "挑一個數字，確認跟原文一樣", "挑一個結論，確認作者真的這樣說", "對不上的，寫在「我的筆記」"],
    img: "ws-note3",
  },

  /* 7 之後怎麼用 */
  {
    part: 7,
    title: "想換模型、換 key",
    do: ["Zotero：編輯 › 設定 › ZotMax › AI", "① 服務商　② API key", "③ 模型：空白時用 openrouter/free"],
    img: "ws-settings",
    note: "openrouter/free 每次自動挑一個免費模型：不用錢，但品質比較不穩定。",
  },
  {
    part: 7,
    title: "免費模型從哪裡來",
    do: ["openrouter/free：免費模型的路由", "每次從免費模型裡挑一個來用", "筆記最上面的屬性會記下這次用了哪一個"],
    img: "ws-or-free",
    warn: "免費模型的提供者可能保留你送出的內容，ZotMax 也會送出 PDF 全文。只放開放取用或你自己的文獻。",
  },
];

/** 收尾：每天的流程 */
export const dailyFlow = [
  "在 PubMed 看到好文獻：用 Connector 存進 Zotero",
  "在 Zotero 按右鍵 › ZotMax › 同步：AI 先寫讀書筆記",
  "到 Obsidian 讀筆記，一句一句對回原文",
  "在「我的筆記」寫你的想法，用 [[ ]] 連到其他筆記",
  "寫報告時，從筆記拿出來用（第二大腦的「表達」）",
];

export const wsCheck = [
  "Obsidian 有「研究筆記」儲存庫，裡面有 Zotero 資料夾",
  "Zotero 有三篇示範文獻",
  "ZotMax 設定精靈跑完（Obsidian＋OpenRouter）",
  "至少一篇有 AI 讀書筆記",
  "查核過一句可引用句、一個數字",
];
