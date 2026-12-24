import type { Chapter } from "./types";

const DOC = "真實畫面・官方網頁・2026-12-23";
const TERM = "真實畫面・終端機版 Claude Code・2026-12-23";

const ch: Chapter = {
  no: 17,
  part: "code",
  title: "進階：需要時再開",
  sub: "連接器、外掛、子代理、雲端、手機、排程、終端機，各自什麼時候用、怎麼開、怎麼關",
  goal: "前面的章節已經夠做完一份作品。這章當成查詢表：遇到需要再開一項，並且知道怎麼關掉。",
  time: "每項 5–15 分鐘",
  need: "付費方案（Pro 以上），已照 [第 11 章](claude-guide/11/) 裝好桌面版",
  output: "開好一項你真的需要的功能，也知道怎麼關掉它",
  steps: [
    {
      title: "先看你需不需要",
      why: "開越多，用量越大，要管的權限也越多。表裡沒有你的情況，這章可以先跳過。",
      do: [],
      table: {
        head: ["你遇到的情況", "用這個", "看哪一步"],
        rows: [
          ["一直從雲端硬碟、行事曆複製貼上", "連接器（MCP）", "步驟 2"],
          ["想一次裝好別人整理的整套技能", "外掛（plugin）", "步驟 3"],
          ["要讀很多檔案，對話塞太滿", "子代理（subagent）", "步驟 4"],
          ["想關掉電腦，讓它繼續做", "雲端", "步驟 5、6"],
          ["人在外面，想看家裡電腦的進度", "手機遙控（Remote Control）", "步驟 7"],
          ["同一件事每週都要做", "排程（Scheduled tasks）", "步驟 8、9"],
          ["桌面版不能裝，或想用 `/rewind` 選單", "終端機版", "步驟 10、11"],
        ],
      },
    },
    {
      title: "接上外部服務（MCP）",
      why: "什麼時候需要：資料在別的服務裡，你一直在複製貼上。MCP 是各種工具接上 AI 的共同規格，畫面上叫「連接器」。",
      do: [
        "① 在 Code 分頁，按輸入框旁的 **＋**",
        "② 選 **Add connectors**。看到的是 **Connectors** 的話，點進去選 **Browse connectors**",
        "③ 挑一個服務，登入並同意授權。權限怎麼選，看 [第 9 章](claude-guide/9/)",
      ],
      shots: [
        {
          alt: "按輸入框旁的加號，選單裡有 Add connectors",
          cap: "①在輸入框旁邊。選了②，才會看到可以挑的服務。",
          ui: {
            frame: "app",
            bar: "Code 分頁",
            main: [
              { t: "＋", k: "btn", n: 1 },
              { t: "Add connectors", k: "row", n: 2 },
              { t: "Add plugins", k: "row" },
              { t: "你要的服務", k: "row", r: "登入並授權", n: 3 },
            ],
          },
        },
        {
          img: "17-mcp",
          alt: "終端機版輸入 /mcp 後，列出兩個已經接上的服務",
          cap: "終端機版輸入 `/mcp`，可以看接了哪些服務（紅框）。你的清單會和圖上不同。",
          from: TERM,
        },
      ],
      note: "**怎麼關：**側邊欄點 **Customize** 或 **Plugins**，打開 **Connectors** 分頁，中斷連線。沒看到這個分頁，就到 **Your plugins** 裡找。",
    },
    {
      title: "裝一整包外掛（plugin）",
      why: "什麼時候需要：想一次裝好別人整理的技能和連接器。只想用自己的做法，寫一個 [Skill](claude-guide/8/) 就夠了。",
      do: [
        "按輸入框旁的 **＋** → **Add plugins**。看到的是 **Plugins** 的話，點進去選 **Browse plugins** 或 **Manage plugins**",
        "挑一個，先看說明和作者。外掛可以在你的電腦上執行指令，看不懂來源的不要裝",
        "選安裝範圍：你的帳號、這個專案，或只在這台電腦",
      ],
      shots: [
        {
          img: "17-docs-add-plugins",
          alt: "官方說明頁的安裝外掛段落，框出 Add plugins 和管理外掛的位置",
          cap: "這是官方說明頁。①安裝的入口：Add plugins。②停用和移除的位置：Plugins 裡的 Manage plugins。",
          from: DOC,
        },
      ],
      note: "**怎麼關：**按 **＋** → **Plugins** → **Manage plugins**，停用或移除。也可以從側邊欄的 **Customize** 或 **Plugins** 進去。",
    },
    {
      title: "請子代理分頭讀檔案（subagent）",
      why: "什麼時候需要：一次要讀很多檔案。子代理是主對話派出去的幫手，讀完只把重點帶回來，主對話比較不會塞滿。",
      do: ["不用設定，直接用講的", "貼上下面的提示詞，填好空格", "桌面版的 **Background tasks** 窗格可以看進度，也可以停掉其中一個"],
      prompt: `請用子代理分頭讀「＿＿＿」資料夾裡的每一篇文獻。
每一篇只回報：檔名、研究設計、樣本數、主要結果、你不確定的地方。
只讀檔案，不要改名、搬移或修改。
全部讀完，再合成一張表給我。`,
      shots: [
        {
          img: "17-agents",
          alt: "輸入 /agents 後，畫面說明設定精靈已移除，請直接要求 Claude 建立子代理",
          cap: "舊教學會教 `/agents` 設定畫面，現在已經移除。① 寫的就是：直接請 Claude 幫你建。",
          from: TERM,
        },
      ],
      note: "**怎麼關：**提示詞裡不提，或寫「不要用子代理」。如果請它建過固定的子代理，把 `~/.claude/agents/` 裡那個檔刪掉。",
      warn: "子代理用的是同一份額度，開越多用越快。它們改過的檔案，`/rewind` 大多退不回來，所以先讓它們只讀不改。",
    },
    {
      title: "交給雲端跑",
      why: "什麼時候需要：檔案已經在 GitHub（例如 [第 16 章](claude-guide/16/) 的網頁），想關掉電腦讓它繼續做。檔案會放到雲端，裡面不能有病人或學生資料。",
      do: [
        "① 用瀏覽器打開 `claude.ai/code`，登入，連接 GitHub",
        "② 選 repository（GitHub 上的專案資料夾）。沒有就選 **No repository** 或 **Start from scratch**",
        "③ 按 **＋** → **Permission mode**，選 **Plan**。雲端版沒有 Manual 模式",
        "④ 寫要做什麼，送出",
        "⑤ 它會先列計畫。看過再同意，它才開始改檔案",
      ],
      shots: [
        {
          alt: "雲端版的順序：選專案、選模式、交代要做的事",
          cap: "照編號由上往下做。",
          ui: {
            frame: "web",
            bar: "claude.ai/code",
            main: [
              { t: "登入，連接 GitHub", k: "row", n: 1 },
              { t: "選 repository", k: "row", r: "或 No repository", n: 2 },
              { t: "＋ › Permission mode", k: "row", r: "Plan", n: 3 },
              { t: "把字級調大，其他不要動", k: "field", n: 4 },
              { t: "它列出的計畫", k: "row", r: "看過再同意", n: 5 },
            ],
          },
        },
      ],
      note: "**怎麼關：**不送出，它就不會跑。做完的對話，滑鼠移到側邊欄那一列，按 **⋯** → **Delete** 刪除，刪了救不回來。",
    },
    {
      title: "看過修改，再合併進網站",
      why: "雲端改好了，你的網頁還是舊的。PR（pull request）是一份「請把這些修改放進去」的申請，你同意合併，公開的網頁才會更新。",
      do: [
        "① 做完看 **Changes**，確認改了哪些地方。不對就在對話裡請它再改",
        "② 按 **Create PR**，送出申請",
        "③ 到 GitHub 打開同一個 repository，按 **Pull requests**，點剛才那一份",
        "④ 捲到最下面，按 **Merge pull request**（同意合併）",
        "⑤ 按 **Confirm merge**（確認）",
        "⑥ 等幾分鐘，打開 [第 16 章](claude-guide/16/) 的網址，看網頁有沒有更新",
      ],
      shots: [
        {
          alt: "先在雲端版看 Changes、按 Create PR，再到 GitHub 打開 Pull requests、合併、確認",
          cap: "①② 在 claude.ai/code，③④⑤ 在 GitHub，⑥ 是你的網頁。",
          ui: {
            frame: "web",
            bar: "三個地方，由上往下做",
            main: [
              { t: "claude.ai/code", k: "h" },
              { t: "Changes", k: "row", r: "看改了哪裡", n: 1 },
              { t: "Create PR", k: "btn", n: 2 },
              { t: "GitHub", k: "h" },
              { t: "Pull requests", k: "row", n: 3 },
              { t: "Merge pull request", k: "primary", n: 4 },
              { t: "Confirm merge", k: "primary", n: 5 },
              { t: "你的網頁", k: "h" },
              { t: "你的帳號.github.io/…", k: "row", r: "看有沒有更新", n: 6 },
            ],
          },
        },
      ],
      note: "**不想放進去：**不要按 ④，網頁就不會變。上一步選 **No repository** 的話，這一步跳過。",
    },
    {
      title: "用手機看進度（Remote Control）",
      why: "什麼時候需要：電腦在家裡跑，你在外面想看進度，或回答它的問題。",
      do: [
        "手機先設好螢幕鎖。連上以後，拿到你手機的人也能指揮這台電腦",
        "手機裝 Claude app，登入同一個帳號",
        "電腦上，在 Code 分頁的對話裡輸入 `/remote-control`",
        "手機打開 app 的 **Code** 分頁，點那個對話",
        "想從手機開新的工作：電腦版進 **Settings › Code**（或 **Settings › Claude Code**），把 **Use Remote Control from your phone and other devices** 選成 **Continue and start new sessions**",
      ],
      shots: [
        {
          img: "17-docs-remote-control",
          alt: "官方說明頁列出 Remote Control 選單的四個選項",
          cap: "這是官方說明頁。①選單的名稱，下面列出四個選項。②選這個，才能從手機開新的工作。",
          from: DOC,
        },
      ],
      note: "**怎麼關：**只關一個對話，就關掉 **Environment** 卡片裡的 **Remote Control** 開關。以後都不要連，到 **Settings › Code** 把同一個選單改成 **Off**。",
      warn: "電腦要開著、醒著，app 不能關。",
    },
    {
      title: "決定排程放在哪裡跑",
      why: "什麼時候需要：同一件事固定要做，例如每週看一次新增的文獻。先決定在電腦上跑，還是在雲端跑。",
      do: [
        "檔案在你的電腦裡：選**本機**。電腦要開著，讀得到電腦裡的檔案",
        "檔案在 GitHub，或只要上網查資料：選**雲端**。電腦可以關，讀不到你電腦裡的檔案",
        "只想定期收到文獻提醒，用 [第 10 章](claude-guide/10/) 的排程就好",
      ],
      shots: [
        {
          img: "17-docs-schedule-compare",
          alt: "官方說明頁比較雲端和桌面兩種排程",
          cap: "官方比較表的前兩欄。Cloud 是雲端，Desktop 是你的電腦；Yes 是要，No 是不用。①電腦要不要開著。②讀不讀得到電腦裡的檔案：雲端 No，本機 Yes。",
          from: DOC,
        },
      ],
      note: "雲端排程開始時通常是 Auto 模式，不會每一步都問你。提示詞要寫清楚哪些事不能做。",
    },
    {
      title: "建一個本機排程",
      why: "拿「每週看一次新檔案」練習。它只寫一份清單，不會搬動檔案。",
      do: [
        "① Code 分頁側邊欄點 **Scheduled**，沒看到就到 **More** 裡找",
        "② 按 **New task**，取名字",
        "③ 貼上下面的提示詞，權限模式選 **Manual**",
        "④ 展開 **Advanced settings**，在 **General** 打開 **Only on this computer**",
        "⑤ 在 **Local folder** 選資料夾",
        "⑥ 在 **Trigger** 選 **Weekly**，設定星期和時間",
        "⑦ 按 **Create**，再按 **Run now** 試跑一次。Manual 模式會停下來問，看清楚再同意",
      ],
      prompt: `看這個資料夾，列出過去 7 天新增或修改的檔案。
每個檔案寫：檔名、一句話內容、建議放哪個子資料夾。
存成「每週清單_日期.md」，放在這個資料夾。
沒有新檔案就寫「這週沒有」。
不要改名、搬移、修改或刪除任何檔案。`,
      shots: [
        {
          alt: "建立本機排程的欄位順序",
          cap: "④ 沒打開，它會變成雲端排程，讀不到你的資料夾。",
          ui: {
            frame: "app",
            bar: "Scheduled",
            side: [{ t: "Scheduled", k: "row", n: 1, on: true }],
            main: [
              { t: "New task", k: "btn", n: 2 },
              { t: "看這個資料夾，列出過去 7 天…", k: "field", n: 3 },
              { t: "Only on this computer", k: "toggle", n: 4, on: true },
              { t: "Local folder", k: "row", r: "文獻練習_副本", n: 5 },
              { t: "Trigger", k: "row", r: "Weekly", n: 6 },
              { t: "Create", k: "primary", n: 7 },
            ],
          },
        },
      ],
      note: "**怎麼關：**點那個排程，把 **Status** 從 **Active** 改成 **Paused**；不要了就按 **Delete**。",
      warn: "時間到了你不在電腦前，它可能停在等你同意，打開那次的對話回答就會繼續。電腦在睡的話，那次會跳過；醒來後它會補跑最近錯過的一次。每次都算你的額度。",
    },
    {
      title: "安裝終端機版",
      why: "什麼時候需要：桌面版不能裝，或想用教學裡的 `/rewind` 選單。終端機是用打字下指令的視窗。",
      do: [
        "Windows：按 Win＋X，選 **Windows PowerShell** 或 **Terminal**。貼上下面的指令，按 Enter",
        "Mac：按 Cmd＋空白鍵，輸入 Terminal，按 Enter 打開。貼上 `curl -fsSL https://claude.ai/install.sh | bash`，按 Enter",
        "看到「Claude Code successfully installed!」後，開一個**新的**視窗，輸入 `claude --version`。出現版本號就成功",
      ],
      prompt: "irm https://claude.ai/install.ps1 | iex",
      promptLabel: "Windows PowerShell 安裝指令",
      notPrompt: true,
      shots: [
        {
          img: "17-docs-install-command",
          alt: "官方安裝頁，框出 Mac 和 Windows PowerShell 的指令",
          cap: "官方安裝頁。①給 Mac，②給 Windows PowerShell，不要貼錯。",
          from: DOC,
        },
      ],
      note: "要整個移除，照官方安裝說明的「Uninstall Claude Code」做。",
      link: { label: "官方安裝說明", href: "https://code.claude.com/docs/en/setup" },
    },
    {
      title: "進到資料夾，打開 Claude Code",
      why: "終端機版在哪個資料夾打開，就在那裡做事。先用練習資料夾，沒有的話到 [第 12 章](claude-guide/12/) 下載。",
      do: [
        "在終端機輸入 `cd`，空一格，先不要按 Enter",
        "把資料夾從檔案總管（Mac 是 Finder）拖進終端機的文字區，出現一串路徑後，按 Enter",
        "輸入 `claude`，按 Enter，照畫面登入",
        "看到 **Trust this folder?**（要信任這個資料夾嗎），先不要按 Enter。游標一開始停在 **No, exit**，按下去會離開",
        "確認上面寫的是你的練習資料夾，再按向下鍵移到 **Yes, I trust this folder**，按 Enter",
        "交代事情以前，按 Shift＋Tab 切到 **Manual**。模式的差別看 [第 14 章](claude-guide/14/)",
      ],
      shots: [
        {
          img: "12-trust",
          alt: "終端機問 Trust this folder?，箭頭已經移到 Yes, I trust this folder",
          cap: "①箭頭移到這一行，才按 Enter。灰色是遮掉的路徑。",
          from: TERM,
        },
      ],
      note: "**怎麼關：**輸入 `exit`，按 Enter。",
    },
  ],
  stuck: [
    { q: "側邊欄寫 Routines，沒有 Scheduled", a: "Routines 是舊名稱，功能一樣。點 **Routines**，再按 **New routine**。" },
    { q: "按 New task，畫面和步驟 9 不一樣", a: "跳出的選單有 **Set up manually**，就選它。選單是 **Local** 和 **Cloud**，就選 **Local**，再填名稱、說明、指示、資料夾和時間，不用找 **Only on this computer**。" },
    { q: "排程到時間沒有跑", a: "先看電腦有沒有睡著、app 有沒有開著。再點那個排程看 **History**，滑鼠移到跳過的那一次，會寫原因。也可能停在等你同意。" },
    { q: "貼了安裝指令，畫面一直沒動", a: "下載時不會顯示進度，等到出現「successfully installed」。" },
    { q: "出現 'irm' is not recognized", a: "你開的是 CMD。關掉，改開 PowerShell，每一行開頭會有 `PS`。" },
    { q: "出現 parameter name 'fsSL'", a: "你在 Windows 貼了 Mac 的指令。改貼 Windows PowerShell 那一行。" },
    { q: "輸入 claude，它說找不到指令", a: "先關掉視窗，開一個新的再試。還是不行，照官方 [安裝疑難排解](https://code.claude.com/docs/en/troubleshoot-install) 的「Fix your PATH」做。" },
    { q: "把資料夾拖進終端機，沒有出現路徑", a: "到檔案總管打開那個資料夾，點上面的網址列，複製整串路徑。回到終端機輸入 `cd`，空一格，貼上路徑，前後加英文雙引號，像 `cd \"C:\\文獻練習_副本\"`，再按 Enter。" },
    { q: "按了 Enter，Claude Code 就關掉了", a: "可能是在 **Trust this folder?** 選到 **No, exit**。再輸入一次 `claude`，這次先按向下鍵移到 Yes。" },
    { q: "GitHub 上沒看到 Merge pull request", a: "先確認有捲到最下面。還是沒有，就點合併按鈕旁的下拉選單，選 **Create a merge commit**。如果那份申請是草稿（draft），要先改成正式的才能合併。" },
    { q: "教學影片叫我用 Dispatch，我找不到", a: "Dispatch 已經停用。改用步驟 7 的 Remote Control。" },
  ],
  check: ["我說得出為什麼要開這一項", "我試過怎麼關掉它", "接上的服務和雲端檔案裡，沒有病人或學生資料", "排程先按過 **Run now**，結果看起來正確"],
  sources: [
    { label: "桌面版說明：連接器、外掛、Remote Control", href: "https://code.claude.com/docs/en/desktop" },
    { label: "子代理", href: "https://code.claude.com/docs/en/sub-agents" },
    { label: "雲端版入門", href: "https://code.claude.com/docs/en/web-quickstart" },
    { label: "GitHub 說明：合併 pull request", href: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/merging-a-pull-request" },
    { label: "Remote Control", href: "https://code.claude.com/docs/en/remote-control" },
    { label: "手機版 Claude Code", href: "https://code.claude.com/docs/en/mobile" },
    { label: "桌面版排程", href: "https://code.claude.com/docs/en/desktop-scheduled-tasks" },
    { label: "雲端排程", href: "https://code.claude.com/docs/en/routines" },
    { label: "第一次用終端機", href: "https://code.claude.com/docs/en/terminal-guide" },
    { label: "Apple 說明：把資料夾拖進終端機", href: "https://support.apple.com/guide/terminal/drag-items-into-a-terminal-window-trml106/mac" },
    { label: "安裝和移除", href: "https://code.claude.com/docs/en/setup" },
  ],
};

export default ch;
