/**
 * 工具準備站：Zotero＋ZotMax＋Obsidian＋Notion，從下載到第一篇 AI 筆記。
 * 截圖都是實際操作 Zotero 10.0、ZotMax 0.39.0、Obsidian 1.15 時截的（2026 年 11 月），
 * 標註圖在 public/img/zotmax/，產生方式見 scripts/annotate.py。
 */

export const guideMeta = {
  title: "工具準備站：從下載到第一篇 AI 筆記",
  sub: "Zotero、ZotMax、Obsidian、Notion 一次裝好、接好，做出第一份文獻筆記",
  version: "截圖版本：Zotero 10.0、ZotMax 0.39.0、Obsidian 1.15（2026 年 11 月）",
};

export interface Shot {
  img: string;
  alt: string;
  caption?: string;
  /** 只在某一種電腦顯示 */
  os?: "win" | "mac";
}

export interface Step {
  id: string;
  title: string;
  /** 一句話說這一步在做什麼 */
  why: string;
  items: string[];
  shots: Shot[];
  tip?: string;
  warn?: string;
  links?: { label: string; href: string }[];
}

export interface Part {
  id: string;
  no: string;
  title: string;
  lede: string;
  steps: Step[];
}

export const tools = [
  {
    name: "Zotero",
    role: "書櫃",
    what: "收文獻的免費軟體。把 PubMed、期刊網站上的文章一鍵收進來，書目、PDF、劃線都在這裡。",
  },
  {
    name: "ZotMax",
    role: "把書頁變成筆記的咒語",
    what: "裝在 Zotero 裡的外掛（Bob 寫的）。把 Zotero 裡的文獻整理成 Obsidian 筆記和 Notion 資料庫，也能請 AI 先寫一份研讀筆記。",
  },
  {
    name: "Obsidian",
    role: "思考的筆記本",
    what: "免費的筆記軟體，筆記是你電腦裡的檔案。適合寫自己的想法、把不同文獻連起來。",
  },
  {
    name: "Notion",
    role: "文獻總表",
    what: "線上的資料庫。每篇文獻一列，可以依研究設計、年份、評讀結果排序和篩選。",
  },
];

/** Obsidian 和 Notion 怎麼連動 */
export const linkage = [
  "Obsidian 和 Notion 不會直接互相同步；兩邊都是由 Zotero 經過 ZotMax 寫進去的。",
  "Zotero 是唯一的資料來源：要新增或修改文獻，就在 Zotero 做，再按一次同步，兩邊會一起更新。",
  "你在 Obsidian 筆記裡「✍️ 我的筆記」底下寫的字，重新同步不會被蓋掉。",
  "Notion 那頁會有 Obsidian 的連結，Obsidian 筆記裡也有回到 Zotero 的連結，三邊點來點去都找得到同一篇。",
  "只想用其中一個也可以：只用 Obsidian（筆記都在自己電腦），或只用 Notion（手機、平板也方便看）。",
];

