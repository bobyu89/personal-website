import type { Chapter } from "./types";

const ch: Chapter = {
  no: 1,
  part: "start",
  title: "先選對工具和方案",
  sub: "分清楚 Claude 和 Claude Code，先用免費版，需要時再付費",
  goal: "看完會知道自己要用 Claude 還是 Claude Code，也知道現在要不要付錢。",
  time: "20 分鐘",
  need: "email、收得到簡訊的手機號碼。要滿 18 歲。先不用準備信用卡。",
  output: "一個登入好的 Claude 帳號，並決定先用免費版還是 Pro",
  steps: [
    {
      title: "分清楚 Claude 和 Claude Code",
      why: "兩個名字很像，用法不同。先選對，後面才不會學錯章節。",
      do: ["把你最想先做的一件事寫下來", "對照下面的表，看它比較像 Claude，還是 Claude Code", "還不確定就從 Claude 開始，免費版可以用"],
      table: {
        head: ["比一比", "Claude", "Claude Code"],
        rows: [
          ["怎麼用", "在網頁、桌面 app 或手機上，用對話交代工作", "指定電腦裡的一個資料夾，讓它直接在裡面做事"],
          ["成品在哪裡", "在對話裡，要自己下載或匯出", "直接存在你的資料夾"],
          ["適合", "改寫衛教單、整理重點、做簡報", "整理一堆檔案、做網頁"],
          ["方案", "免費版就能開始", "要 Pro 以上"],
          ["看哪幾章", "[第 4 章](claude-guide/4/) 到第 10 章", "[第 11 章](claude-guide/11/) 到第 18 章"],
        ],
      },
    },
    {
      title: "看免費版能做什麼",
      why: "很多事免費版就做得到，先不用急著刷卡。",
      do: [
        "打開 [Claude 的價格頁](https://claude.com/pricing)，往下捲到比較表",
        "先看「Free」（免費版）那一欄。打勾是有，叉叉是沒有",
        "聊天、上傳檔案、網路搜尋、做簡報和文件、Skills、連接器，免費版都有",
        "Projects（專案）免費版最多 5 個",
      ],
      shots: [
        { img: "01-pricing-tools", alt: "價格頁的比較表，Claude Design、Claude Docs、Claude Slides 三列，Free 和 Pro 都打勾", from: "真實畫面・官方網頁・2026-12-23", cap: "① 設計和文件、② 簡報，兩個方案都打勾。" },
        { img: "01-pricing-paid", alt: "比較表下半部，Projects 那列 Free 寫 Up to 5，Research 那列 Free 是叉叉", from: "真實畫面・官方網頁・2026-12-23", cap: "左欄是 Free，右欄是 Pro。① 免費版最多 5 個專案；② Research 只有付費版有。" },
      ],
      note: "免費版有用量上限，每 5 小時和每週各算一次。官方沒有寫固定可以問幾則。",
    },
    {
      title: "看你要做的事需不需要付費",
      why: "付費方案多出來的功能不一定用得到。",
      do: ["看下面的表，有沒有你現在就要做的事", "一項都沒有，就先用免費版", "有的話，先看 Pro。月繳 US$20；年繳一次付 US$200，平均每月 US$17"],
      table: {
        head: ["要付費才有", "拿來做什麼", "哪一章"],
        rows: [
          ["Claude Code", "整理資料夾、做網頁", "[第 11 章](claude-guide/11/)"],
          ["Research（研究）", "請它查很多來源，寫成附出處的報告", "[第 9 章](claude-guide/9/)"],
          ["排程", "每週固定幫你做一件事", "[第 10 章](claude-guide/10/)"],
          ["Opus 模型", "比較複雜、要讀很多資料的工作", "[第 2 章](claude-guide/2/)"],
        ],
      },
      shots: [
        { img: "01-pricing-cards", alt: "價格頁上 Free 和 Pro 兩張方案卡", from: "真實畫面・官方網頁・2026-12-23", cap: "① 免費版 $0。② 大字的 $17 是年繳換算的價格，月繳是 $20。③ 免費版也有簡報、文件和設計。" },
      ],
      note: "另外還有 Max（每月 US$100）和 Ultra（每月 US$200），用量比較多，剛開始用不到。這些都是美元未稅價，實際金額看結帳畫面。",
    },
    {
      title: "註冊一個免費帳號",
      why: "先有帳號，後面每一章才能跟著做。",
      do: [
        "用瀏覽器打開 [claude.ai](https://claude.ai)",
        "有 Google 帳號：按 ①「Continue with Google」",
        "想用別的信箱：填 email，按 ②「Continue with email」，再到信箱點登入連結",
        "填手機號碼。③ 填簡訊裡的 6 位數字，④ 按「Verify code」",
      ],
      shots: [
        {
          alt: "登入頁有 Continue with Google 和 Continue with email 兩個按鈕",
          cap: "①② 選一種就好。以後用同一個 email 登入，才會是同一個帳號。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            main: [
              { t: "Continue with Google", k: "btn", n: 1 },
              { t: "你的 email", k: "field" },
              { t: "Continue with email", k: "primary", n: 2 },
            ],
          },
        },
        {
          alt: "輸入簡訊驗證碼的畫面",
          cap: "第一次註冊才需要驗證手機。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            main: [
              { t: "簡訊裡的 6 位數字", k: "field", n: 3 },
              { t: "Verify code", k: "primary", n: 4 },
            ],
          },
        },
      ],
      note: "Claude 沒有自己的密碼。用 email 登入時，每次都會寄一個登入連結給你。在手機上點連結，會看到一組驗證碼，要回到原本登入的電腦上填。",
    },
    {
      title: "想用桌面版再下載",
      why: "網頁版不用安裝就能用。要做第 11 章以後的內容，才需要桌面版。",
      do: ["打開 [下載頁](https://claude.com/download)，往下捲到「Desktop」", "Mac 按 ①，Windows 按 ②", "裝好後，用剛剛的帳號登入"],
      shots: [
        { img: "01-download", alt: "下載頁的 Desktop 卡片，macOS 和 Windows 各有一個 Download 按鈕", from: "真實畫面・官方網頁・2026-12-23", cap: "① 是 Mac，② 是 Windows。手機要裝 app，用手機打開 claude.ai/mobile。" },
      ],
      note: "需要 macOS 13 以上或 Windows 10 以上。免費版也可以裝，但裡面的 Claude Code 要付費方案。",
      warn: "醫院或學校的電腦，先問資訊室可不可以裝。",
    },
    {
      title: "真的需要，再訂閱 Pro",
      why: "先月繳一個月，用得到再考慮年繳。",
      do: [
        "在 claude.ai 點左下角 ① 你的名字，選 ②「Settings」",
        "點 ③「Billing」，按 ④「Upgrade plan」",
        "按 ⑤「Get Pro plan」，選月繳或年繳",
        "填信用卡或金融卡資料，看清楚總金額，再按 ⑥「Subscribe」",
      ],
      shots: [
        {
          alt: "從左下角名字進到 Settings 的 Billing 頁",
          cap: "照 ① 到 ④ 的順序按。實際畫面上，你的名字在最左下角。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            side: [
              { t: "你的名字", k: "row", r: "左下角", n: 1 },
              { t: "Settings", k: "row", n: 2 },
            ],
            main: [
              { t: "Billing", k: "row", n: 3 },
              { t: "Upgrade plan", k: "primary", n: 4 },
            ],
          },
        },
        {
          alt: "選 Pro 方案和付款的畫面",
          cap: "按 ⑥ 之前，先看寫的是月繳還是年繳。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            main: [
              { t: "Get Pro plan", k: "btn", n: 5 },
              { t: "月繳或年繳（選一個）", k: "row" },
              { t: "卡片資料", k: "field" },
              { t: "Subscribe", k: "primary", n: 6 },
            ],
          },
        },
      ],
      note: "不收 PayPal。帳單地址要和銀行留的資料一樣。",
    },
    {
      title: "記下怎麼取消",
      why: "訂閱會自動續扣，訂的當天就先知道怎麼停。",
      do: [
        "在行事曆寫下次扣款日，提醒設在前兩天",
        "要取消時，走一樣的路：左下角名字 →「Settings」→ ①「Billing」→ ②「Cancel」",
        "最晚在扣款日的 24 小時前按完。付過錢的這一期可以用到結束",
        "**住在台灣的人，訂閱後 7 天內可以反悔**，不用說理由。做法：7 天內在同一頁按「Cancel」，或寄信到條款第 6 條寫的信箱，寫明要在 7 天內取消並退款",
        "官方收到通知後 14 天內，退回你原本付款的卡。已經用掉的部分，可能按比例扣錢",
      ],
      shots: [
        {
          alt: "Settings 的 Billing 頁上有 Cancel 按鈕",
          cap: "在網頁或桌面版訂的，才從這裡取消。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            main: [
              { t: "Billing", k: "row", n: 1 },
              { t: "Pro", k: "text", r: "下次扣款日" },
              { t: "Cancel", k: "btn", n: 2 },
            ],
          },
        },
      ],
      note: "換方案，或取消後再訂，7 天不會重新算。",
      link: { label: "看條款原文（第 6 條）", href: "https://www.anthropic.com/legal/consumer-terms" },
    },
  ],
  stuck: [
    { q: "收不到登入信", a: "先看垃圾郵件匣，過幾分鐘再試一次。學校或醫院的信箱可能擋信，可以改用個人信箱。" },
    { q: "收不到簡訊驗證碼", a: "等 5 分鐘還沒來，按「Try again」重填。市話和網路電話不能用。同一個號碼最多註冊 3 個帳號。" },
    { q: "刷卡被拒絕", a: "檢查三件事：帳單地址和銀行留的一不一樣、有沒有完成銀行的簡訊驗證、額度夠不夠。都沒問題就打電話問發卡銀行。" },
    { q: "Billing 裡找不到「Cancel」", a: "你可能是在手機 app 裡訂的。在 iPhone 或 Android 的 Claude app 打開 Billing，按「Manage subscription」或「Manage subscriptions」。退款也照 App Store 或 Google Play 的規定。" },
    { q: "我已經在用 ChatGPT 或 Gemini，要換嗎？", a: "不用急著換。[常見問答](claude-guide/help/) 有一張表，照你要做的事選。" },
  ],
  check: ["我登入得了 claude.ai", "我說得出自己要先用 Claude 還是 Claude Code", "我知道免費版夠不夠做我現在要做的事", "如果訂了 Pro，行事曆上有下次扣款日的提醒"],
  sources: [
    { label: "Claude 價格和各方案功能", href: "https://claude.com/pricing" },
    { label: "Claude 說明中心：訂閱 Pro", href: "https://support.claude.com/en/articles/8325609" },
    { label: "Claude 說明中心：取消訂閱", href: "https://support.claude.com/en/articles/8325617" },
    { label: "Claude 說明中心：登入方式", href: "https://support.claude.com/en/articles/13189465" },
    { label: "Claude 說明中心：手機驗證", href: "https://support.claude.com/en/articles/8287232" },
    { label: "Claude 說明中心：刷卡被拒絕", href: "https://support.claude.com/en/articles/9402418" },
    { label: "Claude 說明中心：安裝桌面版", href: "https://support.claude.com/en/articles/10065433" },
    { label: "Anthropic 消費者條款（年齡、7 天取消）", href: "https://www.anthropic.com/legal/consumer-terms" },
  ],
};

export default ch;
