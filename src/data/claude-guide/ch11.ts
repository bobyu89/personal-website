import type { Chapter } from "./types";

const DOC = "真實畫面・官方網頁・2026-12-23";

const ch: Chapter = {
  no: 11,
  part: "code",
  title: "安裝，不用打指令",
  sub: "裝桌面版，打開 Code 分頁，選好一個資料夾",
  goal: "Claude Code 是可以在你電腦的資料夾裡做事的 Claude。裝好桌面版就有它，全程用滑鼠點，不用打指令。",
  time: "20 分鐘",
  need: "Windows 10 以上或 macOS 13 以上的電腦，加上付費方案（Pro、Max、Ultra、Team、Enterprise 其中一種）。免費版可以裝，但不能用 Code 分頁",
  output: "裝好的 Claude 桌面版，和一個在 Code 分頁打開的練習資料夾",
  steps: [
    {
      title: "確認你的方案有 Claude Code",
      why: "免費版裝得起來，但按下 Code 分頁會要你升級。先看清楚，才不會白裝。",
      do: [
        "看下面這張圖，① 是 Claude Code 那一列",
        "看你的方案有沒有打勾。Free 那格是空的",
        "還沒決定要不要付費，先看 [第 1 章](claude-guide/1/)。上篇的內容大多可以用免費版練習",
      ],
      shots: [
        {
          img: "11-support-plan-table",
          alt: "官方說明的方案表，Claude Code 那一列只有 Free 沒有打勾",
          cap: "這是官方說明頁。① Claude Code 那一列，Free 是空白，Pro、Max、Ultra、Team、Enterprise 都有打勾。",
          from: DOC,
        },
      ],
    },
    {
      title: "下載安裝檔",
      do: [
        "打開 [claude.com/download](https://claude.com/download)，往下捲到 **Desktop** 這張卡片",
        "① Mac：按 macOS 那一列的 **Download**。Intel 和 Apple 晶片用同一個檔",
        "② Windows：按 Windows 那一列的 **Download**",
      ],
      shots: [
        {
          img: "11-download-page",
          alt: "下載頁的 Desktop 卡片，框出 Windows 和 macOS 的 Download 按鈕",
          cap: "官方下載頁。Windows 也可以從 Microsoft Store 裝。",
          from: DOC,
        },
      ],
      note: "醫院或學校的電腦可能不能自己裝軟體，先問資訊室。",
    },
    {
      title: "安裝，登入",
      do: [
        "打開剛下載的安裝檔",
        "Windows 跳出視窗，問要不要允許這個 App 變更你的裝置。自己的電腦就按「是」",
        "照畫面裝完。沒有管理員權限也能裝，這份教學要用的 Code 分頁不受影響",
        "打開 Claude，用你平常的 Claude 帳號登入",
        "不用另外裝 Node.js、Git 或終端機版。看到舊教學要你先裝，可以跳過",
      ],
      table: {
        cap: "Windows 和 Mac 不一樣的地方",
        head: ["要做什麼", "Windows", "Mac"],
        rows: [
          ["打開 Claude", "開始功能表 → Claude", "應用程式 → Claude"],
          ["看版本", "**Help** → **About Claude**", "上方選單列 **Claude** → **About Claude**"],
          ["更新", "**Help** → **Check for Updates…**。看不到選單就先按 Alt 鍵", "上方選單列 **Claude** → **Check for Updates…**"],
        ],
      },
      note: "從 Microsoft Store 裝的，要回 Microsoft Store 更新。",
    },
    {
      title: "打開 Code 分頁",
      why: "Claude Code 就在這個分頁裡。",
      do: [
        "① 按側邊欄最上方的 **Code**。只看到圖示時，滑鼠移上去會出現名稱",
        "② 跳出升級的提示，就是這個帳號還沒有付費方案",
        "跳出登入的提示，就完成登入，再把 Claude 關掉重開",
      ],
      shots: [
        {
          img: "11-docs-open-code-tab",
          alt: "官方說明：按 Code 分頁，以及看到升級、登入、403 訊息時怎麼處理",
          cap: "這是官方說明頁，不是 app 畫面。紅框寫的就是上面 ① 和 ② 的內容。",
          from: DOC,
        },
      ],
    },
    {
      title: "建一個空的練習資料夾",
      why: "你給它哪個資料夾，它就在那裡做事。先給一個空的，做錯也沒關係。",
      do: [
        "打開「文件」。Windows 用檔案總管，Mac 用 Finder",
        "新增資料夾：Windows 按 Ctrl＋Shift＋N，Mac 按 Shift＋Cmd＋N",
        "① 取名「衛教網頁練習」",
      ],
      shots: [
        {
          alt: "文件裡多了一個衛教網頁練習資料夾",
          cap: "資料夾裡面先不要放東西。",
          ui: {
            frame: "app",
            bar: "文件",
            main: [
              { t: "其他資料夾", k: "file" },
              { t: "衛教網頁練習", k: "file", n: 1, on: true },
            ],
          },
        },
      ],
      warn: "不要把整個「桌面」或「文件」交給它。裡面可能有病人、學生的資料，也有不能弄丟的檔案。",
    },
    {
      title: "選 Local，打開這個資料夾",
      why: "**Local** 是在你自己的電腦上做事。",
      do: [
        "看輸入框下面那一排小按鈕",
        "① 按第一個，選 **Local** 群組最上面那一項",
        "② 按旁邊的資料夾按鈕，選 **Open folder…**，找到「衛教網頁練習」",
        "如果跳出「Trust this folder?」，先看這一章後面的「卡住怎麼辦」",
      ],
      shots: [
        {
          alt: "輸入框下面依序是 Local 和 Open folder…",
          cap: "看輸入框的下面。實際的排列會因版本不同。",
          ui: {
            frame: "app",
            bar: "Claude",
            side: [{ t: "Code", k: "row", on: true }],
            main: [
              { t: "在這裡打字", k: "field" },
              { t: "Local", k: "btn", n: 1 },
              { t: "Open folder…", k: "btn", n: 2 },
            ],
          },
        },
        {
          img: "11-docs-choose-local",
          alt: "官方說明：在輸入框下面選 Local，再選 Open folder…",
          cap: "官方說明頁的原文。紅框寫的就是上面的 ① 和 ②：先選 Local，再選 Open folder…。",
          from: DOC,
        },
      ],
      table: {
        cap: "畫面不一樣時，照這張表找",
        head: ["你看到的", "怎麼按"],
        rows: [
          ["輸入框在視窗正中間", "第一個選單選 **Open a folder**，第二個選單 **Runs on** 選 **Local**"],
          ["環境選項在輸入框上面", "這是舊版面。一樣選 Local 和資料夾，或先更新 Claude"],
        ],
      },
      note: "還會看到 **Cloud**、SSH、WSL，現在都用不到。Cloud 在 [第 17 章](claude-guide/17/) 說明。",
    },
    {
      title: "切到 Manual，送出第一句話",
      why: "**Manual** 是它要改檔案、跑指令以前都先問你。新手先用這個。",
      do: [
        "① 看輸入框下面現在寫哪個模式。不是 **Manual** 就按它換掉",
        "② 貼上下面這句話，按 Enter",
        "它回答資料夾是空的，就是裝好了，也開對了資料夾",
      ],
      prompt: `這個資料夾裡有什麼？
只要告訴我，先不要建立或修改任何檔案。`,
      shots: [
        {
          alt: "輸入框裡有第一句話，下面的模式是 Manual",
          ui: {
            frame: "app",
            bar: "Claude",
            side: [{ t: "Code", k: "row", on: true }],
            main: [
              { t: "這個資料夾裡有什麼？只要告訴我…", k: "field", n: 2 },
              { t: "Local", k: "btn" },
              { t: "衛教網頁練習", k: "btn" },
              { t: "Manual", k: "btn", n: 1, on: true },
            ],
          },
        },
      ],
      note: "找不到模式按鈕，就按輸入框的 **+**，裡面有 **Permission mode**。也可以按 Ctrl＋Shift＋M（Mac 是 Cmd＋Shift＋M）。四種模式的差別在 [第 14 章](claude-guide/14/)。",
    },
  ],
  stuck: [
    { q: "它問要不要信任這個資料夾（Trust this folder?）", a: "終端機版第一次打開資料夾會問。桌面版會不會問，我們沒有查到。先看寫的是不是你的練習資料夾。自己建的，就選 `Yes, I trust this folder`。終端機版的游標一開始停在 No，要先按向下鍵。別人給的或下載來的資料夾，先看過裡面有什麼再決定。" },
    { q: "它說「Git is required」", a: "先更新 Claude。舊版的 Windows 桌面版會要求 Git，新版只有打開 **Worktree** 時才需要，把 Worktree 關掉就可以。" },
    { q: "Code 分頁出現 403", a: "從 app 選單登出，再登入一次。還是一樣，就確認付費方案還有效，再把 Claude 完全關掉重開。" },
    { q: "它說「Failed to load session」", a: "資料夾可能被移走、改名，或你沒有權限打開。換一個資料夾，或重開 Claude。" },
    { q: "打開以後整片空白", a: "先重開 Claude，再檢查更新。在醫院或學校的網路才這樣，就請資訊室看是不是被防火牆擋住。" },
    { q: "Windows 安裝時說有另一個安裝正在進行", a: "如果其實沒有，就在安裝檔上按右鍵，用系統管理員身分執行。" },
  ],
  check: ["按 **Code** 沒有出現升級或登入的提示", "輸入框下面看得到 Local 和你的資料夾名稱", "模式是 **Manual**", "它說得出資料夾裡有什麼（現在是空的）"],
  sources: [
    { label: "Claude Code 官方文件：桌面版快速開始", href: "https://code.claude.com/docs/en/desktop-quickstart" },
    { label: "Claude Code 官方文件：桌面版完整說明與疑難排解", href: "https://code.claude.com/docs/en/desktop" },
    { label: "Claude 說明中心：安裝桌面版、各方案能用什麼", href: "https://support.claude.com/en/articles/10065433-install-claude-desktop" },
    { label: "Claude 說明中心：Windows 安裝需要的權限", href: "https://support.claude.com/en/articles/12622703-deploy-claude-desktop-for-windows" },
    { label: "Claude 下載頁", href: "https://claude.com/download" },
  ],
};

export default ch;