export const parts: Part[] = [
  {
    id: "install",
    no: "1",
    title: "下載與安裝",
    lede: "三個軟體都免費。Notion 是網頁服務，註冊帳號就能用，不用安裝。",
    steps: [
      {
        id: "zotero",
        title: "下載 Zotero 10",
        why: "Zotero 是書櫃，後面所有東西都從這裡出發。",
        items: [
          "打開 zotero.org/download，網站會自動認出你的電腦。",
          "按藍色的 Download 下載，照一般程式安裝。",
          "同一頁右邊的 Connector 也裝起來：之後在 PubMed 或期刊網站按一下就能把文章收進 Zotero。",
          "打開 Zotero，在「說明 › 關於 Zotero」確認版本是 10 開頭。",
        ],
        shots: [
          { img: "zm-01-zotero-win", alt: "Zotero 下載頁（Windows）：左邊是 Download 按鈕，右邊是 Install Chrome Connector 按鈕", os: "win" },
          { img: "zm-01-zotero-mac", alt: "Zotero 下載頁（Mac）：Zotero 10 for Mac 的 Download 按鈕", os: "mac" },
        ],
        links: [{ label: "Zotero 下載頁", href: "https://www.zotero.org/download/" }],
      },
      {
        id: "obsidian",
        title: "下載 Obsidian，建立 vault",
        why: "Vault 就是 Obsidian 存筆記的資料夾，等一下要告訴 ZotMax 它在哪裡。",
        items: [
          "打開 obsidian.md/download，按紫色按鈕下載安裝。",
          "打開 Obsidian，按「建立新的 vault」，取個名字（例如「研究筆記」），選放在「文件」資料夾。",
          "記住這個資料夾的位置。",
        ],
        shots: [
          { img: "zm-02-obsidian-win", alt: "Obsidian 下載頁（Windows）：Download for Windows 按鈕", os: "win" },
          { img: "zm-02-obsidian-mac", alt: "Obsidian 下載頁（Mac）：Download for macOS 按鈕", os: "mac" },
        ],
        tip: "忘了 vault 放哪裡：Obsidian 左下角按 vault 名稱 › 管理 vault，清單裡每個 vault 下面就是它的位置。",
        links: [{ label: "Obsidian 下載頁", href: "https://obsidian.md/download" }],
      },
      {
        id: "zotmax-dl",
        title: "下載 ZotMax（.xpi 檔）",
        why: "ZotMax 是 Zotero 的外掛，檔案是 .xpi。",
        items: [
          "打開 ZotMax 的下載頁。",
          "在 Assets 底下點 zotero-bridge-x.y.z.xpi 下載（x.y.z 是版本號）。",
          "檔案會在「下載」資料夾。不用解壓縮，也不要改檔名。",
        ],
        shots: [{ img: "zm-03-zotmax-release", alt: "GitHub 上的 ZotMax 下載頁，Assets 裡的 zotero-bridge-0.39.0.xpi 被圈起來" }],
        warn: "用 Firefox 的話，要在連結上按右鍵 →「另存連結為…」。直接點，Firefox 會把它當成自己的擴充功能。",
        links: [{ label: "ZotMax 下載頁", href: "https://github.com/bobyu89/ZotMax/releases/latest" }],
      },
      {
        id: "zotmax-install",
        title: "把 ZotMax 裝進 Zotero",
        why: "裝一次就好，之後 Zotero 會自動更新它。",
        items: [
          "Zotero 上方選單：工具 › 附加元件（英文介面：Tools › Plugins）。",
          "右上角齒輪 › Install Plugin From File…",
          "選剛剛下載的 .xpi，按 Open。",
          "清單出現 ZotMax、開關是藍色，就裝好了。",
        ],
        shots: [
          { img: "zm-04-tools-menu", alt: "Zotero 的工具選單，圈出「工具」和「附加元件」", caption: "① 工具 › ② 附加元件" },
          { img: "zm-05-gear", alt: "Plugins Manager 視窗，圈出右上角齒輪和 Install Plugin From File", caption: "① 齒輪 › ② Install Plugin From File…" },
          { img: "zm-06-pick-xpi", alt: "選檔案視窗，選取下載資料夾裡的 zotero-bridge-0.39.0.xpi，圈出 Open 按鈕" },
          { img: "zm-07-installed", alt: "Plugins Manager 出現 ZotMax，開關是藍色" },
        ],
      },
    ],
  },
  {
    id: "connect",
    no: "2",
    title: "接上 Obsidian 和 Notion",
    lede: "裝好 ZotMax 會自動打開「設定精靈」，一共 6 步，大約 3 分鐘。",
    steps: [
      {
        id: "notion-prep",
        title: "（要用 Notion 的話）先準備 Notion",
        why: "ZotMax 需要兩樣東西才能寫進 Notion：一個 token（通行證）和一個資料庫連結。先準備好，貼在記事本。",
        items: [
          "到 notion.so/profile/integrations 按 New integration，名稱填 ZotMax，類型選 Internal，按儲存。",
          "在 Internal Integration Secret 按 Show，複製 ntn_ 開頭的 token。",
          "在 Notion 新增一個空白的資料庫（Table），例如「Zotero 文獻資料庫」，欄位不用自己建。",
          "打開資料庫，右上角 ••• › Connections，加入剛剛的 ZotMax。少了這一步，ZotMax 沒有權限寫入。",
          "右上角 ••• › Copy link，複製資料庫連結。",
        ],
        shots: [{ img: "zs-notion", alt: "ZotMax 安裝精靈網頁上的 Notion 步驟：A 建立 integration、B 建立資料庫並分享給 integration" }],
        warn: "token 跟密碼一樣，不要貼到群組、簡報或任何公開的地方。",
        tip: "這一步可以省：先把一個 Notion 頁面用 Connections 分享給 ZotMax，之後在設定精靈按「找可以放資料庫的頁面」，ZotMax 會幫你建好資料庫。",
        links: [
          { label: "Notion integration 頁面", href: "https://www.notion.so/profile/integrations" },
          { label: "ZotMax 安裝精靈（逐步說明）", href: "https://bobyu89.github.io/ZotMax/#install" },
        ],
      },
      {
        id: "wizard",
        title: "跟著設定精靈走",
        why: "精靈會一步一步問你：要哪一種模式、筆記放哪裡、AI 怎麼用。",
        items: [
          "第 1 步：按「開始設定」。",
          "第 2 步：新手選「研究生引導」，按下一步。",
          "第 3 步：選「兩個都要」（或只選 Obsidian／Notion）。",
          "Obsidian：按「選擇資料夾…」，選你的 vault。看到「是 Obsidian vault」就對了。",
          "Notion：貼上 token 和資料庫連結，按「測試連線」。",
        ],
        shots: [
          { img: "zm-08-wiz1", alt: "ZotMax 設定精靈第 1 步：歡迎使用 ZotMax，圈出開始設定" },
          { img: "zm-09-wiz2", alt: "設定精靈第 2 步：選研究生引導" },
          { img: "zm-10-wiz3", alt: "設定精靈第 3 步：選兩個都要，選 vault 資料夾，貼 Notion token 和資料庫連結，按測試連線" },
          { img: "zm-11-pick-vault", alt: "選資料夾視窗：選文件資料夾裡的「我的研究vault」，按 Open" },
        ],
        tip: "要選的是 vault 的那一層資料夾（裡面有 .obsidian 隱藏資料夾的那層），不是裡面的子資料夾。",
      },
    ],
  },
  {
    id: "ai",
    no: "3",
    title: "AI 要怎麼用：API key 是什麼、怎麼申請，或完全不用",
    lede: "設定精靈第 4 步會問你 AI 怎麼用。這一段照順序走：先弄懂 API key 是什麼，再決定要不要申請；要申請的話，先儲值、再建 key、最後貼回 ZotMax。課堂上不申請也完全可以。",
    steps: [
      {
        id: "ai-what",
        title: "API key 是什麼",
        why: "一句話：API key 是一串很長的密碼，讓 ZotMax 這類程式用你的帳號去叫 AI，不用你自己開網頁、複製貼上。",
        items: [
          "打個比方：網頁版 ChatGPT、Claude 像自己去餐廳點餐，要坐在那裡等、自己端回來；API key 像一張綁了你帳戶的外送會員卡，交給 ZotMax，它就能幫你點，再把 AI 筆記直接送進 Obsidian。",
          "長相：Claude 的 key 是 sk-ant- 開頭，OpenAI 的是 sk-proj- 開頭，後面一長串英文數字。",
          "用多少付多少：照送出去和拿回來的字數（token）計費，跟 ChatGPT Plus、Claude Pro 的月費是分開的兩本帳。有訂閱，也不能拿來當 API key。",
          "所以要先在帳號裡儲值。沒儲值的 key 建好了也叫不動。",
          "誰拿到這串密碼，就能花你的錢。它只會顯示一次，不要貼在群組、簡報或截圖裡。",
        ],
        shots: [{ img: "zs-ai", alt: "ZotMax 安裝精靈網頁上「申請 AI 的 API 金鑰」的說明" }],
        tip: "不想處理這些也沒關係：選「不用 key：網頁版 AI（複製貼上）」，一樣做得出 AI 筆記。課堂上就用這個。",
      },
      {
        id: "ai-choose",
        title: "先決定：要不要申請？",
        why: "精靈第 4 步選一種就好，之後在 ZotMax 設定裡隨時可以改。不確定就先選第一種。",
        items: [
          "只是上課、偶爾讀幾篇：選「不用 key：網頁版 AI（複製貼上）」。把提示詞貼到 ChatGPT 或 Claude 網頁，再把回答貼回來。不用申請、不用花錢。",
          "想讓它自動產生、但不想花錢：用 OpenRouter 的免費模型。到 openrouter.ai/keys 用 Google 帳號登入，按 Create API Key，複製 sk-or- 開頭的金鑰。沒有儲值時每天約 50 篇。",
          "論文要讀很多篇、想要穩定品質：申請 Claude 或 OpenAI 的 API key，先儲值，依用量付費。兩家選一家就好，步驟在下面。",
        ],
        shots: [{ img: "zm-13-wiz4-noapi", alt: "設定精靈第 4 步：選「不用 key：網頁版 AI（複製貼上）」" }],
        warn: "免費模型的提供者可能保留送出的內容。不管用哪一種，都不要送任何病人資料。",
        links: [{ label: "OpenRouter Keys", href: "https://openrouter.ai/keys" }],
      },
      {
        id: "ai-billing",
        title: "要申請的話：先儲值",
        why: "key 本身不收錢，叫 AI 才收錢。帳號裡沒有餘額，key 建好了也叫不動，ZotMax 會一直失敗。",
        items: [
          "Claude：登入 platform.claude.com，到 Billing（帳單）頁面，加一筆額度。",
          "OpenAI：登入 platform.openai.com，左下角的「Add credits」按「Go to Billing」，加一筆額度。",
          "第一次先儲最小的金額試用，看看讀幾篇大概花多少，再決定要不要多儲。",
          "自動加值（auto-reload／auto recharge）先不要開，帳單比較不會嚇到你。",
        ],
        shots: [],
        tip: "兩家的後台都看得到用了多少錢（Usage），讀完一批文獻可以回去看一眼。",
        links: [
          { label: "Claude Console", href: "https://platform.claude.com" },
          { label: "OpenAI Platform", href: "https://platform.openai.com" },
        ],
      },
      {
        id: "ai-anthropic",
        title: "申請 Claude 的 API key（Anthropic）",
        why: "四個畫面就做完，大約 2 分鐘。",
        items: [
          "登入 platform.claude.com，左邊選「API 金鑰」，右上角按「建立金鑰」。",
          "跳出「您的程式碼在哪裡執行？」，選「其他地方」。另外三種（自己的電腦、雲端、CI 管線）是工程師用、不需要金鑰的登入方式，這裡用不到。",
          "名稱取一個看得懂用途的（例如「AI課程」），以後才分得出哪一把是哪裡用的；到期時間預設 30 天，可以照課程或論文進度調整；範圍用「預設工作區」；按「建立金鑰」。",
          "畫面會出現一整串 sk-ant- 開頭的金鑰。按「複製金鑰」，貼到安全的地方存好，確定存好了再按「完成」。關掉之後就再也看不到了。",
        ],
        shots: [
          { img: "ak-anthropic-1", alt: "Claude Console 的 API 金鑰頁面：左邊「API 金鑰」和右上角「建立金鑰」框起來", caption: "① 左邊選「API 金鑰」　② 右上角「建立金鑰」" },
          { img: "ak-anthropic-2", alt: "「連接至 Claude API」視窗，四個選項裡框起「其他地方」", caption: "① 選「其他地方」" },
          { img: "ak-anthropic-3", alt: "「建立 API 金鑰」視窗：名稱填 AI課程、到期時間 30 天、範圍預設工作區、建立金鑰按鈕", caption: "① 名稱　② 到期時間　③ 範圍　④ 建立金鑰" },
          { img: "ak-anthropic-4", alt: "「儲存您的 API 金鑰」視窗：提醒只顯示一次，複製金鑰和完成按鈕", caption: "① 只顯示這一次　② 複製金鑰　③ 存好才按完成" },
        ],
        warn: "金鑰只會顯示這一次。忘了存也不用緊張：回到這一頁把它刪掉，再建一把新的就好。",
        links: [{ label: "Claude Console", href: "https://platform.claude.com" }],
      },
      {
        id: "ai-openai",
        title: "申請 OpenAI 的 API key",
        why: "步驟跟 Claude 差不多，多一個「有效期限」一定要選。",
        items: [
          "登入 platform.openai.com，左邊選單點「API Keys」，右上角按「Create new secret key」。左下角如果有「Add credits」，代表還沒儲值，先儲值。",
          "Name 填一個看得懂用途的名字（例如「AI課程」）；Project 用預設的 Default project；「有效期限」一定要選才能建立：1 天、7 天、30 天、永不、自訂。",
          "選「永不」會跳出紅色的安全警告：長期有效的金鑰一旦外流，風險很高。課程練習建議選 30 天，用完就刪掉。",
          "Permissions 用預設的 All 就好，按「Create secret key」。",
          "畫面跳出「Save your key」，按「Copy」複製，貼到安全的地方存好，確定存好了再按「Done」。關掉視窗就再也看不到了。",
        ],
        shots: [
          { img: "ak-openai-1", alt: "OpenAI Platform 的 API keys 頁面：左邊 API Keys、右上角 Create new secret key、左下角 Add credits 框起來", caption: "① 左邊「API Keys」　② 右上角「Create new secret key」　③ 還沒儲值會看到「Add credits」" },
          { img: "ak-openai-2", alt: "Create new secret key 視窗：Name 填 AI課程，有效期限下拉選單有 1 天、7 天、30 天、永不、自訂", caption: "① Name　② 有效期限，一定要選" },
          { img: "ak-openai-warn", alt: "有效期限選「永不」時，下方出現紅色的安全警告", caption: "選「永不」會跳出安全警告：課程練習選 30 天就好" },
          { img: "ak-openai-3", alt: "有效期限選 30 天、Permissions 選 All，按 Create secret key", caption: "① 30 天　② Permissions 用 All　③ Create secret key" },
          { img: "ak-openai-4", alt: "Save your key 視窗：提醒只顯示一次，Copy 按鈕和 Done 按鈕", caption: "① 只顯示這一次　② Copy　③ 存好才按 Done" },
        ],
        warn: "跟 Claude 一樣只顯示一次。忘了存，就在列表右邊按垃圾桶刪掉，再建一把新的。",
        links: [{ label: "OpenAI API keys", href: "https://platform.openai.com/api-keys" }],
      },
      {
        id: "ai-paste",
        title: "把 key 貼回 ZotMax，之後怎麼保管",
        why: "最後一步：讓 ZotMax 拿到這張會員卡。",
        items: [
          "回到設定精靈第 4 步（精靈關掉了的話：ZotMax 按鈕 › 快速指令，搜尋「設定精靈」）。",
          "服務商選你申請的那一家（Claude／OpenAI／OpenRouter），把 key 貼進下面的欄位，按「儲存並繼續」。",
          "拿一篇文獻試一次 AI 筆記，成功了才算設定完成。",
          "保管：存在密碼管理程式或只有你看得到的筆記裡；不要貼在群組、簡報、雲端共用文件，也不要截圖。",
          "到期或懷疑外流：回到後台把那一把刪掉，建一把新的，再貼回 ZotMax。舊的刪掉就失效了。",
        ],
        shots: [{ img: "zm-12-wiz4-key", alt: "設定精靈第 4 步：選服務商，下面的欄位貼 API key" }],
      },
    ],
  },
  {
    id: "first",
    no: "4",
    title: "做出第一篇：從 PMID 到 AI 文獻筆記",
    lede: "以第 2 站挑的文獻為例。下面用的是 Shorr 等人（2012）的離床警報器研究。",
    steps: [
      {
        id: "add",
        title: "把文獻加進 Zotero",
        why: "最快的方法是用 PMID 或 DOI。",
        items: [
          "按 Zotero 上方的魔杖按鈕（Add Item by Identifier）。",
          "貼上 PMID（或 DOI），按 Enter，書目就進來了。",
          "有全文 PDF 的，把 PDF 拖到那一筆文獻上。AI 筆記讀全文會比只讀摘要完整。",
        ],
        shots: [
          { img: "zm-14-wand", alt: "Zotero 的魔杖按鈕，輸入框貼上 PMID 37679503" },
          { img: "zm-15-library", alt: "Zotero 文獻清單裡出現三篇文獻" },
        ],
      },
      {
        id: "sync",
        title: "同步到 Obsidian 和 Notion",
        why: "選好文獻，按一下 ZotMax，筆記就產生了。",
        items: [
          "在清單選取文獻（可以一次選很多篇）。",
          "按工具列的 ZotMax 按鈕（橋形圖示）› 同步到 Notion + Obsidian；只用 Obsidian 的選「只同步到 Obsidian」。",
          "打開 Obsidian：vault 裡多了 Zotero 資料夾，「00 首頁」告訴你下一篇讀哪篇。",
        ],
        shots: [
          { img: "zm-16-sync-menu", alt: "ZotMax 按鈕的選單，圈出同步到 Notion + Obsidian 和只同步到 Obsidian" },
          { img: "zm-17-obsidian-home", alt: "Obsidian 裡的 00 首頁：左邊是 ZotMax 建好的資料夾，右邊是「從這裡開始」和「總覽」" },
        ],
      },
      {
        id: "ai-note",
        title: "產生 AI 文獻筆記（免 API key）",
        why: "AI 先整理研究設計、樣本數、PICO 和評讀初稿，你再核對。",
        items: [
          "在文獻上按右鍵 › ZotMax › AI 筆記（複製貼上，免 API key）。",
          "① 按「複製提示詞」。② 按「開啟 ChatGPT」或「開啟 Claude」，貼上送出。",
          "③ 等 AI 寫完，按它回答下面的「複製」，整段貼回來。",
          "ZotMax 會自動檢查格式；填上用的是哪個 AI，按「儲存 AI 筆記並同步」。",
          "ZotMax 會把「可引用的句子」逐句對回原文，對得上的才打勾。",
        ],
        shots: [
          { img: "zm-18-rightclick", alt: "在文獻上按右鍵，ZotMax 子選單裡的 AI 筆記（複製貼上，免 API key）" },
          { img: "zm-19-manual-ai", alt: "AI 筆記（複製貼上）視窗：1 複製提示詞、2 打開 AI 網站、3 把回答貼回來" },
          { img: "zm-20-pasted", alt: "貼上 AI 回答後，ZotMax 顯示有分段的筆記本文、找到結構化資料" },
          { img: "zm-21-saved", alt: "Zotero 右側的 ZotMax 面板：重點、研究設計 RCT、樣本數 N = 27672，提示可引用句 3 句都對回原文" },
        ],
        warn: "提示詞會把書目、摘要（有的話還有全文）送到你選的 AI 網站。含病人資料、未發表的研究資料，不要用這個方式。",
      },
      {
        id: "result",
        title: "成果：一頁看完一篇文獻",
        why: "這就是第 3 站要讀、要評讀、要核對的那一頁。",
        items: [
          "最上面是「重點」看板：研究設計、樣本數、場域、證據等級。",
          "下面是一句話摘要、PICO、評讀初稿、主要發現。",
          "評讀是 AI 的初稿，要自己逐題核對；AI 摘要的每一句，第 3 站會一起對回原文。",
          "「✍️ 我的筆記」底下寫你自己的想法，重新同步不會被蓋掉。",
        ],
        shots: [
          { img: "zm-22-ai-note", alt: "Obsidian 裡的文獻筆記：重點看板顯示研究設計 RCT、樣本數 N = 27672、場域、證據等級 CEBM 2、JBI 等級 1.c" },
          { img: "zm-23-ai-note2", alt: "文獻筆記下半部：PICO、主要發現、下一步、文獻評讀表與 AI 文獻筆記的摺疊區塊、我的筆記" },
        ],
      },
    ],
  },
];

