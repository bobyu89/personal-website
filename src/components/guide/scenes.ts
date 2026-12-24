// 圖說跟著插畫維護，課程步驟和提示詞仍以原始教材為準。
interface Scene {
  file: string;
  alt: string;
}

interface ChapterArt extends Scene {
  beforeStep?: Record<number, Scene>;
  finish?: Scene;
}

export const chapterArt: Record<number, ChapterArt> = {
  1: { file: "scene-01", alt: "兔子在路標前選方向，狗指著筆電介紹工具" },
  2: { file: "scene-02", alt: "熊比較四種顏色的毛線球，兔子把選擇記下來" },
  3: { file: "scene-03", alt: "狗拿起大鎖，和熊一起保護筆電裡的資料" },
  4: { file: "scene-04", alt: "狗把一疊零散的筆記交給筆電前的熊" },
  5: {
    file: "verify",
    alt: "熊用放大鏡查原文，兔子在衛教單上圈出要確認的句子",
    beforeStep: { 6: { file: "lookup", alt: "狗從索引櫃找出書目卡，對照手裡的書" } },
    finish: { file: "finish", alt: "三位夥伴完成查證，兔子舉起打勾的紀錄" },
  },
  6: { file: "scene-06", alt: "兔子和狗把專案會反覆用到的資料收進木箱" },
  7: { file: "scene-07", alt: "熊展示完成的圖表和報告，兔子在旁邊鼓掌" },
  8: { file: "scene-08", alt: "熊用一枚葉子印章，在不同紙張上蓋出相同圖樣" },
  9: { file: "scene-09", alt: "狗用一條線把筆電接到書堆，兔子翻書查資料" },
  10: { file: "scene-10", alt: "兔子和熊在沙漏和桌曆旁等筆電完成長任務" },
  11: { file: "scene-11", alt: "兔子和熊拆開紙箱，取出筆電和資料夾" },
  12: { file: "scene-12", alt: "狗和兔子把散亂的文件分門別類放好" },
  13: { file: "scene-13", alt: "熊拿著印有綠葉的衛教單，和螢幕上的網頁對照" },
  14: { file: "scene-14", alt: "熊拿著鑰匙考慮要不要開箱，兔子在筆電旁等候" },
  15: { file: "scene-15", alt: "狗在筆電旁把規則寫進貼有書籤的筆記本" },
  16: { file: "scene-16", alt: "兔子拿手機對著筆電螢幕，和熊一起測試網頁" },
  17: { file: "scene-17", alt: "狗拿出扳手調整筆電旁的齒輪，兔子在旁觀察" },
  18: { file: "scene-18", alt: "熊看著快漏完的沙漏，在筆電旁喝茶休息" },
};
