// 立體城市著色週曆（產品部 日曆專案v3）的網站資料：一季三個月（北臺灣・春季）。
// 台北：文字取自產品部 2026-12-01 進度（介紹文暫定，待國文老師定稿）。
// 新北、基隆：週名、日期、節日、介紹文照產品部 2026-12-08/日曆版面/程式/build_cities.py（三城正式頁面用的資料），未改寫。
// 日期格式：[數字, 樣式, 小字]；樣式 r＝紅、g＝不是本月（淡灰）、lr＝小字紅（可和 g 並用，以空白分開）。
// 每個月：網址 #/cal/<id>；素材頁 #/cal/<id>/<cover|w1..w4>（台北舊網址 #/cal/<cover|w1..w4> 仍有效）。
// cut＝割下來的上色素材（透明底、白色貼紙邊；三城都是 12-07 鋼筆淡彩新版）；product＝成品照，有才用（總覽海報也用台北這張）。
window.CALENDAR = {
  title: "立體城市著色週曆",
  season: "民國 116 年 2 月－4 月・北臺灣",
  // 產品首頁主視覺：目前是台北成品照（去背、提亮）；日後換三座城市合照，只要改這裡
  hero: "img/cal/product-bright.webp",
  // 五步教學（照展覽板 A4 的字）
  steps: [
    { name: "取下日曆", text: "一週過完，把這張日曆卡拿下來", img: "img/cal/steps/step1.svg" },
    { name: "翻到背面", text: "背面就是這週的地標線稿", img: "img/cal/steps/step2.svg" },
    { name: "壓下紙片", text: "沿著切線，把地標壓下來", img: "img/cal/steps/step3.svg" },
    { name: "塗上顏色", text: "畫上自己的顏色", img: "img/cal/steps/step4.svg" },
    { name: "摺起來插上", text: "摺成 V 形，插進當月的六角底座", img: "img/cal/steps/step5.svg" }
  ],
  // 每週 pos＝水彩圖裡地標主體的中心（寬%、高%），zoom＝放大倍率；月份頁週列表的小圖以主體置中放大
  months: [
    {
      id: "taipei", city: "台北", month: "二月", year: "一一六年", y: 116, m: 2, num: 2,
      product: "img/cal/product-bright.webp",   // 12-09：A4 展覽板主視覺（去背）再提亮；舊的深藍棚拍圖不再引用
      cover: { img: "img/cal/cover.jpg", text: ["台北是四面環山的盆地，淡水河從城西流過。", "老街、廟宇與摩天大樓，在這座城市裡並存。"] },
      pieces: [
        { id: "cover", label: "封面", sub: "背景・群山", name: "台北盆地", img: "img/cal/cover.jpg", cut: "img/cal/pieces/cover.webp",
          text: ["台北是四面環山的盆地，淡水河從城西流過。", "老街、廟宇與摩天大樓，在這座城市裡並存。"] },
        { id: "w1", label: "第一週", name: "台北101", img: "img/cal/w1.jpg", pos: "71% 47%", zoom: 1.2, cut: "img/cal/pieces/w1.webp",
          days: [[31,"g"],[1,""],[2,""],[3,""],[4,"","立春"],[5,"r","除夕"],[6,"r","春節"]],
          text: ["台北101高508公尺，曾是世界最高的大樓。", "外型像一節節往上長的竹子，寓意節節高升。"] },
        { id: "w2", label: "第二週", name: "龍山寺", img: "img/cal/w2.jpg", pos: "64% 53%", zoom: 1.4, cut: "img/cal/pieces/w2.webp",
          days: [[7,"r","初二"],[8,"r","初三"],[9,""],[10,""],[11,""],[12,""],[13,""]],
          text: ["艋舺龍山寺建於1738年，是台北最古老的廟宇之一。", "屋脊上的龍與燕尾，是匠師一片片拼貼的剪黏。"] },
        { id: "w3", label: "第三週", name: "迪化街", img: "img/cal/w3.jpg", pos: "65% 51%", zoom: 1.33, cut: "img/cal/pieces/w3.webp",
          days: [[14,"r"],[15,""],[16,""],[17,""],[18,""],[19,"","雨水"],[20,"r","元宵"]],
          text: ["大稻埕迪化街，百年來是南北貨與茶葉的集散地。", "街屋立面的山牆與拱窗，留著老台北的繁華。"] },
        { id: "w4", label: "第四週", name: "西門町", img: "img/cal/w4.jpg", pos: "63% 48%", zoom: 1.12, cut: "img/cal/pieces/w4.webp",
          days: [[21,"r"],[22,""],[23,""],[24,""],[25,""],[26,""],[27,""]],
          text: ["西門町是台灣首個行人徒步區，熱鬧了半個世紀。", "走出捷運西門站，就能看見紅磚八角的西門紅樓。"] }
      ]
    },
    {
      id: "xinbei", city: "新北", month: "三月", year: "一一六年", y: 116, m: 3, num: 3,
      cover: { img: "img/cal/xinbei/cover.jpg", text: ["新北環抱著台北，山城、老街一路連到海邊", "淡水河從觀音山腳出海，河口的夕陽最動人"] },
      pieces: [
        { id: "cover", label: "封面", sub: "背景・群山", name: "新北", img: "img/cal/xinbei/cover.jpg", cut: "img/cal/xinbei/pieces/cover.webp",
          text: ["新北環抱著台北，山城、老街一路連到海邊", "淡水河從觀音山腳出海，河口的夕陽最動人"] },
        { id: "w1", label: "第一週", name: "紅毛城", img: "img/cal/xinbei/w1.jpg", pos: "70% 50%", zoom: 1.38, cut: "img/cal/xinbei/pieces/w1.webp",
          days: [[28,"g lr","二二八"],[1,""],[2,""],[3,""],[4,""],[5,""],[6,"","驚蟄"]],
          text: ["淡水紅毛城最早由西班牙人在1628年興建。", "後來作為英國領事館，是台灣現存最古老的建築之一。"] },
        { id: "w2", label: "第二週", name: "九份", img: "img/cal/xinbei/w2.jpg", pos: "68% 50%", zoom: 1.3, cut: "img/cal/xinbei/pieces/w2.webp",
          days: [[7,"r"],[8,""],[9,""],[10,""],[11,""],[12,"","植樹節"],[13,""]],
          text: ["九份因金礦而繁華，曾有「小上海」的稱號。", "沿著豎崎路石階往上走，兩旁是紅燈籠與老茶樓。"] },
        { id: "w3", label: "第三週", name: "平溪", img: "img/cal/xinbei/w3.jpg", pos: "62% 56%", zoom: 1.45, cut: "img/cal/xinbei/pieces/w3.webp",
          days: [[14,"r"],[15,""],[16,""],[17,""],[18,""],[19,""],[20,""]],
          text: ["平溪線小火車穿過山谷，沿途停靠十分、菁桐等小站。", "元宵節前後，一盞盞天燈從鐵道旁升上夜空。"] },
        { id: "w4", label: "第四週", name: "野柳女王頭", img: "img/cal/xinbei/w4.jpg", pos: "62% 55%", zoom: 1.6, cut: "img/cal/xinbei/pieces/w4.webp",
          days: [[21,"r","春分"],[22,""],[23,""],[24,""],[25,""],[26,""],[27,""]],
          text: ["野柳女王頭是海浪與風雨慢慢雕出的蕈狀岩。", "細長的頸子逐年變細，是野柳最有名的風景。"] }
      ]
    },
    {
      id: "keelung", city: "基隆", month: "四月", year: "一一六年", y: 116, m: 4, num: 4,
      cover: { img: "img/cal/keelung/cover.jpg", text: ["基隆三面環山、一面臨海，是北台灣的港口", "人稱雨港，山坡上的人家天天看著大船進港"] },
      pieces: [
        { id: "cover", label: "封面", sub: "背景・群山", name: "基隆", img: "img/cal/keelung/cover.jpg", cut: "img/cal/keelung/pieces/cover.webp",
          text: ["基隆三面環山、一面臨海，是北台灣的港口", "人稱雨港，山坡上的人家天天看著大船進港"] },
        { id: "w1", label: "第一週", name: "正濱漁港", img: "img/cal/keelung/w1.jpg", pos: "70% 62%", zoom: 1.6, cut: "img/cal/keelung/pieces/w1.webp",
          days: [[28,"g"],[29,"g","青年節"],[30,"g"],[31,"g"],[1,""],[2,""],[3,""]],
          text: ["正濱漁港建於日治時期，曾是北台灣重要的漁港。", "港邊老屋漆上繽紛色彩，倒映在海面上像一排彩虹。"] },
        { id: "w2", label: "第二週", name: "廟口夜市", img: "img/cal/keelung/w2.jpg", pos: "68% 52%", zoom: 1.15, cut: "img/cal/keelung/pieces/w2.webp",
          days: [[4,"r","兒童節"],[5,"r","清明"],[6,""],[7,""],[8,""],[9,""],[10,""]],
          text: ["廟口夜市因位在奠濟宮前而得名。", "一排排黃燈籠下，小吃攤從傍晚熱鬧到深夜。"] },
        { id: "w3", label: "第三週", name: "中正公園", img: "img/cal/keelung/w3.jpg", pos: "62% 52%", zoom: 1.15, cut: "img/cal/keelung/pieces/w3.webp",
          days: [[11,"r"],[12,""],[13,""],[14,""],[15,""],[16,""],[17,""]],
          text: ["中正公園的白色大觀音像，立在港邊的山頭。", "登上石階往下看，基隆港與市區一覽無遺。"] },
        { id: "w4", label: "第四週", name: "港口燈塔", img: "img/cal/keelung/w4.jpg", pos: "64% 52%", zoom: 1.4, cut: "img/cal/keelung/pieces/w4.webp",
          days: [[18,"r"],[19,""],[20,"","穀雨"],[21,""],[22,""],[23,""],[24,""]],
          text: ["基隆港口的防波堤上，白色燈塔守著進出的船隻", "入夜後燈光一閃一閃，為海上的船指引回港的路"] }
      ]
    }
  ]
};