export const trouble = [
  { q: "Firefox 把 .xpi 當成自己的擴充功能", a: "在下載連結上按右鍵 →「另存連結為…」，存好後再到 Zotero 裝。" },
  { q: "附加元件清單裡看不到 ZotMax", a: "確認 Zotero 是 10 開頭的版本；舊版 Zotero 6、7 裝不了。" },
  { q: "選了資料夾，沒出現「是 Obsidian vault」", a: "選錯層了。要選 vault 本身那一層（裡面有 .obsidian 隱藏資料夾），不是 Zotero 子資料夾。" },
  { q: "Notion 測試連線失敗", a: "最常見的是資料庫沒有用 ••• › Connections 加入 ZotMax；其次是 token 複製不完整。" },
  { q: "OpenRouter 說今天的免費額度用完了", a: "免費模型每天約 50 篇，台灣時間早上 8 點重置。急的話改用網頁版 AI（複製貼上）。" },
  { q: "貼了 API key，AI 筆記還是失敗", a: "依序檢查：帳號有沒有儲值；key 有沒有複製完整（前後多了空白也不行）；key 是不是過期了。都沒問題的話，刪掉重建一把再貼一次。" },
  { q: "API key 忘了存", a: "看不回來了，但沒關係：回到 Claude 或 OpenAI 後台把那一把刪掉，建一把新的。" },
  { q: "設定精靈關掉了，想再打開", a: "按 ZotMax 按鈕 › 快速指令，搜尋「設定精靈」；或到 Zotero 設定 › ZotMax 自己調。" },
];
