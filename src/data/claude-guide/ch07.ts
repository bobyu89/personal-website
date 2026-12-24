import type { Chapter } from "./types";

const web = "真實畫面・官方網頁・2026-12-23";
const cc = "真實畫面・終端機版 Claude Code・2026-12-23";
const out = "真實成品・Claude Code 做的檔案・2026-12-23";

const ch: Chapter = {
  no: 7,
  part: "claude",
  title: "做出可以交出去的東西",
  sub: "同一份衛教內容，做成 Word 衛教單和 PowerPoint 簡報",
  goal: "前幾章的成果都留在對話裡。這章把它變成別人打得開、印得出來的檔案，並在交出去前檢查一次。",
  time: "40 分鐘",
  need: "Claude 帳號（免費版就可以）、電腦上的 Word 和 PowerPoint、下面的 handout.md（已經附好來源）。想用你在第 4 章做的初稿，要先照 [第 5 章](claude-guide/5/) 查完",
  output: "一份 Word 衛教單，加一份 6 張以內的簡報",
  files: [{ label: "衛教單：腹腔鏡手術後傷口照護", href: "files/claude-guide/handout.md", note: "教學範例，每一句都有出處，但沒有經過醫療團隊審稿，不能直接發給病人" }],
  steps: [
    {
      title: "選要做哪一種",
      why: "先想好對方要怎麼用，再決定做成什麼。",
      do: ["要印、要交給單位、對方會用 Office 改：選前兩種", "想在 Claude 裡面自己動手改：選後三種"],
      table: {
        head: ["你要的", "怎麼跟它說", "之後在哪裡改"],
        rows: [
          ["Word 檔", "「做成 Word 檔」", "下載後用 Word 改"],
          ["PowerPoint 檔", "「做成 PowerPoint」", "下載後用 PowerPoint 改"],
          ["Docs（線上文件）", "「做成一份 Docs」", "在 Claude 裡直接改字，可以匯出 Word、PDF"],
          ["Slides（線上簡報）", "「做成一份 Slides」", "在 Claude 裡直接改，可以匯出 PowerPoint、PDF"],
          ["Design（海報、單頁視覺）", "「用 Design 做一張海報」", "在 Claude 裡直接改，可以匯出 PDF、PNG"],
        ],
      },
      note: "這五種免費版都能做。Excel 檔也可以，說「做成 Excel」。想做手機能打開的網頁，看 [第 13 章](claude-guide/13/)。",
    },
    {
      title: "確認「建立檔案」有打開",
      why: "關著的時候，它做不出可以下載的檔案。個人帳號預設是開的，看一眼就好。",
      do: ["① 點左下角的名字，選「Settings」（設定）", "② 選「Capabilities」", "③ 看「Code execution and file creation」是不是開的"],
      shots: [
        {
          alt: "設定頁的 Capabilities，Code execution and file creation 開關是打開的",
          cap: "看 ③ 的開關。有些帳號的設定頁換了版面，這一項改叫「Create and edit files」。中文介面的字可能不同。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            side: [{ t: "Settings", k: "h", n: 1 }, { t: "Capabilities", k: "row", on: true, n: 2 }],
            main: [{ t: "Capabilities", k: "h" }, { t: "Code execution and file creation", k: "toggle", on: true, n: 3 }],
          },
        },
      ],
      note: "用學校或醫院的團隊帳號時，這個開關可能由管理者控制。",
    },
    {
      title: "請它做一份 Word 衛教單",
      why: "內容已經核對過了，這一步只排版。把「不要改內容」講清楚，它才不會順手改句子。",
      do: ["① 按「＋」，選「上傳或新增檔案」，放入 handout.md", "② 貼上下面的提示詞，送出", "③ 等它做好，在對話裡下載檔案"],
      prompt: `把我上傳的衛教單做成一份 Word 檔，照抄內容，只做排版。
給誰看：腹腔鏡手術後要回家的病人和家屬，很多是長輩。
版面：A4 直式，內文 14 pt 以上，標題明顯，一行一件事。
保留所有【依你的醫療團隊指示】和空格，我要印出來手寫。
參考資料放最後一頁，可以小一點。
不要新增、刪掉或改寫任何一句照護內容。
做完告訴我：總共幾頁、內文幾 pt、有沒有哪一句和原文不一樣。`,
      shots: [
        {
          alt: "對話框放好衛教單和提示詞，回答裡出現 Word 檔",
          cap: "做好的檔案會出現在回答裡。圖只表示位置，你的畫面會不一樣。",
          ui: {
            frame: "web",
            bar: "claude.ai",
            main: [
              { t: "handout.md", k: "file", n: 1 },
              { t: "把我上傳的衛教單做成一份 Word 檔，照抄內容，只做排版。…", k: "me", n: 2 },
              { t: "做好了：3 頁，內文 14 pt。", k: "ai" },
              { t: "衛教單.docx", k: "file", n: 3 },
            ],
          },
        },
      ],
    },
    {
      title: "打開 Word 檢查",
      why: "它說「和原文一樣」，你還是要自己看過。印出來才發現就晚了。",
      do: [
        "到「下載」資料夾打開檔案。上面有黃色的「受保護的檢視」，就按「啟用編輯」，才能修改和列印",
        "看頁數。我們做出來是 3 頁：衛教內容 2 頁、參考資料 1 頁",
        "對照原稿的數字：體溫、公斤、週數、小時",
        "看空格有沒有留著，寫不寫得下",
        "按「檔案 → 列印」看預覽，注意有沒有一句話被切到下一頁",
      ],
      shots: [
        { img: "07-word-pages", from: out, alt: "Word 衛教單的第 1、2 頁，119 那一行有紅框", cap: "Word 檔的第 1、2 頁，第 3 頁是參考資料。第 2 頁的「馬上打 119」用紅框標出來，空格也都留著。這是轉成圖片的樣子，用 Word 打開時字型和換行會有點不同。" },
        { img: "07-word-report", from: cc, alt: "Claude 做完 Word 後回報頁數、差異和字型提醒", cap: "這次示範用的是 Claude Code，提示詞只改了檔案位置。① 頁數 ② 它說沒有改到句子 ③ 換一台電腦，換行可能不同，要先看預覽列印。" },
      ],
    },
    {
      title: "同一份內容做成簡報",
      why: "簡報是拿來講的，字要少很多。先限制張數、行數和字級，它才會取捨。",
      do: ["留在同一個對話，貼上提示詞", "等它做好，下載後用 PowerPoint 打開", "每一張都看過，再看下方的備忘稿"],
      prompt: `用同一份衛教單做一份 PowerPoint，護理師在床邊對著病人和家屬講，大約 5 分鐘。
張數：6 張以內，16:9。
每張：標題是一句完整的話，下面最多 4 行，字 28 pt 以上。
必須有一張專門講「什麼情況要立刻回醫院」。
每張的備忘稿寫上：護理師可以怎麼講、這張的內容出自第幾筆參考資料。
只用衛教單裡有的內容，不要補數字、不要找圖。
做完告訴我：哪些內容因為放不下而沒有寫進去。`,
      shots: [{ img: "07-ppt-pages", from: out, alt: "六張簡報，第五張講什麼情況要立刻回醫院", cap: "我們做出來的 6 張。看左下角第 5 張：行數有守住，但「尿難解、單腳腫痛、咳血、變喘、快昏倒」都擠在同一行，講的時候會太趕。步驟 7 會拆開。" }],
    },
    {
      title: "找出被縮短的句子",
      why: "內容變短，意思就可能跟著變。提示詞最後一行就是要它自己列出來。",
      do: ["看它回報哪些內容被縮短、哪些沒放進去", "每一項問自己：病人只看到這幾個字，會不會做錯", "會做錯的，請它改回完整的說法"],
      shots: [{ img: "07-ppt-report", from: cc, alt: "Claude 列出簡報上被縮短的三處內容", cap: "看紅框：「沒有醫師指示，不要自己擦抗生素藥膏或來源不明的藥」變成「藥膏不亂擦」，「小便解不出來或很難解」變成「尿難解」。" }],
    },
    {
      title: "一次改一件事",
      why: "一次丟五個要求，改壞了很難看出是哪一個造成的。",
      do: ["① 說清楚第幾張、要改什麼、其他不要動", "② 下載新的檔案，只檢查剛才改的地方", "確定沒問題，再說下一件事"],
      prompt: `只改第 5 張「什麼情況要立刻回醫院」，其他張不要動。
問題：一行塞太多症狀，講的時候會太趕。
請拆成兩張：一張是「聯絡醫院或回醫院」，一張是「馬上打 119」。
症狀用衛教單的原句，不要縮短。放不下就再多一張，不要把字縮小。
改完列出：這幾張各有哪些症狀，和衛教單比有沒有少。`,
      shots: [
        {
          alt: "在對話裡說只改第 5 張，拿到新的檔案",
          cap: "拿到的是新檔案，下載後改成你認得的檔名，才不會和舊的弄混。",
          ui: { frame: "web", bar: "claude.ai", main: [{ t: "只改第 5 張，其他張不要動。…", k: "me", n: 1 }, { t: "改好了，症狀和衛教單一樣，沒有少。", k: "ai" }, { t: "衛教單_床邊說明_第2版.pptx", k: "file", n: 2 }] },
        },
      ],
    },
    {
      title: "想在 Claude 裡改，就用 Slides 或 Docs",
      why: "小地方自己點進去改字，比來回請它改快。",
      do: ["在訊息框選「Output」，再選「Docs」或「Slides」；也可以直接說「做成一份 Slides」", "做好後它會開在對話旁邊，點進去直接打字修改", "要帶走時按「Share」，再按「Export」，選 Word、PowerPoint 或 PDF"],
      shots: [
        { img: "07-help-templates", from: web, alt: "官方說明：從範本開始，包含 Docs 和 Slides", cap: "官方說明頁，不是 app 畫面。① 三個開始的地方：直接說、訊息框的 Output、Artifacts 頁 ② Docs ③ Slides。" },
        { img: "07-help-export", from: web, alt: "官方說明：按 Share 再按 Export 匯出", cap: "官方說明頁。匯出在「Share」裡面，Docs 可以轉 Word，簡報可以轉 PowerPoint。" },
      ],
    },
    {
      title: "分享連結前，看一次誰打得開",
      why: "Docs 和 Slides 做好時只有你看得到。改成「Anyone with the link」以後，拿到連結的人都能看，也能再轉給別人。",
      do: ["用電腦打開，按「Share」。手機 app 不能改分享設定", "看現在是「Only you」「Only people invited」，還是「Anyone with the link」", "確認裡面沒有姓名、病歷號、電話，才把連結傳出去"],
      shots: [{ img: "07-help-share", from: web, alt: "官方說明：免費版可以選只給受邀的人，或任何拿到連結的人", cap: "官方說明頁。還沒分享時，選單上寫的是「Only you」。" }],
      note: "官方寫明：用免費帳號開「Anyone with the link」，帳號要滿 30 天。不想等，就匯出檔案再傳。",
    },
  ],
  stuck: [
    { q: "handout.md 傳不上去", a: "用記事本打開，另存成 .txt 再上傳，內容一樣。" },
    { q: "它只把內容打在對話裡，沒有給檔案", a: "先看步驟 2 的開關。有開的話，再說一次：「請做成可以下載的 .docx 檔」。" },
    { q: "用我的 Word 打開，頁數和它說的不一樣", a: "多半是字型不同。我們試的時候它也提醒，它用替代字型試排，換一台電腦換行會變。請它「統一用微軟正黑體」，再自己調整行距或分頁。" },
    { q: "14 pt 放不進一頁", a: "先不要縮字。請它列出「哪幾句可以移到背面」，由你決定。病人要看的內容放正面，參考資料放最後。" },
    { q: "上傳的 Word 裡有圖，它說看不到", a: "官方說明寫，Word 裡的圖它讀不到。先把檔案轉成 PDF（100 頁以內）再上傳。" },
  ],
  check: ["用自己的電腦打開過 Word 和 PowerPoint，不只看對話裡的預覽", "每個數字都和原稿一樣", "警訊和 119 那一段，一個症狀都沒少", "【依你的醫療團隊指示】的空格還在", "給病人用之前，已經請單位負責的人審過"],
  sources: [
    { label: "Claude 說明中心：建立和編輯檔案", href: "https://support.claude.com/en/articles/12111783" },
    { label: "Claude 說明中心：Artifacts 是什麼、怎麼匯出", href: "https://support.claude.com/en/articles/17153992" },
    { label: "Claude 說明中心：分享 Artifacts", href: "https://support.claude.com/en/articles/9547008" },
    { label: "Claude 說明中心：Claude Docs 入門", href: "https://support.claude.com/en/articles/16923645" },
    { label: "Claude 說明中心：上傳檔案的限制", href: "https://support.claude.com/en/articles/8241126" },
    { label: "Claude 價格頁：各方案能用的功能", href: "https://claude.com/pricing" },
  ],
};

export default ch;
