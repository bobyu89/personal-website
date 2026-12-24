import type { Chapter } from "./types";

const term = "真實畫面・終端機版 Claude Code・2026-12-23";
const gh = "真實畫面・GitHub 網頁・2026-12-04";
const other = "圖裡的 isbar-demo 是另一個練習。灰色是遮掉的帳號名稱。";

const ch: Chapter = {
  no: 16,
  part: "code",
  title: "放上網路，做成 QR code",
  sub: "用 GitHub Pages 免費放網頁，之後怎麼更新、怎麼下架",
  goal: "把第 13 章的網頁放上網路，讓別人掃 QR code 就能用手機打開。放上去之後，任何人都看得到。",
  time: "60 分鐘，另外要等網站發布，最多約 10 分鐘",
  need: "[第 13 章](claude-guide/13/)做好的 index.html（沒做的話，用下面的練習檔）、一個 GitHub 帳號（免費）。步驟 1 的檢查用 Claude Code 或 claude.ai 都可以，免費版也能做",
  output: "一個公開網址，和一張可以印出來的 QR code",
  files: [
    { label: "先打開看看：做好的衛教網頁", href: "files/claude-guide/sample-handout.html", note: "在瀏覽器裡看，不會下載" },
    { label: "下載練習用的 index.html", href: "files/claude-guide/sample-handout.html", save: "index.html", note: "沒做第 13 章的人用。在電腦上新增一個「衛教網頁」資料夾，把它放進去" },
    { label: "下載衛教單原稿", href: "files/claude-guide/handout.md", save: "衛教單_術後傷口照護.md", note: "沒做第 13 章的人也要下載，和 index.html 放在同一個資料夾，步驟 1 比對用" },
  ],
  steps: [
    {
      title: "上線前先檢查",
      why: "放上去就是公開的。有問題，要在這一步抓出來。",
      do: [
        "自己先從頭讀一遍，找姓名、電話、照片、單位內部資料。有就先拿掉，再交給 Claude 檢查",
        "付費版：用 Claude Code 打開放 index.html 的資料夾，模式用 **Manual**，貼上下面的提示詞。它問能不能列出檔案或比對文字，只是讀取的可以同意",
        "免費版：在 claude.ai 開新對話，上傳 index.html 和衛教單，貼上同一段提示詞。衛教單傳不上去，就用記事本打開，另存成 .txt 再傳，提示詞裡的檔名也跟著改",
        "它回答「沒查到」的，自己查：把參考網址一個一個點開，看那句話是不是真的這樣寫",
      ],
      prompt: `我要把 index.html 放到公開的網路上。請只檢查、不要改檔案，用條列回答我，一題最多兩行：
1. 有沒有姓名、病歷號、電話、email 這類個人資料？
2. 文字和「衛教單_術後傷口照護.md」有沒有不一樣？列出多的和少的。
3. 每個來源編號，都對得到下面的參考資料嗎？
4. 有沒有表單、輸入框、追蹤程式，或連到外部的字型、圖片、程式？
沒辦法確定的寫「沒查到」。`,
      shots: [
        { img: "16-precheck", from: term, alt: "四題檢查結果，其中一段寫著來源內容是否支持各句沒查到", cap: "①它只核對了編號有沒有對上。來源的內容對不對、網址打不打得開，它寫「沒查到」。" },
      ],
      warn: "有病人或學生資料的檔案，不要放上 GitHub。真的要給病人用的衛教單，先走完你單位的審核流程再公開。",
    },
    {
      title: "申請 GitHub 帳號",
      why: "GitHub 是放檔案的網站，它的 Pages 功能可以把檔案變成網頁。",
      do: [
        "① 打開 [GitHub 註冊頁](https://github.com/signup)，用 **Continue with Google** 註冊",
        "② 或是填 email、密碼和帳號名稱，再收信驗證",
      ],
      shots: [
        {
          alt: "GitHub 註冊頁的兩種註冊方式",
          cap: "兩種選一種就好。",
          ui: { frame: "web", bar: "github.com/signup", main: [{ t: "Continue with Google", k: "btn", n: 1 }, { t: "填 email、密碼、帳號名稱", k: "text", n: 2 }] },
        },
      ],
      note: "帳號名稱會出現在你的網址裡。不要用學號、員工編號或身分證字號。官方建議註冊後打開兩步驟驗證（登入時多輸入一組碼）。",
    },
    {
      title: "建一個放網頁的地方",
      why: "GitHub 把一個專案的檔案放在一個 repository（可以想成網路上的資料夾）。",
      do: [
        "① 按右上角的 **+**",
        "② 選 **New repository**",
        "③ **Repository name** 用英文小寫，例如 wound-care，它也會出現在網址裡",
        "④ **Choose visibility** 選 **Public**（公開）。免費帳號要公開，才能用 Pages",
        "⑤ 打開 **Add README**，下一步比較好找到上傳按鈕",
        "⑥ 其他不用動，往下捲，按 **Create repository**",
      ],
      shots: [
        { img: "16-gh-new-menu", from: gh, alt: "按右上角加號，選 New repository", cap: "①② 登入後，每一頁的右上角都有這個 +。" },
        { img: "16-repo-name", from: gh, alt: "填 repository 名稱，visibility 選 Public", cap: `③名稱。④公開。${other}` },
        { img: "16-gh-create", from: gh, alt: "Add README 的開關，和 Create repository 按鈕", cap: "⑤圖裡是 Off（關），點一下打開。⑥建立。" },
      ],
    },
    {
      title: "上傳 index.html",
      why: "GitHub Pages 會找 index.html 當首頁，檔名不對就打不開。",
      do: [
        "① 在 repository 的首頁按 **Add file**，就在綠色的 **Code** 按鈕旁邊",
        "② 選 **Upload files**",
        "③ 把 index.html 拖進去。檔名要全小寫，不要放在子資料夾裡",
        "④ 按 **Commit changes**（把這次的檔案存進去）",
      ],
      shots: [
        { img: "16-add-file", from: gh, alt: "按 Add file，選 Upload files", cap: "①② 在檔案清單的右上方。" },
        { img: "16-gh-upload", from: gh, alt: "index.html 已經拖進來，按 Commit changes", cap: "③檔名是 index.html。④存進去。" },
      ],
      note: "只傳 index.html 就好。原稿、備份、CLAUDE.md 都不用傳，傳了別人也看得到。",
    },
    {
      title: "打開 Pages",
      do: [
        "① 在同一個 repository 按上面的 **Settings**（看不到就先按 **⋯**），再從左邊選單往下找，按 **Pages**",
        "② **Source** 選 **Deploy from a branch**",
        "③ **Branch** 選 **main**，旁邊選 **/ (root)**",
        "④ 按 **Save**",
      ],
      shots: [{ img: "16-gh-pages", from: gh, alt: "Pages 設定頁：Deploy from a branch、main、/ (root)、Save", cap: "虛線上面是左邊的選單，下面是右邊的設定。main 是你剛剛上傳的那一份，/ (root) 是最外層。" }],
    },
    {
      title: "等網址出現，用手機打開",
      why: "電腦上看起來正常，手機上不一定。看這個網頁的人多半用手機。",
      do: [
        "等幾分鐘，重新整理 Pages 這一頁。官方說最多可能要 10 分鐘",
        "看到 **Your site is live at**，按 **Visit site**",
        "把網址傳到自己的手機，直著拿，從頭滑到尾，再點幾個連結",
      ],
      shots: [
        { img: "16-site-live", from: gh, alt: "Pages 頁出現 Your site is live at 和 Visit site", cap: `①你的網址。②打開網站。${other}` },
        { img: "16-final-phone", from: "真實畫面・手機直式（電腦模擬）・2026-12-23", alt: "衛教網頁在手機直式的樣子", cap: "成品在手機上的樣子：不用左右捲，要回醫院的情況一打開就看得到。" },
      ],
      note: "網址長這樣：`你的帳號.github.io/repository名稱/`",
      link: { label: "打開我們做好的示範網頁", href: "files/claude-guide/sample-handout.html" },
    },
    {
      title: "做一張 QR code",
      do: [
        "用電腦版 Chrome 打開你的網址",
        "按右上角的「更多」（三個點），選「投放、儲存及分享」，再選「建立 QR code」",
        "按「下載」，存成圖檔",
        "用手機掃一次，確認打開的是你的網頁。印出來以後，再掃一次",
      ],
      promptLabel: "提示詞（不用 Chrome 時，請 Claude Code 做）",
      prompt: "請用這個網址做一張 QR code 圖檔，存成 qr.png，白底黑色、四周留白。如果要安裝東西，先告訴我要裝什麼，等我同意。做完把圖裡的網址讀出來給我核對。\n網址：＿＿＿",
      shots: [{ img: "16-qr", from: "真實的 QR code・2026-12-23", alt: "連到示範網頁的 QR code", cap: "這一張連到我們的示範網頁，可以拿手機掃掃看。四周的白邊要留著，裁掉可能會掃不到。" }],
      note: "請 Claude Code 做，它會跑幾段 Python 小程式，中間會問你好幾次。用 Chrome 比較快。",
    },
    {
      title: "之後要更新",
      why: "只要 repository 名稱和檔名沒變，網址就一樣，QR code 不用重做。",
      do: [
        "照[第 13 章](claude-guide/13/)的做法，在電腦上改好 index.html",
        "再做一次步驟 1 的檢查",
        "回到 repository，用 **Add file** → **Upload files** 上傳同名的 index.html，新的會蓋掉舊的",
        "按 **Commit changes**，等幾分鐘再打開網址看",
      ],
      table: {
        cap: "哪一種改法比較快",
        head: ["要改什麼", "怎麼做"],
        rows: [
          ["版面、一整段、好幾個地方", "在電腦上請 Claude Code 改，再上傳同名檔案"],
          ["一兩個字", "在 GitHub 點開 index.html，按鉛筆圖示，改完按 Commit changes…，再按一次 Commit changes"],
        ],
      },
    },
    {
      title: "不用了就下架",
      why: "過期的衛教內容留在網路上，還是會有人照著做。",
      do: [
        "先看下面的表，選你要做到哪一種",
        "只是關網站：到 Settings 的 Pages，在「Your site is live at」旁邊按 **Unpublish site**。沒看到就先按 **⋯**",
        "要整個刪掉：到 Settings 的 General，拉到最下面的 Danger Zone，按 **Delete this repository**，照畫面確認",
        "用手機再開一次網址，確認打不開了",
      ],
      table: {
        cap: "下架和刪除不一樣",
        head: ["做法", "網頁", "檔案"],
        rows: [
          ["Unpublish site", "打不開。之後再上傳檔案，可能會重新發布", "還在 GitHub，而且還是公開的"],
          ["上傳新的蓋掉舊的", "換成新的", "舊版還留在修改紀錄裡，別人找得到"],
          ["Delete this repository", "打不開", "整個刪掉；有些 repository 90 天內還能還原。別人先複製走的（fork）不會跟著刪"],
        ],
      },
      shots: [{ img: "16-docs-unpublish", from: "真實畫面・官方網頁・2026-12-23", alt: "GitHub 說明頁：在選單裡選 Unpublish site", cap: "這是 GitHub 說明頁裡的圖。①按 ⋯，②選 Unpublish site。有的人的畫面會直接看到 Unpublish site 按鈕。" }],
      warn: "如果不小心放了個資，刪掉整個 repository，然後當作已經外流來處理：通知主管，照單位的個資外洩流程走。刪除前可能已經有人存下來了。",
    },
  ],
  stuck: [
    { q: "打開網址，看到 404", a: "先等滿 10 分鐘。還是一樣，檢查三件事：檔名是不是全小寫的 index.html、是不是放在最外層、Pages 的 Branch 是不是 main。官方說超過 1 小時還沒好，才需要查錯。" },
    { q: "找不到 Add file", a: "剛建好、裡面什麼都沒有的 repository，首頁不一樣，看不到這個按鈕。最簡單的做法是刪掉重建，這次打開 Add README。" },
    { q: "更新了，手機看到的還是舊的", a: "先等 10 分鐘，再重新整理。還是舊的，用無痕視窗打開。如果無痕視窗是新的，就是手機還留著舊畫面，過一陣子會更新。" },
    { q: "QR code 掃不到", a: "看白邊是不是被裁掉、是不是印太小，或背景太花。重新下載一張，放大一點，放在白底上。" },
    { q: "repository 改成 Private，是不是就沒人看得到？", a: "不要這樣想。官方說明寫，repository 是私人的，網站還是可能公開。不能給別人看的內容，就不要放。" },
  ],
  check: [
    "網頁、檔名和上傳的檔案裡，都沒有病人、學生或同事的資料",
    "每一筆參考資料都自己點開過",
    "用真的手機掃過 QR code，直著看不用左右捲",
    "最上面看得到「教學範例，不能取代醫療團隊的指示」",
    "知道怎麼下架，也知道檔案要另外刪",
  ],
  sources: [
    { label: "Claude 說明中心：可以上傳的檔案格式（英文）", href: "https://support.claude.com/en/articles/8241126" },
    { label: "GitHub 說明：Pages 快速開始", href: "https://docs.github.com/en/pages/quickstart" },
    { label: "GitHub 說明：申請帳號", href: "https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github" },
    { label: "GitHub 說明：設定 Pages 的發布來源", href: "https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site" },
    { label: "GitHub 說明：建立 Pages 網站和公開範圍", href: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site" },
    { label: "GitHub 說明：下架 Pages 網站", href: "https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site" },
    { label: "GitHub 說明：刪除 repository", href: "https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository" },
    { label: "GitHub 說明：把敏感資料從紀錄裡移除", href: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
    { label: "Chrome 說明：用 QR code 分享網頁", href: "https://support.google.com/chrome/answer/9979877?hl=zh-Hant" },
  ],
};

export default ch;
