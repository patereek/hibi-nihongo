(function () {
  "use strict";
  const $ = (id) => document.getElementById(id),
    app = $("app"),
    pop = $("pop"),
    player = $("player");
  const { L, art, icons, readings } = JSON.parse($("content").textContent);
  const sounds = JSON.parse($("audio-data").textContent),
    W = [];
  const topics = ["日本旅遊", "商務餐敘", "時事閱讀"],
    labels = ["每日學習", "課程庫", "我的字典", "測驗", "學習紀錄"],
    navicons = [
      "book-open",
      "library",
      "book-a",
      "clipboard-check",
      "chart-no-axes-column",
    ],
    roles = [["旅客", "站務員"], ["田中", "林"], ["導讀"]],
    forms = [
      "ます形",
      "て形",
      "ない形",
      "た形",
      "可能形",
      "意向形",
      "條件形",
      "可能形・禮貌否定",
      "課文延伸",
    ],
    tabs = ["課文", "單字", "文法", "動詞變化", "必記三句"];
  const hosted =
    location.protocol === "https:" || location.protocol === "http:";
  const baseCount = L.length;
  const feedKey = "hibi-course-feed-v1";
  const builtIn = JSON.parse($("bundle").textContent);
  const EX8DEMO = {"id":"preview-2026-12-21","title":"週間実力テスト","subtitle":"本週體驗試卷｜12/21–12/23 已更新教材","date":"2026-12-21","duration":900,"questions":[{"cat":"文字・語彙","kind":"漢字の読み方","level":"N4","prompt":"貴重品はホテルに預けず、ご自身でお持ちください。　「貴重品」の読み方はどれですか。","choices":["きじゅうひん","きちょうひん","きしょうひん","きちゅうひん"],"key":1,"explain":"貴重品（きちょうひん）是貴重物品。預けず表示不寄放。","topic":"貴重品"},{"cat":"文字・語彙","kind":"漢字の書き方","level":"N4","prompt":"ねんまつねんし の営業時間を確認してください。","choices":["年始年末","年未年始","年末年始","年末年治"],"key":2,"explain":"年末年始（ねんまつねんし）指年底與年初，注意末不是未。","topic":"年末年始"},{"cat":"文字・語彙","kind":"文脈規定","level":"N4","prompt":"フロントの係員：お客様のお荷物は、こちらで夕方まで（　　）。","choices":["預けます","戻します","渡します","預かります"],"key":3,"explain":"飯店是接受保管物品的一方，用預かる；客人交付物品給別人保管時才用預ける。","topic":"預ける／預かる"},{"cat":"文字・語彙","kind":"文脈規定","level":"N4","prompt":"一人千円という（　　）に合わせて、贈り物を選びましょう。","choices":["予算","定員","期限","金利"],"key":0,"explain":"予算是能使用的金錢上限。定員是人數上限，期限是時間限制，金利是利率。","topic":"予算"},{"cat":"文字・語彙","kind":"言い換え","level":"N3","prompt":"去年の交換会では、くじで自分が選んだ品物が当たってしまった。　この文と最も意味が近いものはどれですか。","choices":["自分の品物を友人に渡すことになった。","くじで選んだ品物を買い直すことになった。","自分が用意した品物を自分で受け取ることになった。","自分の品物を選べず、何も受け取れなかった。"],"key":2,"explain":"当たる在抽籤情境指抽中；〜てしまった帶有事出意外的感覺。","topic":"当たる"},{"cat":"文字・語彙","kind":"用法","level":"N3","prompt":"「迷う」が、贈り物を選ぶときと同じ意味で使われている文を選んでください。","choices":["駅へ行く途中で道に迷った。","二つの品物のうち、どちらを買うか迷っている。","地図を見ないで歩いたので迷ってしまった。","初めて来た町で迷わないように地図を持つ。"],"key":1,"explain":"B 是猶豫、難以決定。其餘三句中的迷う表示迷路。","topic":"迷う"},{"cat":"文法","kind":"文の文法","level":"N4","prompt":"荷物を（　　）前に、パスポートを出しておきましょう。","choices":["預けて","預けた","預ける","預け"],"key":2,"explain":"動詞辭書形＋前に；先拿出護照，之後才寄放行李。","topic":"〜前に"},{"cat":"文法","kind":"文の文法","level":"N4","prompt":"店員に、自分が写真を撮る許可を求めるときは何と言いますか。","choices":["写真を撮ってもいいですか。","写真を撮っていただけますか。","写真を撮っておきますか。","写真を撮ったほうがいいですか。"],"key":0,"explain":"〜てもいいですか用來詢問許可；〜ていただけますか則請別人為自己做事。","topic":"〜てもいいですか"},{"cat":"文法","kind":"文の文法","level":"N4","prompt":"明日、友人が何時に（　　）、先に確認しておきましょう。","choices":["来ますか","来るまで","来てから","来るか"],"key":3,"explain":"疑問詞＋動詞普通形＋か，用於間接問句；何時に来るか表示幾點會來。","topic":"疑問詞＋普通形＋か"},{"cat":"文法","kind":"文の組み立て","level":"N3","prompt":"チェックインの前に、荷物を □　□　★　□。　★に入るものはどれですか。","choices":["もらえるか","ホテルに","預かって","電話で聞いた"],"key":0,"explain":"完整順序：ホテルに → 預かって → もらえるか → 電話で聞いた。て形＋もらう表示請對方為自己做事。","topic":"間接問句／〜てもらう"},{"cat":"文法","kind":"文の組み立て","level":"N4","prompt":"プレゼントの交換会に行く前に、□　□　★　□ ね。","choices":["買って","小さな袋も","おいた","ほうがいい"],"key":2,"explain":"完整順序：小さな袋も → 買って → おいた → ほうがいい。ておく指事先準備；た形＋ほうがいい表示建議。","topic":"〜ておく"},{"cat":"文法","kind":"文章の文法","level":"N3","prompt":"次の文章の（　　）に入る最も適切な表現はどれですか。","choices":["まで待つために","かどうか確認するために","ことにするために","はずなのに"],"key":1,"explain":"借りられるかどうか＝是否可以租借。確認するために＝為了確認。先知道資訊才出門。","topic":"〜かどうか","passage":"先週、友人に冬至のゆず湯を勧められました。初めて行くので、タオルを借りられる（　　）、店に電話しました。"},{"cat":"読解","kind":"情報検索","level":"N4","prompt":"午後２時45分にホテルに着いた人は、荷物を預けるためにどうすればいいですか。","choices":["すぐに無料で預ける。","料金を払って預ける。","午後３時まで待つ。","翌日まで待つ。"],"key":2,"explain":"2:30 到 3:00 是準備時間，因此 2:45 抵達須等到 3:00 辦入住。","topic":"營業時間／條件","passage":"【ホテルからのお知らせ】　チェックインは午後３時からです。　チェックイン前のお荷物は午前10時から午後２時30分まで、無料でお預かりします。ただし、午後２時30分から３時までは準備のため、お預かりできません。　貴重品はお客様ご自身でお持ちください。お荷物を受け取る際は、引換券が必要です。"},{"cat":"読解","kind":"内容理解","level":"N4","prompt":"お知らせの内容に合っているものはどれですか。","choices":["指定の時間ならチェックイン前にも預けられる。","午前９時から無料で預けられる。","貴重品も必ずホテルに預ける。","引換券は預けるときだけ必要だ。"],"key":0,"explain":"免費寄放期間為 10:00–14:30；取行李必須出示憑證，貴重品隨身攜帶。","topic":"資訊檢索","passage":"【ホテルからのお知らせ】　チェックインは午後３時からです。　チェックイン前のお荷物は午前10時から午後２時30分まで、無料でお預かりします。ただし、午後２時30分から３時までは準備のため、お預かりできません。　貴重品はお客様ご自身でお持ちください。お荷物を受け取る際は、引換券が必要です。"},{"cat":"読解","kind":"内容理解","level":"N4","prompt":"筆者はどうして買う予定のお茶を変えましたか。","choices":["最初のお茶は値段が高すぎたから。","最初のお茶が店になかったから。","友人に同じお茶をもらったから。","強い香りが苦手な友人もいるから。"],"key":3,"explain":"文章說強い香りが苦手な友人もいる。考量接收禮物者的喜好，因此換成香味不太強的茶。","topic":"文意理解","passage":"今年のクリスマスには、友人たちとプレゼントを交換することになった。予算は一人千円までで、誰に渡すかは当日まで分からない。　私は最初、香りの強いお茶を買うつもりだった。しかし、強い香りが苦手な友人もいることを思い出した。そこで、香りがあまり強くないお茶を選ぶことにした。　普段、自分が好きなものを選ぶのは簡単だが、誰が受け取るか分からないプレゼントを選ぶのは、思ったより難しかった。"},{"cat":"読解","kind":"要点理解","level":"N3","prompt":"筆者がこの文章で最も伝えたいことは何ですか。","choices":["予算の少ない交換会では、品物の種類を減らしたほうがいい。","誰が受け取るか分からないと、相手を考えた品選びは難しい。","自分の好みを優先すれば、贈り物を簡単に決められる。","友人との交換会では、香りのある贈り物を避けるべきだ。"],"key":1,"explain":"需要綜合第一段的抽籤條件、第二段的選擇轉變，以及末段感想，不能只找單一句子。","topic":"文章主旨","passage":"今年のクリスマスには、友人たちとプレゼントを交換することになった。予算は一人千円までで、誰に渡すかは当日まで分からない。　私は最初、香りの強いお茶を買うつもりだった。しかし、強い香りが苦手な友人もいることを思い出した。そこで、香りがあまり強くないお茶を選ぶことにした。　普段、自分が好きなものを選ぶのは簡単だが、誰が受け取るか分からないプレゼントを選ぶのは、思ったより難しかった。"},{"cat":"聴解","kind":"課題理解","level":"N4","prompt":"男の人は、このあと最初に何をしますか。","choices":["チェックインをする。","引換券を見せる。","荷物を部屋に運ぶ。","パスポートを取り出す。"],"key":3,"explain":"櫃檯人員要求先取出護照等貴重品。注意「このあと最初に」問的是下一步。","topic":"行動順序","audio":["すみません。この荷物を預けてもいいですか。","はい。ただ、パスポートなどの貴重品は先に出してください。","あ、そうですね。少々お待ちください。"]},{"cat":"聴解","kind":"ポイント理解","level":"N3","prompt":"女の人は、どうして今日のうちにプレゼントを買うことにしましたか。","choices":["明日は店の営業時間に間に合わないかもしれないから。","明日は店の定休日だから。","今日だけ安く買えると聞いたから。","友人に今日プレゼントを渡す予定だから。"],"key":0,"explain":"她明天可能工作到很晚，店關門前不一定趕得到。需理解理由，並非店明天休息。","topic":"原因與推論","audio":["明日は仕事が遅くなりそうなんです。店が閉まる前に行けないかもしれないので、プレゼントは今日買っておきます。"]},{"cat":"聴解","kind":"即時応答","level":"N4","prompt":"話を聞いて、ホテルの係員として最も自然な返事を選んでください。","choices":["はい、預けてもよろしいですか。","はい、こちらでお預かりします。","はい、預かってもらえますか。","はい、もう荷物を預けました。"],"key":1,"explain":"客人詢問寄放行李。飯店員工用お預かりします禮貌答應替客人保管。","topic":"角色與禮貌","audio":["すみません、この荷物を夕方まで預かっていただけますか。"]},{"cat":"聴解","kind":"即時応答","level":"N4","prompt":"話を聞いて、年末の挨拶として最も自然な返事を選んでください。","choices":["明けましておめでとうございます。","今年もよろしくお願いいたします。","こちらこそ、来年もよろしくお願いいたします。","お久しぶりです。お元気でしたか。"],"key":2,"explain":"對方以年末道謝與告別，回答こちらこそ、来年もよろしくお願いいたします最自然。新年後才用明けましておめでとうございます。","topic":"年末商務寒暄","audio":["本年も大変お世話になりました。どうぞよいお年をお迎えください。"]}]};
  const dateFor = (d) => new Date(d + "T00:00:00Z");
  const iso = (d) => d.toISOString().slice(0, 10);
  const shifted = (day, n) =>
    iso(new Date(dateFor(day).getTime() + n * 86400000));
  let contentData = builtIn,
    checking = false,
    offlineReady = !hosted,
    lastCheck = "",
    loadingIssue = "";
  function validate(f) {
    const ok = (x) => {
      if (!x) throw Error("教材格式或順序有誤");
    };
    const plain = (x) =>
      typeof x === "string" &&
      x.trim() &&
      x.length <= 4000 &&
      !/[<>&"\u0000-\u001f]/.test(x);
    const validDay = (day) =>
      typeof day === "string" &&
      /^\d{4}-\d\d-\d\d$/.test(day) &&
      iso(dateFor(day)) === day;
    const strings = (a, n) =>
      Array.isArray(a) && a.length === n && a.every(plain);
    const pairs = (a, n) =>
      Array.isArray(a) && a.length >= n && a.every((p) => strings(p, 2));
    ok(
      f.format === "hibi-1" &&
        Number.isSafeInteger(f.revision) &&
        f.revision > 0 &&
        Array.isArray(f.lessons) &&
        Array.isArray(f.reports),
    );
    const dates = new Set(L.slice(0, baseCount).filter(c=>!c.demo).map((c) => c.day)),
      rdates = new Set();
    for (const c of f.lessons) {
      ok(validDay(c.day) && c.day >= "2026-11-02" && !dates.has(c.day));
      dates.add(c.day);
      if(c.roleplay!==undefined)ok(Array.isArray(c.roleplay)&&c.roleplay.length===2&&c.roleplay.every(r=>strings(r,7)));
      ok(
        [0, 1, 2].includes(c.theme) && [c.t, c.z, c.focus, c.note].every(plain),
      );
      ok(
        Array.isArray(c.roles) &&
          c.roles.length &&
          c.roles.every(plain) &&
          pairs(c.lines, 5),
      );
      ok(
        Array.isArray(c.tips) &&
          c.tips.length === 3 &&
          new Set(c.tips).size === 3 &&
          c.tips.every((n) => Number.isInteger(n) && !!c.lines[n]) &&
          [0, 1, 2].includes(c.keyLine),
      );
      ok(
        Array.isArray(c.w) &&
          c.w.length >= 8 &&
          c.w.some((w) => w[5]?.length) &&
          new Set(c.w.map((w) => w[0])).size === c.w.length,
      );
      for (const w of c.w)
        ok(
          Array.isArray(w) &&
            w.length === 6 &&
            strings(w.slice(0, 5), 5) &&
            strings(w[4].split("／"), 2) &&
            Array.isArray(w[5]) &&
            (!w[5].length ||
              (w[5].length >= 4 && w[5].length <= 9 && w[5].every(plain))),
        );
      ok(
        Array.isArray(c.g) &&
          c.g.length >= 2 &&
          c.g.every(
            (g) =>
              strings(g, 7) &&
              strings(g[6].split("／"), 3) &&
              new Set(g[6].split("／")).size === 3,
          ),
      );
      ok(
        c.readings &&
          typeof c.readings === "object" &&
          Object.entries(c.readings).every(
            ([x, y]) =>
              plain(x) &&
              plain(y) &&
              !["__proto__", "constructor", "prototype"].includes(x),
          ),
      );
    }
    for (const r of f.reports) {
      ok(
        validDay(r.week) &&
          dateFor(r.week).getUTCDay() === 1 &&
          !rdates.has(r.week) &&
          plain(r.title) &&
          plain(r.summary) &&
          pairs(r.practice, 1),
      );
      ok([...dates].some((day) => day >= r.week && day <= shifted(r.week, 6)));
      rdates.add(r.week);
    }
    validateExamFeed(f,dates,validDay,plain,ok);
    return f;
  }
  function addLessons(f, start = 0) {
    for (const c of f.lessons.slice(start)) {
      const {
        day,
        theme,
        t,
        z,
        roles,
        focus,
        note,
        lines,
        w,
        g,
        tips,
        keyLine,
        readings: kanji,
      } = c;
      const weekday = (dateFor(day).getUTCDay() + 6) % 7;
      L.push({
        day,
        theme,
        t,
        z,
        roles,
        focus,
        note,
        lines,
        w,
        g,
        tips,
        keyLine,
        kanji,roleplay:c.roleplay,
        weekday,
        weekStart: shifted(day, -weekday),
        weekEnd: shifted(day, 6 - weekday),
      });
      for (const [k, v] of Object.entries(kanji))
        if (!Object.hasOwn(readings, k)) readings[k] = v;
    }
  }
  try {
    const saved = JSON.parse(localStorage.getItem(feedKey));
    if (saved && saved.revision >= builtIn.revision)
      contentData = validate(saved);
  } catch (e) {
    loadingIssue = "無法讀取已下載教材，請重新匯入或連線更新。";
  }
  addLessons(contentData);
  function weekReport(w) {
    const r = contentData.reports.find((r) => r.week === w.start);
    if (!r) return '<p class="mut mt">本週課程已彙整，正式週報尚未加入。</p>';
    return (
      '<section class="panel pad mt report"><span class="tag">學習週報</span><h2>' +
      r.title +
      "</h2><p>" +
      r.summary +
      "</p><h3 class=mt>口說練習 <small>先試著說，再點題目看答案</small></h3>" +
      r.practice
        .map(
          ([q, a], i) =>
            "<details class=item><summary>" +
            num(i + 1) +
            "　" +
            q +
            '</summary><div class="box row"><div class=jp>' +
            jtext(a) +
            "</div>" +
            vol(a) +
            "</div></details>",
        )
        .join("") +
      "</section>"
    );
  }
  function notice() {
    const r = contentData.reports
      .filter(r=>!(["2026-12-07","2026-12-14"].includes(r.week)&&r.summary.includes("示範課")))
      .slice()
      .sort((a, b) => b.week.localeCompare(a.week))[0];
    const w = r && weeks.find((w) => w.start === r.week);
    const last = order[order.length - 1];
    return (
      '<div class="news"><button class=link data-act="choose:' +
      last +
      '">' +
      I("calendar-days") +
      " 最新課程 " +
      md(L[last].day) +
      "</button>" +
      '<button class=link data-act="archiveTop">' +
      I("book-open") +
      " 從第 1 章開始</button>" +
      '<button class=link data-act="settings">' +
      I("download") +
      (hosted ? " 教材更新" : " 匯入教材") +
      "</button>" +
      (w?'<button class="link" data-act="summary:'+w.no+'">'+I("book-open")+' 最新週報 '+md(w.start)+'</button>':'')+'</div>'
    );
  }
  function updateLabel() {
    const status = $("status");
    status.innerHTML =
      I(hosted && navigator.onLine ? "circle-check" : "cloud-off") +
      " " +
      (!persist
        ? "暫存模式"
        : offlineReady
          ? hosted && navigator.onLine
            ? "已備妥離線版"
            : "可離線"
          : navigator.onLine
            ? "已連線"
            : "離線");
    if ($("feedInfo")) $("feedInfo").textContent = checkInfo();
  }
  function checkInfo() {
    return (
      "教材 v" +
      contentData.revision +
      " · " +
      contentData.reports.length +
      " 份週報 · 最新課程 " +
      L[order[order.length - 1]].day +
      "。" +
      (checking ? "正在檢查更新…" : loadingIssue || lastCheck)
    );
  }
  function settingsText() {
    return (
      '<h3 class=mt>教材與週報</h3><p class="mut mt" id=feedInfo></p><div class="flex mt">' +
      (hosted ? B("檢查更新", "refreshFeed", "rotate-ccw", "main") : "") +
      B("匯入教材", "selectFeed", "upload") +
      '<input type=file accept=".json,application/json" hidden id=courseFile></div><p class="mut mt">' +
      (hosted
        ? "開啟、回到前景或恢復連線時會檢查更新。" +
          (offlineReady
            ? "已儲存離線內容。"
            : "首次使用請保持連線，等到顯示已備妥離線版。")
        : "本機預覽可匯入 Hibi-feed.json。網站發布後，請從正式網址開啟以自動接收教材。") +
      '</p><p class="mut mt">內建 4 課附日語男聲。新教材沒有音檔時會嘗試裝置的日語語音，音色及離線可用性由裝置決定。</p><h3 class=mt>學習進度</h3>'
    );
  }
  function installContent(f, manual) {
    validate(f);
    if (f.revision < contentData.revision) throw Error("保留較新版本");
    if (f.revision === contentData.revision) {
      if (JSON.stringify(f) !== JSON.stringify(contentData))
        throw Error("同版教材不一致");
      lastCheck = "教材已是最新版本。";
      if (manual) msg(lastCheck);
      return;
    }
    const old = contentData.lessons;
    if (
      old.some((c, i) => JSON.stringify(c) !== JSON.stringify(f.lessons[i])) ||
      contentData.reports.some((r) => !f.reports.some((a) => a.week === r.week)) ||
      ["dailyExams","weeklyExams"].some(k=>(contentData[k]||[]).some((e,i)=>JSON.stringify(e)!==JSON.stringify((f[k]||[])[i])))
    )
      throw Error("缺少原教材");
    const stored = JSON.parse(localStorage.getItem(feedKey));
    if (stored?.revision > f.revision) throw Error("保留其他視窗的新版本");
    const prior = view === 5 ? weeks[reviewWeek - 1].start : "";
    localStorage.setItem(feedKey, JSON.stringify(f));
    const n = L.length;
    contentData = f;
    addLessons(f, old.length);
    L.slice(n).forEach((c, j) => {
      setupLesson(c, n + j);
      S.less.push(fresh());
    });
    readKeys.splice(
      0,
      readKeys.length,
      ...Object.keys(readings).sort((a, b) => b.length - a.length),
    );
    reindex();
    save();
    while (S.awards.heard.length < L.length) {
      S.awards.heard.push([]);
      S.awards.times.push(0);
      S.awards.first.push(null);
      S.awards.bestScore.push(0);
    }
    if (prior) reviewWeek = weeks.find((w) => w.start === prior).no;
    if (!playing && view !== 3 && view !== 2 && view !== 6 && !pop.open)
      render();
    else if (view === 0) {
      $("calendar").dataset.status = "";
      progress();
      const area = app.querySelector(".news");
      if (area) area.outerHTML = notice();
    }
    lastCheck = "新教材已存入此裝置。";
    msg(lastCheck);
    if ($("feedInfo")) profile();
  }
  async function refreshFeed(manual = false) {
    if (!hosted || checking) return;
    const abort = new AbortController(),
      timer = setTimeout(() => abort.abort(), 15000);
    checking = true;
    loadingIssue = "";
    updateLabel();
    try {
      const r = await fetch("./feed.json?t=" + Date.now(), {
        cache: "no-store",
        signal: abort.signal,
      });
      if (!r.ok) throw Error("HTTP");
      installContent(await r.json(), manual);
    } catch {
      loadingIssue = "更新失敗，已保留現有教材。請檢查網路或教材版本。";
      if (manual) msg(loadingIssue);
    } finally {
      checking = false;
      clearTimeout(timer);
      updateLabel();
    }
  }
  async function importFeed(file) {
    if (!file) return;
    try {
      loadingIssue = "";
      installContent(JSON.parse(await file.text()), true);
    } catch {
      loadingIssue = "未匯入。請選擇格式正確、版本較新的 Hibi-feed.json。";
    }
    updateLabel();
  }
  function connect() {
    if (!hosted) return;
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("./sw.js", { updateViaCache: "none" })
        .then(() => navigator.serviceWorker.ready)
        .then(() => {
          offlineReady = true;
          updateLabel();
        })
        .catch(() => {
          loadingIssue = "離線儲存尚未完成。";
          updateLabel();
        });
    }
    addEventListener("online", () => refreshFeed());
    addEventListener("offline", updateLabel);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && navigator.onLine) refreshFeed();
    });
    addEventListener("pageshow", (e) => {
      if (e.persisted) refreshFeed();
    });
    if (navigator.onLine) refreshFeed();
  }

  function setupLesson(c, i) {
    c.ids = c.w.map((w) => {
      w.c = i;
      return W.push(w) - 1;
    });
    c.phrases = c.phrases || c.tips.map((n) => c.lines[n]);
    c.date = c.day.replaceAll("-", " / ");
  }
  L.forEach(setupLesson);
  icons.bell =
    '<path d="M6 8a6 6 0 0 1 12 0c0 6 3 6 3 9H3c0-3 3-3 3-9M10 21q2 2 4 0"/>';
  const I = (x) =>
      '<svg class=ic viewBox="0 0 24 24" aria-hidden=true>' +
      icons[x] +
      "</svg>",
    B = (s, a, i = "", k = "") =>
      '<button class="btn ' +
      k +
      '" data-act="' +
      a +
      '">' +
      (i ? I(i) : "") +
      s +
      "</button>",
    ic = (x, a, label, k = "") =>
      '<button class="icbtn ' +
      k +
      '" data-act="' +
      a +
      '" aria-label="' +
      label +
      '" title="' +
      label +
      '">' +
      I(x) +
      "</button>",
    vol = (t) => ic("volume-2", "voice:" + t, "聽 " + t),
    title = (s) =>
      "<div class=row><h2>" + s + "</h2>" + ic("x", "close", "關閉") + "</div>",
    intro = (s, z) => "<h1 class=lead>" + s + "</h1><p class=sub>" + z + "</p>",
    bar = (x) => '<div class=bar><div style="width:' + x + '%"></div></div>',
    num = (x) => String(x).padStart(2, "0");
  // Display dates are independent of the lesson indices used by saved progress.
  const archive = JSON.parse($("archive").textContent),
    past = [],
    order = [],
    weeks = [],
    timeline = [];
  let pastId = null;
  for (const [start, data] of Object.entries(archive)) {
    for (const d of data.days) {
      d.weekStart = start;
      d.weekday = (dateFor(d.day).getUTCDay() + 6) % 7;
      d.date = d.day;
      d.id = -1 - past.length;
      past.push(d);
    }
  }
  const book = (i) => (i < 0 ? past[-1 - i] : L[i]);
  function reindex() {
    order.splice(
      0,
      order.length,
      ...L.map((_, i) => i).sort((a, b) => L[a].day.localeCompare(L[b].day)),
    );
    const live = order.filter((i) => !L[i].demo);
    const listed = new Set(live.map((i) => L[i].day));
    timeline.splice(
      0,
      timeline.length,
      ...[
        ...past.filter((d) => !listed.has(d.day)).map((d) => d.id),
        ...live,
      ].sort((a, b) => book(a).day.localeCompare(book(b).day)),
    );
    weeks.length = 0;
    for (const start of [
      ...new Set([...Object.keys(archive), ...live.map((i) => L[i].weekStart)]),
    ].sort((a,b)=>Number(a<"2026-11-02")-Number(b<"2026-11-02")||a.localeCompare(b))) {
      const all = timeline.filter((i) => book(i).weekStart === start),
        no = weeks.length + 1;
      weeks.push({
        no,
        start,
        end: shifted(start, 6),
        all,
        ids: all.filter((i) => i >= 0),
        hist: all.filter((i) => i < 0),
        data: archive[start],
      });
    }
    let count=0;timeline.forEach(i=>{if(book(i).day>="2026-11-02")book(i).number=++count});
    for (const c of [...past, ...L])
      c.chapter = weeks.find((w) => w.start === c.weekStart).no;
  }
  reindex();
  const md = (d) => d.slice(5).replace("-", "/"),
    range = (w) =>
      w.start.slice(0, 4) +
      "年 " +
      md(w.start) +
      " – " +
      (w.start.slice(0, 4) === w.end.slice(0, 4)
        ? ""
        : w.end.slice(0, 4) + "/") +
      md(w.end),
    label = (c) => (c.demo ? "示範" : c.day<"2026-11-02"?"附錄":"第 " + c.number + " 課"),
    stamp = (c) =>
      label(c) + " · " + md(c.day) + (c.kind ? " · " + c.kind : ""),
    weekWords = (w) => w.ids.flatMap((i) => L[i].ids),
    completed = (i) =>
      i < 0 ? S.historyDays.includes(book(i).day) : S.less[i].done,
    weekStatus = (w) =>
      w.all.length
        ? "已學 " + w.all.filter(completed).length + " / " + w.all.length
        : "主題索引";
  let reviewWeek = 0;
  function calendar(w) {
    let selected = view === 5 ? null : view === 6 ? pastId : S.id;
    const arrow = (dir) =>
      '<button class=icbtn aria-label="' +
      (dir < 0 ? "上一章" : "下一章") +
      '" title="' +
      (dir < 0 ? "上一章" : "下一章") +
      '" data-act="week:' +
      (w.no + dir) +
      '" ' +
      (weeks[w.no + dir - 1] ? "" : "disabled") +
      ">" +
      I(dir < 0 ? "chevron-left" : "chevron-right") +
      "</button>";
    let days = Array.from("一二三四五六日", (day, k) => {
      const id = w.all.find((i) => book(i).weekday === k),
        c = book(id);
      const d = new Date(w.start + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + k);
      const date = md(d.toISOString().slice(0, 10));
      const active = id === selected;
      return (
        '<button class="day" ' +
        (c
          ? 'data-act="choose:' +
            id +
            '" title="' +
            stamp(c) +
            " · " +
            c.z +
            " · " +
            (id < 0 ? c.kind : stat(S.less[id])) +
            '" aria-label="' +
            c.date +
            " " +
            label(c) +
            " " +
            c.z +
            " " +
            (id < 0 ? c.kind : stat(S.less[id])) +
            '"'
          : 'disabled title="當天尚無教材"') +
        (active ? ' aria-current="date"' : "") +
        "><span>週" +
        day +
        "</span><b>" +
        date +
        "</b><span class=ds>" +
        (c ? (completed(id) ? I("check") : "") + label(c) : "–") +
        "</span></button>"
      );
    }).join("");
    return (
      '<div class="week panel"><div class="chapterSwitch">' +
      arrow(-1) +
      '<label class="dateChoice"><strong>' +
      I("calendar-days") +
      chapterName(w) +
      " <span>▾</span></strong><small>" +
      range(w) +
      '</small><select id=dates aria-label="按日期選課">' +
      (view === 5 ? "<option selected disabled>按日期選課</option>" : "") +
      weeks
        .map(
          (u) =>
            '<optgroup label="' +
            chapterName(u) +
            "　" +
            range(u) +
            '">' +
            ('<option value="week' +
              u.no +
              '">每週總結' +
              (u.all.length ? "" : " · 主題索引") +
              "</option>") +
            u.all
              .map(
                (i) =>
                  '<option value="' +
                  i +
                  '" ' +
                  (selected === i ? "selected" : "") +
                  ">" +
                  stamp(book(i)) +
                  "　" +
                  book(i).z +
                  "</option>",
              )
              .join("") +
            "</optgroup>",
        )
        .join("") +
      "</select></label>" +
      arrow(1) +
      "</div><div class=days>" +
      days +
      '</div><button class=recap data-act="summary:' +
      w.no +
      '" ' +
      (view === 5 ? "aria-pressed=true" : "") +
      "><b>" +
      I("book-open") +
      " 每週總結</b><small>" +
      weekStatus(w) +
      "</small></button></div>"
    );
  }
  function choose(i) {
    if (i < 0) {
      pastId = i;
      go(6);
      return;
    }
    stop();
    S.id = i;
    save();
    go(0);
  }
  function summary(no) {
    reviewWeek = no;
    go(5);
  }
  function changeWeek(no) {
    if (view === 5 || !weeks[no - 1].all.length) summary(no);
    else choose(weeks[no - 1].all[0]);
  }
  function weekly() {
    if (weeks[reviewWeek - 1].start<"2026-11-02") return archiveWeek(weeks[reviewWeek - 1]);
    const w = weeks[reviewWeek - 1],
      words = weekWords(w),
      grammar = w.ids.flatMap((i) => L[i].g),
      vv = words.filter((i) => W[i][5].length),
      done = w.ids.filter((i) => S.less[i].done).length,
      courses = w.ids
        .map((i) => {
          const c = L[i],
            p = S.less[i],
            [jp, zh] = c.phrases[c.keyLine];
          return (
            '<article class="panel pad"><div class="row"><button class=link data-act="choose:' +
            i +
            '">' +
            stamp(c) +
            " ›</button><small>" +
            stat(p) +
            (p.tries ? " · " + p.score + " 分" : "") +
            "</small></div><h2 class=focus>" +
            c.focus +
            "</h2><p>" +
            c.note +
            '</p><div class="box row"><div class=grow><div class=jp>' +
            jtext(jp) +
            "</div><small>" +
            zh +
            "</small></div>" +
            vol(jp) +
            '</div><div class="flex">' +
            c.g.map((g) => "<span class=tag>" + g[0] + "</span>").join("") +
            '</div><div class="flex mt">' +
            B("回課文", "choose:" + i, "book-open") +
            B(
              p.quiz || currentDaily(i) ? "繼續測驗" : p.tries ? "再考一次" : "課後測驗",
              "quiz:" + i,
              "clipboard-check",
            ) +
            "</div></article>"
          );
        })
        .join("");
    const section = (name, count, body) =>
      '<details class="panel pad mt"><summary><b>' +
      name +
      "</b>　<small>" +
      count +
      "</small></summary>" +
      body +
      "</details>";
    return (
      "<div id=calendar>" +
      calendar(w) +
      '</div><section class="summaryHead panel pad row"><div><h1 class=lead>第 ' +
      w.no +
      " 章 · 每週總結</h1><p class=sub>" +
      range(w) +
      "　｜　" +
      weekStatus(w) +
      "</p>" +
      bar((done / w.ids.length) * 100) +
      "</div><div class=flex>" +
      B("聽重點句", "weekplay", "headphones") +
      B("本章翻卡", "weekcards", "layers", "main") +
      "</div></section>" +
      (w.data?'<details class="history panel pad mt"><summary>原有週講義與日課摘錄</summary><p class=mut>'+htmlSafe(w.data.note)+'</p>'+w.data.days.map(d=>'<details class="item history"><summary>'+md(d.day)+'　'+d.z+'</summary>'+d.extra.map(p=>partView(p)).join('')+'<p>'+htmlSafe(d.g)+'</p>'+d.jp.map(j=>'<p>'+ruby(Array.isArray(j)?j.join('　'):j)+'</p>').join('')+'</details>').join('')+wordSet(w)+w.data.parts.map(p=>partView(p)).join('')+'</details>':'')+
      (contentData.reports.some(r=>r.week===w.start&&['2026-12-07','2026-12-14'].includes(r.week)&&r.summary.includes('示範課'))?'<details class="history mt panel pad"><summary>舊版週報（含示範課）</summary>'+weekReport(w)+'</details>':weekReport(w)) +
      examPanel(w) + '<div class="recapGrid mt">' +
      courses +
      "</div>" +
      section(
        "文法與例句",
        grammar.length + " 組",
        grammar.map(gram).join(""),
      ) +
      section(
        "本章單字",
        words.length + " 個詞條",
        "<div class=two>" + words.map((i) => row(i)).join("") + "</div>",
      ) +
      section(
        "動詞變化",
        vv.length + " 個動詞",
        vv
          .map(
            (i) =>
              "<details class=item><summary class=word>" +
              W[i][0] +
              "　<small>" +
              W[i][3] +
              "</small></summary>" +
              verbs(W[i]) +
              "</details>",
          )
          .join(""),
      ) +
      '<div class="row mt">' +
      B("回到" + label(C()), "go:0", "book-open") +
      (weeks[w.no]
        ? B("下一章", "summary:" + (w.no + 1), "chevron-right")
        : "") +
      "</div>"
    );
  }
  const storage = "hibi-local-v2",
    fresh = () => ({
      read: [],
      seen: [],
      pos: 0,
      time: 0,
      date: "",
      done: false,
      tries: 0,
      score: null,
      quiz: null,
      last: null,
      lastRead: 0,
    });
  const hourGoals = [1, 5, 10, 25, 50, 100],
    runGoals = [3, 7, 14, 30, 60, 100];
  const artMedals = JSON.parse($("medal-art").textContent);
  const taipeiDay = () => iso(new Date(Date.now() + 8 * 3600e3));
  const clock = (ms) =>
    [
      Math.floor(ms / 3600000),
      Math.floor(ms / 60000) % 60,
      Math.floor(ms / 1000) % 60,
    ]
      .map(num)
      .join(":");
  function validAwards(a = {}) {
    const list = (xs) =>
      Array.isArray(xs)
        ? [...new Set(xs.filter((x) => Number.isInteger(x) && L[x]))]
        : [];
    const dates = {};
    for (const [k, v] of Object.entries(a.days || {}))
      if (
        /^\d{4}-\d\d-\d\d$/.test(k) &&
        Number.isInteger(v) &&
        v >= 0 &&
        v <= 86400000 &&
        !isNaN(+dateFor(k))
      )
        dates[k] = v;
    return {
      heard: L.map((c, i) => [
        ...new Set(
          (Array.isArray(a.heard?.[i]) ? a.heard[i] : []).filter(
            (n) => Number.isInteger(n) && n >= 0 && n < c.lines.length,
          ),
        ),
      ]),
      bestScore: L.map((_, i) =>
        Number.isInteger(a.bestScore?.[i]) &&
        a.bestScore[i] <= 100 &&
        a.bestScore[i] >= 0
          ? a.bestScore[i]
          : 0,
      ),
      days: dates,
      times: L.map((_, i) =>
        Number.isSafeInteger(a.times?.[i]) && a.times[i] > 0 ? a.times[i] : 0,
      ),
      first: L.map((_, i) =>
        Number.isSafeInteger(a.first?.[i]) && a.first[i] >= 0
          ? a.first[i]
          : null,
      ),
      fin: list(a.fin),
      hundred: list(a.hundred),
      tests: Array.isArray(a.tests)
        ? [
            ...new Set(
              a.tests.filter(
                (k) =>
                  typeof k === "string" &&
                  /^\d{4}-\d\d-\d\d$/.test(k) &&
                  !isNaN(+dateFor(k)),
              ),
            ),
          ]
        : [],
      paused: a.paused === true,
    };
  }
  function scores() {
    const a = S.awards,
      total = Object.values(a.days).reduce((n, x) => n + x, 0);
    const dates = [
      ...new Set([
        ...a.tests,
        ...Object.keys(a.days).filter((d) => a.days[d] >= 300000),
      ]),
    ].sort();
    let streak = 0,
      best = 0,
      last = "";
    const prior = (d) => shifted(d, dateFor(d).getUTCDay() === 1 ? -2 : -1);
    for (const day of dates) {
      streak =
        last === shifted(day, -1) || prior(day) === last ? streak + 1 : 1;
      best = Math.max(streak, best);
      last = day;
    }
    if (last !== taipeiDay() && last !== prior(taipeiDay())) streak = 0;
    const hrs = hourGoals.filter((h) => total >= h * 36e5),
      runs = runGoals.filter((g) => best >= g);
    const xp = a.fin.length * 20 + a.hundred.length * 15;
    return {
      total,
      streak,
      best,
      xp,
      hrs,
      runs,
      level: 1 + Math.floor(xp / 100),
    };
  }
  function rewardLesson(i, test = false) {
    const a = S.awards,
      p = S.less[i],
      parts = [];
    if (test && !a.tests.includes(taipeiDay())) a.tests.push(taipeiDay());
    a.bestScore[i] = Math.max(a.bestScore[i] || 0, p.score || 0);
    if (
      a.bestScore[i] >= 80 &&
      a.heard[i]?.length === L[i].lines.length &&
      p.read.length === L[i].lines.length &&
      !a.fin.includes(i)
    ) {
      if (!p.done) done(i, true);
      a.fin.push(i);
      a.first[i] = a.times[i] || 0;
      parts.push("完成本課 +20 XP");
    }
    if (p.score === 100 && !a.hundred.includes(i)) {
      a.hundred.push(i);
      parts.push("本課首次滿分 +15 XP");
    }
    const after = scores();
    if (parts.length) msg(parts.join("　"));
    save();
    refreshTime();
    return parts.join("　");
  }
  function medal(key, title, info, on) {
    return (
      '<div class="medal ' +
      (on ? "earned" : "") +
      '"><img alt="" src="' +
      artMedals[key] +
      '"><b>' +
      title +
      "</b><small>" +
      info +
      "</small></div>"
    );
  }
  function hall() {
    let a = S.awards,
      m = scores(),
      next = hourGoals.find((n) => m.total < 36e5 * n);
    return (
      '<section class="panel pad mt hall"><div class=row><h2>我的成就</h2>' +
      B("學習提醒", "reminders", "bell") +
      '</div><div class="row mt"><b class=link>Lv. ' +
      m.level +
      "　" +
      m.xp +
      " XP</b><small>下個等級還差 " +
      (100 - (m.xp % 100)) +
      " XP</small></div>" +
      bar(m.xp % 100) +
      '<div class="medals">' +
      medal(
        "finish",
        "初次完課",
        a.fin.length
          ? "已完成 " + a.fin.length + " 課"
          : "讀完、聽完、達 80 分",
        a.fin.length,
      ) +
      medal(
        "perfect",
        "滿分之星",
        a.hundred.length ? a.hundred.length + " 課滿分" : "測驗得 100 分",
        a.hundred.length,
      ) +
      medal("hours", "時光累積", clock(m.total), m.hrs.length) +
      medal("streak", "連日精進", "連續 " + m.streak + " 天", m.runs.length) +
      '</div><p class="mt mut">今天已學 ' +
      clock(a.days[taipeiDay()] || 0) +
      "　·　最長連續 " +
      m.best +
      " 天</p>" +
      '<h3 class=mt>時數里程碑 <small>達標解鎖時數徽章</small></h3><div class="steps">' +
      hourGoals
        .map(
          (g) =>
            '<span class="' +
            (m.hrs.includes(g) ? "won" : "") +
            '">' +
            (m.hrs.includes(g) ? "✓ " : "") +
            g +
            " 小時</span>",
        )
        .join("") +
      "</div><p class=mut>" +
      (next
        ? "距離下一枚時數徽章還有 " + clock(next * 36e5 - m.total)
        : "時數徽章已全部集滿") +
      "</p>" +
      "<h3 class=mt>連續學習 <small></small></h3><div class=steps>" +
      runGoals
        .map(
          (g) =>
            '<span class="' +
            (m.runs.includes(g) ? "won" : "") +
            '">' +
            (m.runs.includes(g) ? "✓ " : "") +
            g +
            " 天</span>",
        )
        .join("") +
      "</div>" +
      '<details class="item mut"><summary>如何計時與獲得獎勵？</summary>每課讀完課文、聽完每一句且測驗最高達 80 分，獲得 20 XP，該課首次 100 分另加 15 XP。手動勾選完成不計分。重考可挑戰滿分，每項成就只獎勵一次。每 100 XP 升一級。<br>每天學滿 5 分鐘或交卷即算一天，依台灣日期計算，週日休息不斷連。閱讀、練習和測驗計時，背景、手動暫停或 90 秒沒有操作且未播放時停止。時間為本機估算。</details></section>'
    );
  }
  function strip() {
    return (
      '<div class=study><button data-act="go:4" aria-label="我的成就" id=points></button><button data-act=timer id=elapsed></button><button data-act=reminders class=notify>' +
      I("bell") +
      " 提醒</button></div>"
    );
  }
  let activity = Date.now(),
    previous = Date.now(),
    lastPersist = 0;
  function refreshTime() {
    if (!$("elapsed")) return;
    const m = scores(),
      a = S.awards;
    $("elapsed").textContent =
      (a.paused ? "▶ 繼續 " : "Ⅱ 本課 ") + clock(a.times[S.id] || 0);
    $("elapsed").title = a.paused ? "繼續計時" : "暫停計時";
    $("points").textContent = "Lv. " + m.level + " · " + m.xp + " XP";
  }
  function tick(force = false) {
    const now = Date.now(),
      delta = now - previous;
    previous = now;
    const a = S.awards,
      test =
        view === 3 &&
        qId >= 0 &&
        !!S.less[qId]?.quiz &&
        document.querySelector(".opt");
    const study =
      view === 6 ||
      view === 0 ||
      view === 2 ||
      view === 5 ||
      test || e8Viewing ||
      (pop.querySelector(".flash") && pop.open);
    if (
      delta > 0 &&
      delta <= 5000 &&
      !a.paused &&
      !document.hidden &&
      study &&
      (playing || now - activity < 90000) &&
      !(pop.open && ($("feedInfo") || $("pushInfo")))
    ) {
      const before = scores(),
        day = taipeiDay();
      a.days[day] = (a.days[day] || 0) + delta;
      const i = test ? qId : e8Viewing&&S.examV8.active?.type==="daily" ? L.findIndex(c=>c.day===S.examV8.active.day&&!c.demo) : view === 0 ? S.id : -1;
      if (i >= 0) a.times[i] = (a.times[i] || 0) + delta;
      const after = scores();
      if (after.hrs.length > before.hrs.length) {
        msg("累積學習 " + after.hrs.at(-1) + " 小時 · 徽章解鎖");
        force = true;
      }
      if (after.runs.length > before.runs.length) {
        msg("已連續學習 " + after.streak + " 天");
        force = true;
      }
      refreshTime();
    }
    if(S.examV8.active?.deadline && now>=S.examV8.active.deadline && !e8Viewing)e8Submit(true,false);
    if (force || now - lastPersist >= 10000) {
      save();
      lastPersist = now;
    }
  }
  function timing() {
    ["pointerdown", "keydown", "scroll", "touchstart"].forEach((k) =>
      document.addEventListener(
        k,
        () => {
          activity = Date.now();
        },
        { passive: true },
      ),
    );
    document.addEventListener("visibilitychange", () => {
      previous = Date.now();
      if (!document.hidden) activity = previous;
      else save();
    });
    addEventListener("pagehide", () => save());
    setInterval(() => tick(), 1000);
    refreshTime();
  }
  function checklist() {
    const i = S.id,
      a = S.awards,
      n = C().lines.length;
    return (
      '<div class="goals"><span>閱讀 ' +
      P().read.length +
      "/" +
      n +
      "</span><span>聽力 " +
      (a.heard[i]?.length || 0) +
      "/" +
      n +
      "</span><span>最高 " +
      (a.bestScore[i] || 0) +
      " 分</span></div><small class=goalNote>" +
      (a.fin.includes(i)
        ? "已領完課獎勵 20 XP"
        : "讀完、聽完及測驗達 80 分可獲 20 XP") +
      (a.hundred.includes(i) ? " · 滿分 +15 XP" : "") +
      "</small>"
    );
  }
  function estimate(c) {
    const minutes = Math.ceil(
      c.lines.reduce((n, p) => n + p[0].length, 0) / 120 +
        c.w.length * 0.28 +
        c.g.length * 0.8 +
        10,
    );
    return "預估 " + minutes + " 分鐘";
  }
  let publicPushKey = "";
  async function reminders() {
    show(
      title("學習提醒") +
        '<div class=box><b>日々の日本語</b><p>先聽一遍，再跟讀一句。點開今天的課程。</p><small>通知預覽 · 尚未發送</small></div><p id=pushInfo role=status>測試版可預覽通知。正式啟用需網站發布並設定推播服務，在 iPhone 上請用 Safari 加入主畫面，再從主畫面開啟並允許通知。</p><div id=pushButtons class="flex mt"></div>',
    );
    if (!hosted || !offlineReady || !window.Notification || !window.PushManager)
      return;
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      const el = $("pushButtons");
      if (!el) return;
      if (sub) {
        $("pushInfo").textContent =
          "此裝置已訂閱。定時提醒需站主完成私人訂閱設定。";
        el.innerHTML =
          B("測試通知", "testPush", "bell") +
          B("停用通知", "stopPush") +
          '<details class="mt"><summary>站主設定</summary><p class=mut>僅將訂閱資料填入自己的 GitHub Actions Secret，請勿公開或貼到對話。</p>' +
          B("複製私人訂閱資料", "copyPush") +
          "</details>";
        return;
      }
      if (Notification.permission === "denied") {
        $("pushInfo").textContent =
          "通知已被關閉。請到裝置設定允許此網站發送通知。";
        return;
      }
      el.innerHTML = B("只測試一則通知", "testPush", "bell");
      const config = await (
        await fetch("./push-config.json", { cache: "no-store" })
      ).json();
      if (/^[A-Za-z0-9_-]{87}$/.test(config.publicKey) && $("pushButtons")) {
        publicPushKey = config.publicKey;
        $("pushInfo").textContent =
          "允許後可訂閱本機。站主還需設定私人訂閱才能定時收到通知。";
        el.innerHTML += B("訂閱提醒", "enablePush", "bell", "main");
      }
    } catch {}
  }
  async function pushAction(kind) {
    try {
      if (kind === "enable" || kind === "test") {
        if ((await Notification.requestPermission()) !== "granted")
          throw Error();
      }
      const reg = await navigator.serviceWorker.ready;
      if (kind === "test")
        return await reg.showNotification("日々の日本語", {
          body: "測試通知 · 先聽一遍，再跟讀一句。",
          icon: "./icon-192.png",
          tag: "hibi-test",
        });
      let sub = await reg.pushManager.getSubscription();
      if (kind === "enable" && !sub) {
        const bytes = Uint8Array.from(
          atob(publicPushKey.replace(/-/g, "+").replace(/_/g, "/") + "="),
          (c) => c.charCodeAt(0),
        );
        await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: bytes,
        });
      } else if (kind === "copy" && sub) {
        await navigator.clipboard.writeText(JSON.stringify(sub.toJSON()));
        $("pushInfo").textContent = "私人訂閱資料已複製，請勿公開。";
        return;
      } else if (kind === "stop" && sub) {
        await sub.unsubscribe();
      }
      await reminders();
    } catch {
      if ($("pushInfo"))
        $("pushInfo").textContent =
          "此裝置未完成設定。請確認網路、主畫面安裝及通知權限。";
    }
  }

  let S = {
      examV8: emptyExamState(),
      drilled:[],historyDays: [],
      archiveKnown: [],
      awards: validAwards(),
      id: order[order.length - 1],
      fur: true,
      zh: true,
      rate: 1,
      known: [],
      fav: [],
      review: {},
      less: L.map(fresh),
    },
    persist = true;
  const C = () => L[S.id],
    P = () => S.less[S.id];
  let view = 0,
    tab = 0,
    filter = 0,
    query = "",
    qId = -1,
    flash = [],
    fi = 0,
    reverse = false,
    tm,
    results = [];
  function checked(s) {
    const int = (n, limit) => Number.isInteger(n) && n >= 0 && n < limit;
    const ids = (xs, n) =>
      Array.isArray(xs) &&
      xs.every((x) => int(x, n)) &&
      new Set(xs).size === xs.length;
    if (
      !Array.isArray(s.less) ||
      s.less.length < 3 ||
      s.less.length > L.length ||
      !int(s.id, s.less.length) ||
      !ids(s.fav, W.length) ||
      !ids(s.known, W.length) ||
      ![0.7, 0.85, 1, 1.2].includes(s.rate)
    )
      throw Error();
    let t = {
      id: s.id,
      fur: s.fur !== false,
      zh: s.zh !== false,
      rate: s.rate,
      fav: s.fav,
      known: s.known,
      review: {},
      less: L.map(fresh),
    };
    for (let i = 0; i < W.length; i++) {
      const r = (s.review || {})[i];
      if (r && int(r.level, 6) && int(r.due, 9e15))
        t.review[i] = { level: r.level, due: r.due };
    }
    s.less.forEach((p, i) => {
      let n = L[i].lines.length;
      if (
        !ids(p.read, n) ||
        !int(p.pos, n) ||
        typeof p.time !== "number" ||
        p.time < 0 ||
        p.time > 90 ||
        !int(p.tries, 1e8) ||
        !(p.score === null || int(p.score, 101)) ||
        typeof p.date !== "string" ||
        !/^[0-9.\/ -]*$/.test(p.date)
      )
        throw Error();
      let l = t.less[i];
      Object.assign(l, {
        read: p.read,
        done: !!p.done,
        date: p.date,
        tries: p.tries,
        score: p.score,
        pos: p.pos,
        time: p.time,
        lastRead: int(p.lastRead, n) ? p.lastRead : 0,
        seen: ids(p.seen, W.length) ? p.seen : [],
      });
      for (let k of ["quiz", "last"])
        if (p[k]) {
          const q = p[k],
            total=q.total===20?20:10, at=k==="last"?total-1:q.at;
          if (
            !int(q.seed, 4294967296) ||
            !int(at,total) ||
            !Array.isArray(q.answers) ||
            !(
              q.answers.length === at + 1 ||
              (k === "quiz" && q.answers.length === at)
            )
          )
            throw Error();
          let qs = questions(i, q.seed,total);
          if (!q.answers.every((a, j) => int(a, qs[j].opts.length)))
            throw Error();
          l[k] = { at, total:k==="quiz"?20:total, when:Number.isSafeInteger(q.when)?q.when:0,seed: q.seed, answers: q.answers };
        }
    });
    t.drilled=Array.isArray(s.drilled)?s.drilled.filter(x=>typeof x==="string"&&/^miss[0-9-]+$/.test(x)).slice(-500):[];
    t.historyDays = past
      .map((c) => c.day)
      .filter(
        (day) => Array.isArray(s.historyDays) && s.historyDays.includes(day),
      );
    t.archiveKnown = Object.entries(archive)
      .flatMap(([key, w]) => w.cards.map((_, i) => key + "-" + i))
      .filter(
        (k) => Array.isArray(s.archiveKnown) && s.archiveKnown.includes(k),
      );
    t.examV8 = validExamState(s.examV8);
    t.awards = validAwards(s.awards);
    t.less.forEach((p, i) => {
      t.awards.bestScore[i] = Math.max(t.awards.bestScore[i], p.score || 0);
      if (p.score === 100 && !t.awards.hundred.includes(i))
        t.awards.hundred.push(i);
    });
    return t;
  }
  function msg(s) {
    $("toast").textContent = s;
    clearTimeout(tm);
    tm = setTimeout(() => ($("toast").textContent = ""), 2600);
  }
  function save() {
    try {
      localStorage.setItem(storage, JSON.stringify(S));
      localStorage.setItem("hibi-exams-v08",JSON.stringify(S.examV8));
    } catch (e) {
      persist = false;
      $("status").textContent = "暫存模式";
    }
  }
  try {
    const s =
      localStorage.getItem(storage) || localStorage.getItem("hibi-local-v1");
    if (s) {const raw=JSON.parse(s);S=checked(raw);if(!raw.examV8){try{const shadow=JSON.parse(localStorage.getItem("hibi-exams-v08"));if(shadow)S.examV8=validExamState(shadow);}catch{}}}
    save();
  } catch {
    persist = false;
  }
  function switchId(list, n) {
    if (list.includes(n)) list.splice(list.indexOf(n), 1);
    else list.push(n);
    save();
  }
  function mark(n) {
    if (n < 0) return;
    let p = P();
    p.lastRead = n;
    if (!p.read.includes(n)) {
      p.read.push(n);
    }
    if (p.read.length === C().lines.length && p.tries) rewardLesson(S.id);
    save();
    progress();
  }
  function done(i, on) {
    let p = S.less[i];
    p.done = on;
    p.date = on ? new Date().toLocaleDateString("zh-TW") : "";
    save();
  }
  function complete(i) {
    done(i, !S.less[i].done);
    view === 0 ? progress() : render();
    msg(S.less[i].done ? "已標記完成" : "已撤銷完成，保留閱讀進度");
  }
  const stat = (p) =>
    p.done
      ? "已完成"
      : p.read.length ||
          p.tries ||
          p.seen.length ||
          p.pos ||
          p.quiz ||
          S.awards.heard[S.less.indexOf(p)]?.length
        ? "學習中"
        : "尚未開始";
  function show(h) {
    pop.innerHTML = h;
    if (!pop.open) {
      if (pop.showModal) pop.showModal();
      else pop.setAttribute("open", "");
    }
    pop.scrollTop = 0;
  }
  function close() {
    if (pop.open) {
      if (pop.close) pop.close();
      else pop.removeAttribute("open");
    }
    cancelVoice();
    clip.pause();
    if (continueAudio && queue.length) {
      continueAudio = false;
      resume();
    }
  }
  function example(t, z) {
    return (
      '<div class="box row"><div><div class=jp>' +
      t +
      "</div><small>" +
      z +
      "</small></div>" +
      vol(t) +
      "</div>"
    );
  }
  function profile() {
    show(
      title("教材與設定") +
        settingsText() +
        "<div class=box>" +
        weeks.filter(w=>w.start>="2026-11-02").length +
        " 章與 10 月附錄、" +
        timeline.length +
        " 筆日課與摘錄、" +
        (W.length +
          Object.values(archive).reduce((n, w) => n + w.cards.length, 0)) +
        " 筆詞卡、" +
        Object.keys(sounds).length +
        " 段日語男聲可離線使用。歷史課文及新增教材使用裝置日語語音。</div><p>" +
        (persist
          ? "進度只存在目前瀏覽器。換檔案或換裝置前，請先匯出備份。"
          : "瀏覽器目前無法儲存。關閉視窗前請匯出備份。") +
        '</p><div class="flex mt">' +
        B("匯出進度", "backup", "download") +
        B("匯入進度", "import", "upload") +
        '<input id=restore type=file hidden accept=".json,application/json"></div><p class="mt mut">可匯入舊版進度。換機時請先更新教材，再匯入進度。尚未啟用 Google 跨裝置同步。</p><p class="mt mut">日々の日本語 · v0.8.1　｜　Kokoro jm_kumo 合成語音 · Lucide 圖示</p>',
    );
    $("courseFile").onchange = (e) => importFeed(e.target.files[0]);
    updateLabel();
    $("restore").onchange = async (e) => {
      try {
        let f = e.target.files[0];
        if (!f) return;
        let b = JSON.parse(await f.text());
        if (![1, 2].includes(b.hibi)) throw Error();
        let s = checked(b.state);
        if (confirm("要用這份備份取代本機目前的紀錄嗎？")) {
          stop();
          S = s;
          save();
          go(4);
          msg("進度還原完成");
        }
      } catch {
        alert("讀取失敗，原進度未變更。請選擇從本 App 匯出的進度 JSON 檔。");
      }
    };
  }
  function backup() {
    let a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify({
            hibi: 2,
            books: L.map((c, i) => (i < 3 ? "demo-" + (i + 1) : c.day)),
            state: S,
          }),
        ],
        { type: "application/json" },
      ),
    );
    a.download = "Hibi-progress.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  let speechToken = 0;
  function cancelVoice() {
    speechToken++;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
  function deviceVoice(t, onEnd) {
    cancelVoice();
    const id = speechToken,
      synth = window.speechSynthesis;
    const failed = () => {
      if (id !== speechToken) return;
      msg("未找到可用日語聲音，請檢查裝置的日語朗讀設定。");
      if (onEnd) stop();
    };
    if (!synth || !window.SpeechSynthesisUtterance) return failed();
    const voices = synth.getVoices().filter((v) => /^ja(-|$)/i.test(v.lang));
    const male = voices.find((v) =>
      /otoya|ichiro|keita|naoki|takumi|daichi/i.test(v.name),
    );
    const item = new SpeechSynthesisUtterance(t);
    item.lang = "ja-JP";
    item.rate = S.rate;
    if (male || voices.length) item.voice = male || voices[0];
    item.onend = () => {
      if (id === speechToken && onEnd) onEnd();
    };
    item.onerror = failed;
    synth.speak(item);
  }

  let snd = new Audio(),
    clip = new Audio(),
    playing = false,
    queue = [],
    cur = 0,
    mode = "",
    echo = false,
    loop = false,
    waiting = false,
    delay,
    continueAudio = false,
    seq = 0;
  const url = (t) => "data:audio/mpeg;base64," + sounds[t];
  function remember() {
    if (mode === "lesson" && queue[cur] && sounds[queue[cur][0]]) {
      P().pos = cur;
      P().time = snd.currentTime || 0;
      save();
    }
  }
  function pause() {
    playing = false;
    clearTimeout(delay);
    cancelVoice();
    snd.pause();
    remember();
    drawPlayer();
  }
  function stop() {
    continueAudio = false;
    pause();
    seq++;
    cancelVoice();
    clip.pause();
    queue = [];
    mode = "";
    cur = 0;
    waiting = false;
    loop = false;
    drawPlayer();
  }
  function voice(t) {
    if (playing) {
      pause();
      continueAudio = !!pop.open;
    }
    clip.pause();
    cancelVoice();
    if (!sounds[t]) return deviceVoice(t);
    clip.src = url(t);
    clip.playbackRate = S.rate;
    clip.play().catch(() => msg("播放失敗，請在瀏覽器開啟下載的檔案"));
  }
  function play(type, n = 0) {
    stop();
    let c = C();
    mode = type;
    queue =
      type === "lesson"
        ? c.lines.map((x, i) => [x[0], i])
        : type === "single"
          ? [[c.lines[n][0], n]]
          : type === "tips"
            ? c.phrases.map((x) => [x[0], -1])
            : type === "words"
              ? c.w.flatMap((w) => [
                  [w[0], -1],
                  [w[4].split("／")[0], -1],
                ])
              : type === "gram"
                ? c.g.map((g) => [g[3], -1])
                : c.w
                    .filter((w) => w[5].length)
                    .flatMap((w) =>
                      [w[0], ...w[5]]
                        .filter((t) => t && t !== "—")
                        .map((t) => [t, -1]),
                    );
    cur = type === "lesson" ? n : 0;
    start(type === "lesson" && cur === P().pos ? P().time : 0);
  }
  let skipped = false;
  function start(at = 0) {
    skipped = false;
    clearTimeout(delay);
    waiting = false;
    cancelVoice();
    clip.pause();
    let token = ++seq;
    const [t, n] = queue[cur];
    if (!sounds[t]) {
      snd.pause();
      playing = true;
      drawPlayer();
      deviceVoice(t, () => {
        if (token === seq && playing) snd.onended();
      });
      return;
    }
    snd.src = url(t);
    snd.playbackRate = S.rate;
    if (at > 0) snd.currentTime = at;
    playing = true;
    drawPlayer();
    snd.play().catch(() => {
      if (token === seq) {
        playing = false;
        drawPlayer();
        msg("請再按一次播放");
      }
    });
    if (mode === "lesson") {
      let el = $("line" + n);
      if (el && n) {
        let b = el.getBoundingClientRect();
        if (b.top < 76 || b.bottom > innerHeight - 180)
          el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
  }
  function resume() {
    if (!queue.length) return;
    cancelVoice();
    clip.pause();
    if (waiting) {
      if (cur + 1 < queue.length) cur++;
      start();
      return;
    }
    if (!sounds[queue[cur][0]] || snd.ended) return start();
    playing = true;
    drawPlayer();
    snd.play().catch(() => pause());
  }
  function step(d) {
    cur = Math.max(0, Math.min(cur + d, queue.length - 1));
    start();
  }
  function drawPlayer() {
    document
      .querySelectorAll(".current")
      .forEach((a) => a.classList.remove("current"));
    if (!queue.length) {
      player.innerHTML = "";
      return;
    }
    const [t, n] = queue[cur];
    if (n >= 0 && $("line" + n)) $("line" + n).classList.add("current");
    player.innerHTML =
      "<div class=row><div class=grow><small>" +
      (waiting ? "換你跟讀" : sounds[t] ? "日語男聲" : "裝置日語") +
      "　" +
      (n >= 0 ? "第 " + (n + 1) + " 句" : cur + 1 + " / " + queue.length) +
      "</small><b class=jp>" +
      t +
      "</b></div><div class=controls>" +
      ic("skip-back", "prev", "上一段") +
      ic(
        playing ? "pause" : "play",
        "pause",
        playing ? "暫停" : "繼續",
        "playing",
      ) +
      ic("skip-forward", "next", "下一段") +
      ic("repeat-1", "loop", "循環單句", loop ? "picked" : "") +
      '<button class="echo ' +
      (echo ? "picked" : "") +
      '" data-act=echo>跟讀</button><select id=rate aria-label="語速">' +
      [0.7, 0.85, 1, 1.2]
        .map(
          (n) =>
            '<option value="' +
            n +
            '" ' +
            (S.rate === n ? "selected" : "") +
            ">" +
            n +
            "×</option>",
        )
        .join("") +
      "</select></div>" +
      ic("x", "stop", "關閉播放", "close") +
      '</div><input id=seek type=range min=0 max=1000 aria-label="播放位置" value="' +
      ((snd.currentTime / snd.duration) * 1000 || 0) +
      '">';
    if (!sounds[t]) $("seek").hidden = true;
    $("rate").onchange = (e) => {
      S.rate = +e.target.value;
      snd.playbackRate = S.rate;
      save();
    };
    $("seek").oninput = (e) => {
      if (
        snd.duration &&
        (snd.duration * +$("seek").value) / 1000 > snd.currentTime + 0.2
      )
        skipped = true;
      if (snd.duration)
        snd.currentTime = (snd.duration * +e.target.value) / 1000;
    };
  }
  snd.ontimeupdate = () => {
    if ($("seek") && snd.duration)
      $("seek").value = (snd.currentTime / snd.duration) * 1000;
    if (playing && !waiting) remember();
  };
  snd.onended = () => {
    if (!queue.length) return;
    const n = queue[cur][1];
    if (n >= 0 && !skipped && (mode === "lesson" || mode === "single")) {
      const heard = (S.awards.heard[S.id] ||= []);
      if (!heard.includes(n)) heard.push(n);
      rewardLesson(S.id);
      progress();
    }
    if (loop) return start();
    if (cur + 1 < queue.length) {
      if (!echo) return step(1);
      waiting = true;
      drawPlayer();
      delay = setTimeout(
        () => step(1),
        sounds[queue[cur][0]]
          ? Math.min(7000, 350 + snd.duration * 1000)
          : 3000,
      );
      return;
    }
    let full = mode === "lesson";
    stop();
    if (full) {
      P().pos = 0;
      P().time = 0;
      save();
      progress();
      if (!S.awards.fin.includes(S.id)) msg("播放結束，已保存逐句聽力進度");
    }
  };
  window.addEventListener("pagehide", remember);
  function jtext(t,course=C()) {
    const used = [];
    for (let [i, w] of W.entries()) {
      for (let a of [w[0], ...w[5]]) {
        if (a !== "—" && t.includes(a)) used.push([a, i]);
      }
    }
    used.sort((a,b)=>b[0].length-a[0].length||Number(course.ids.includes(b[1]))-Number(course.ids.includes(a[1])));
    const dict=course.kanji,locKeys=dict?Object.keys(dict).sort((a,b)=>b.length-a.length):[];
    let j = 0,
      r = "";
    while (j < t.length) {
      let found = used.find(([s]) => t.startsWith(s, j)),
        key = found
          ? found[0]
          : readKeys.find((k) => t.startsWith(k, j)) || t[j];
      const longest=locKeys.find(k=>t.startsWith(k,j));
      if(longest&&longest.length>key.length){key=longest;found=null}
      let s=S.fur?furigana(key,dict,locKeys):key;
      r += found
        ? '<button class=term data-act="detail:' +
          found[1] +
          '">' +
          s +
          "</button>"
        : s;
      j += key.length;
    }
    return r;
  }
  const readKeys = Object.keys(readings).sort((a, b) => b.length - a.length);
  function furigana(s,dict,locKeys=[]) {
    let r = "";
    while (s) {
      let m=locKeys.find(k=>s.startsWith(k))||readKeys.find((k) => s.startsWith(k));
      if (m) {
        r += "<ruby>" + m + "<rt>" + (dict?.[m]||readings[m]) + "</rt></ruby>";
        s = s.slice(m.length);
      } else {
        r += s[0];
        s = s.slice(1);
      }
    }
    return r;
  }
  function line(pair, i, tip = false) {
    let c = C(),
      [s, z] = pair,
      who = c.roles || roles[c.theme];
    return (
      '<div class=line id="' +
      (tip ? "tip" : "line") +
      i +
      '" ' +
      (tip ? "" : 'data-act="mark:' + i + '"') +
      "><div class=role><b>" +
      num(i + 1) +
      "</b>" +
      (tip ? "口說" : who[i % who.length]) +
      "</div><div class=grow><div class=jp>" +
      jtext(s) +
      "</div>" +
      (S.zh ? "<p>" + z + "</p>" : "") +
      "</div>" +
      ic(
        "volume-2",
        tip ? "voice:" + s : "single:" + i,
        "朗讀第 " + (i + 1) + " 句",
        "soft",
      ) +
      "</div>"
    );
  }
  function topic(c) {
    return (
      "<span class=tag>" +
      I(["train-front", "utensils", "newspaper"][c.theme]) +
      topics[c.theme] +
      "</span>"
    );
  }
  function coachQuestions(c){
    const custom=c.roleplay||(!c.demo&&school[c.day]);
    if(custom)return custom;
    if(c.demo)return [
      ['先說明需求','今日はどのようなご用件ですか。','今天有什麼事嗎？','用課文中的開場句，說明情況。',...c.lines[0],'需要協助時先用「すみません」引起注意，再清楚說明目的。'],
      ['接續話題','もう少し詳しく教えていただけますか。','能否說得詳細一點？','用今天的重點句接話。',...c.phrases[1],'和初次見面的人對話，要注意です、ます的禮貌語。']
    ];
    const slots=c.roles.length===1?[0,1]:[1,3];
    return slots.map((i,j)=>{
      const text=c.roles.length===1;
      const [q,z]=text?['この話で、どんなことが分かりましたか。','從這則消息了解到什麼？']:c.lines[i];
      const [a,b]=text?c.phrases[j]:c.lines[i+1];
      return [(text?'聊新聞':'情境應答')+' · '+(j+1),q,z,'嘗試表達「'+b+'」',a,b,'留意本課句型 '+c.g[j][0]+' 的接續方式。'+c.g[j][1]]
    });
  }
  const school=JSON.parse($('scenarios').textContent);
  let practiceIndex=0, replyText='', drill=[], turn=0;
  function sourceFor(c){
    return c.demo?'示範練習':(c.note.match(/^【([^】]+)】/)||[])[1]||'原課'
  }
  function summaryFor(c){
    const n=c.note.replace(/^【[^】]+】/,'');
    return '<details class="miniNote"><summary>本課重點與用法</summary><p>'+n+'</p></details>'
  }
  function quickList(){
    const a=[],seen=new Set();
    function add(q,key){
      if(!q||seen.has(key)||S.drilled.includes(key))return;
      a.push({...q,keyId:key});seen.add(key)
    }
    for(const q of e8WrongReview()){add(q,q.keyId);if(a.length>=5)break;}
    const wrongs=[];
    S.less.forEach((p,i)=>{
      if(!p.last)return;
      const t=questions(i,p.last.seed,p.last.total);
      t.forEach((q,j)=>{
        if(q.opts[p.last.answers[j]]!==q.key)wrongs.push([p.last.when||0,q,i,j]);
      })
    });
    for(const [_,q,i,j] of wrongs.sort((a,b)=>b[0]-a[0])){
      if(a.length>=5)break;
      if(q.word!=null&&S.known.includes(q.word)&&S.review[q.word]?.due>Date.now())continue;
      add(q,q.word!=null?'word'+W[q.word][0]:'miss'+i+'-'+j+'-'+S.less[i].last.seed)
      if(a.length>=5)break;
    }
    for(const i of due().sort((a,b)=>S.review[a].level-S.review[b].level||S.review[a].due-S.review[b].due)){
      if(a.length>=5)break;
      const w=W[i];
      if(!seen.has('word'+w[0]))a.push({keyId:'due'+i,word:i,prompt:w[0],label:'到期單字',key:w[1]+' · '+w[3],hint:'先說讀音和意思，再讀一次例句。',ex:w[4].split('／')});
      seen.add('word'+w[0])
    }
    return a
  }
  function lessonLead(c){
    const qs=quickList(),r=coachQuestions(c);
    return '<section class="coach panel"><div class="coreTop"><div><span class="emblem">'+I('layers')+' 今日精練</span><small>'+sourceFor(c)+'　·　'+c.focus+'</small></div><button class="btn warm" data-act="warmup" '+(qs.length?'':'disabled')+'>'+I('rotate-ccw')+(qs.length?'課前複習 '+qs.length+' 項':'暫無待複習項目')+'</button></div>'+
      '<div class=keywords>'+c.ids.slice(0,5).map(i=>'<button lang=ja data-act="detail:'+i+'">'+W[i][0]+'</button>').join('')+
      '<button class=pattern data-act="mainGrammar">主文法　'+c.g[0][0]+'</button></div>'+
      '<div class=roleChoice><small>'+I('volume-2')+' 離線角色扮演 · 二選一</small>'+
      r.map((x,n)=>'<button data-act="scenario:'+n+'"><b>'+'AB'[n]+'</b><span>'+x[0]+'</span>'+I('chevron-right')+'</button>').join('')+'</div></section>'
  }
  function warmup(){
    drill=quickList();turn=0;
    if(!drill.length){render();return}
    stop();warmCard()
  }
  function warmCard(){
    const q=drill[turn];
    if(!q){
      render();show(title('課前複習完成')+'<p class=box>這次共練習 '+drill.length+' 項。待加強的內容會留到下次複習。</p>'+B('回到本課','close','check','full main mt'));return
    }
    show(title('課前複習　'+(turn+1)+' / '+drill.length)+bar(100*turn/drill.length)+'<p class="mt tag">'+q.label+'</p><h2 class="jp mt">'+q.prompt+'</h2>'+(q.audio?B('聽題目','voice:'+q.audio,'volume-2'):'')+'<p class="mut mt">試著先說出答案，再展開核對。</p><details class="history mt"><summary>看答案</summary><p class="mt jp">'+q.key+'</p><p>'+q.hint+'</p>'+example(...q.ex)+'<div class="flex mt">'+B('再練習','drillRate:0','rotate-ccw')+B('已掌握','drillRate:1','check','main')+'</div></details>')
  }
  function drillRate(y){
    const q=drill[turn];
    if(q.word!=null)schedule(q.word,!!y);
    else if(y&&!S.drilled.includes(q.keyId))S.drilled.push(q.keyId);
    turn++;save();warmCard();
  }
  function scenario(index){
    stop();practiceIndex=index;replyText='';
    const [scene,j,z]=coachQuestions(C())[index];
    show(title('情境 '+ 'AB'[index]+' · '+scene)+'<small>聽對方說，換你用日文回答</small><div class="box row"><div class="jp" lang=ja>'+furigana(j)+'</div>'+vol(j)+'</div><details class=history><summary>查看對方的中譯</summary><p>'+z+'</p></details><label class=actLabel for=reply>你的回答</label><textarea id=reply rows=3 maxlength=400 lang=ja placeholder="先開口回答，也可以在這裡輸入日文"></textarea><small>只在本機練習，不錄音、不上傳。可自行比對示範。</small><div class="flex mt">'+B('我已回答，開始核對','compare','check','main')+B('換一個情境','scenario:'+(1-index),'rotate-ccw')+'</div>')
  }
  function compare(){
    const i=practiceIndex, [scene,j,z,hint,a,b,n]=coachQuestions(C())[i];
    replyText=$('reply').value.trim();
    show(title('情境 '+ 'AB'[i]+' · '+scene)+'<div class="box jp">'+htmlSafe(j)+'</div>'+(replyText?'<p class="myanswer jp">'+htmlSafe(replyText)+'</p>':'<p class=mut>回想剛才的回答，看看有哪些不同的說法。</p>')+'<details open class="item history"><summary>① 提示</summary><p>'+htmlSafe(hint)+'</p></details><details class="item history"><summary>② 示範回答 · 可跟讀</summary>'+example(a,b)+'</details><details class="item history"><summary>③ 常見錯誤</summary><p>'+htmlSafe(n)+'</p></details><div class="flex mt">'+B('再試一次','scenario:'+i,'rotate-ccw')+B('練另一題','scenario:'+(1-i),'arrow-right','main')+'</div>')
  }
  function questions(i,seed,total=20){
    const head=legacyQuestions(i,seed);
    if(total===10)return head;
    const c=L[i],out=[...head];
    function shuffle(values){
      const a=values.slice();
      for(let j=a.length-1;j>0;j--){
        seed=(Math.imul(seed,22695477)+1)>>>0;
        const k=seed%(j+1);[a[j],a[k]]=[a[k],a[j]];
      }
      return a
    }
    const options=(k,items)=>shuffle([k,...shuffle([...new Set(items.filter(x=>x&&x!==k&&x!=='—'))]).slice(0,3)]);
    const unused=shuffle(c.ids.filter(i=>!head.some(q=>q.word===i)))[0];
    const w=W[unused ?? c.ids[0]];
    out.push({label:'漢字與讀音',prompt:'「'+w[0]+'」的讀音是？',key:w[1],opts:options(w[1],c.w.map(r=>r[1])),hint:w[0]+' · '+w[3],ex:w[4].split('／'),word:unused});
    const vs=shuffle(c.ids.filter(i=>W[i][5].length));
    let formsPool=shuffle(vs.flatMap(i=>W[i][5].slice(0,4).map((x,k)=>[i,k]))).filter(([id,k])=>!head.some(q=>q.prompt==='「'+W[id][0]+'」的'+forms[k]+'是？'));
    for(const [id,k] of formsPool.slice(0,3)){
      const v=W[id],key=v[5][k];
      out.push({label:'動詞變化',prompt:'「'+v[0]+'」的'+forms[k]+'是？',key,opts:options(key,v[5].slice(0,4)),hint:v[2]+'　'+v[0]+' → '+key,ex:v[4].split('／'),word:id})
    }
    const pool=shuffle(c.lines);
    for(let j=0;j<6;j++){
      const line=pool[j%pool.length],k=j%2===0?1:0;
      out.push({label:k?'情境翻譯 · 日譯中':'情境翻譯 · 中譯日',prompt:line[1-k],key:line[k],opts:options(line[k],pool.map(x=>x[k])),hint:'回到課文第 '+(c.lines.indexOf(line)+1)+' 句，對照語意，再跟讀一次。',ex:line})
    }
    return out
  }

  function lesson() {
    let c = C();
    return (
      "<div id=calendar></div>" +
      notice() +
      strip() +

      "<section class=hero><div class=art>" +
      art[c.theme] +
      "</div><div><small>" +
      topic(c) +
      "<span class=metaDate>" +
      label(c) +
      " · " +
      c.date.replaceAll(" ", "") +
      (c.demo ? "（示範日期）" : "") +
      "</span><span class=level>N4 → N3</span></small><h1 class=serif lang=ja>" +
      c.t +
      "</h1><p>" +
      c.z +
      "</p><div class=flex>" +
      B("播放全文", "play:lesson", "play", "main") +
      B(currentDaily(S.id) ? "繼續測驗" : "課後測驗", "quiz:" + S.id, "clipboard-check") +
      '</div></div></section>'+lessonLead(c)+(c.day==="2026-12-15"?originalNotes():"")+'<div class=grid><section class=panel id=contentPane></section><aside class=side><div class="panel pad" id=progress></div><section class="panel pad"><div class=row><h3>核心詞 <small>· 5 / ' +
      c.ids.length +
      '</small></h3><button class=link data-act="tab:1">查看全部 ' +
      I("chevron-right") +
      "</button></div>" +
      c.ids
        .slice(0, 5)
        .map((i) => row(i, true))
        .join("") +
      B("單字翻卡", "cards:course", "layers", "full mt") +
      "</section></aside></div>"
    );
  }
  function pct(i) {
    let p = S.less[i];
    return p.done
      ? 100
      : Math.min(
          99,
          Math.floor(
            ((p.read.length + (S.awards.heard[i]?.length || 0)) * 35) /
              L[i].lines.length,
          ) + Math.floor((30 * Math.min(80, S.awards.bestScore[i] || 0)) / 80),
        );
  }
  function progress() {
    if (!$("progress")) return;
    const w = weeks[C().chapter - 1];
    const status = w.no + "-" + S.id + "-" + weekStatus(w);
    if ($("calendar").dataset.status !== status) {
      $("calendar").innerHTML = calendar(w);
      $("calendar").dataset.status = status;
    }
    let p = P(),
      c = C();
    $("progress").innerHTML =
      "<div class=row><h3>本課進度 <small>" +
      estimate(c) +
      "</small></h3><b class=link>" +
      pct(S.id) +
      "%</b></div>" +
      bar(pct(S.id)) +
      checklist() +
      '<div class="row mut"><span>' +
      I("book-open") +
      " 已讀 " +
      p.read.length +
      " / " +
      c.lines.length +
      " 句</span><span>" +
      I("clipboard-check") +
      " " +
      (currentDaily(S.id) ? "測驗 " + currentDaily(S.id).answers.filter(x=>x!==null).length + " / 20" : p.quiz
        ? "測驗 " + p.quiz.answers.length + " / 20"
        : p.tries
          ? "上次 " + p.score + " 分"
          : "測驗未開始") +
      "</span></div>" +
      (p.pos || p.time
        ? '<button class="link mt" data-act=continue>續聽第 ' +
          (p.pos + 1) +
          " 句</button>"
        : "") +
      B(
        p.done ? "已完成 · 撤銷" : "標記為已完成",
        "done:" + S.id,
        "circle-check",
        "mt full " + (p.done ? "main" : ""),
      ) +
      '<div class="row mt"><small>' +
      I("circle-check") +
      ' 本機可離線使用</small><button class=link data-act="go:1">換一課 ›</button></div>';
  }
  function sw(k, t) {
    return (
      '<button class=switch data-act="switch:' +
      k +
      '" aria-pressed="' +
      S[k] +
      '"><i></i>' +
      t +
      "</button>"
    );
  }
  function gram(g) {
    return (
      "<div class=item><h2 class=jp>" +
      g[0] +
      "</h2><p class=link>" +
      g[1] +
      "</p><p>" +
      g[2] +
      "</p>" +
      example(g[3], g[4]) +
      "</div>"
    );
  }
  function verbs(w) {
    return (
      "<div class=two>" +
      w[5]
        .map((x, j) =>
          x === "—"
            ? ""
            : '<div class="form item row"><div><small>' +
              forms[j] +
              "</small><p class=jp>" +
              x +
              "</p></div>" +
              vol(x) +
              "</div>",
        )
        .join("") +
      "</div>" +
      (w[0] === "行く"
        ? "<div class=box>「行く」的て形是「行って」。行きません表示不去，行けません表示沒辦法去。</div>"
        : "")
    );
  }
  function pane() {
    let c = C(),
      h =
        "<div class=tabs>" +
        tabs
          .map(
            (s, i) =>
              '<button class="' +
              (i === tab ? "active" : "") +
              '" data-act="tab:' +
              i +
              '">' +
              s +
              (i === 1 || i === 2
                ? "<small>" + (i === 1 ? c.w.length : c.g.length) + "</small>"
                : "") +
              "</button>",
          )
          .join("") +
        '</div><div class="row tools">' +
        (tab === 0 || tab === 4
          ? "<div class=flex>" + sw("fur", "假名") + sw("zh", "中譯") + "</div>"
          : tab === 1
            ? '<button class=link data-act="cards:course">' +
              I("layers") +
              " 翻卡練習</button>"
            : "<small>例句與發音</small>") +
        '<button class=link data-act="play:' +
        ["lesson", "words", "gram", "verbs", "tips"][tab] +
        '">' +
        I("headphones") +
        " " +
        ["逐句播放", "單字與例句", "朗讀例句", "朗讀變化", "播放三句"][tab] +
        "</button></div>";
    if (tab === 0 || tab === 4)
      h +=
        (tab ? c.phrases : c.lines).map((p, i) => line(p, i, !!tab)).join("") +
        '<div class="pad flex">' +
        (tab ? "" : B("課文已讀完", "read", "check")) +
        B(currentDaily(S.id) ? "繼續測驗" : "開始測驗", "quiz:" + S.id, "clipboard-check", "main") +
        "</div>";
    else
      h +=
        "<div class=pad>" +
        (tab === 1
          ? c.ids.map((i,j)=>(j===0?'<span class=tag>核心詞 · 5</span>':j===5?'<div class="tag mt">延伸單字</div>':"")+row(i)).join("")
          : tab === 2
            ? c.g.map((g,j)=>(j===0?'<span class=tag>主文法</span>':'<span class="tag mt">延伸文法</span>')+gram(g)).join("")+summaryFor(c)
            : c.w
                .filter((w) => w[5].length)
                .map(
                  (w) =>
                    "<div class=item><div class=row><h2 class=jp>" +
                    w[0] +
                    " <small>" +
                    w[2] +
                    "</small></h2>" +
                    vol(w[0]) +
                    "</div>" +
                    verbs(w) +
                    "</div>",
                )
                .join("")) +
        "</div>";
    $("contentPane").innerHTML = h;
    drawPlayer();
  }
  function filters(names) {
    return (
      '<div class="flex mt">' +
      names
        .map(
          (n, i) =>
            '<button class="filter ' +
            (filter === i ? "selected" : "") +
            '" data-act="filter:' +
            i +
            '">' +
            n +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function find(ph) {
    return (
      '<div class="search row mt">' +
      I("search") +
      '<input type=search id=search placeholder="' +
      ph +
      '" aria-label="搜尋"></div>'
    );
  }
  function htmlSafe(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }
  function bare(t) {
    return t.replace(/[（(][ぁ-んァ-ヶー]+[）)]/g, "");
  }
  function ruby(t) {
    return htmlSafe(t).replace(
      /([一-龯々]+)[（(]([ぁ-んァ-ヶー]+)[）)]/g,
      "<ruby>$1<rt>$2</rt></ruby>",
    );
  }
  function speakOld(t) {
    return vol(htmlSafe(bare(t).replace(/^(駅員|旅行客)：/, "")));
  }
  function chapterName(w) {
    return w.start<"2026-11-02"?"10 月附錄":"第 "+w.no+" 章";
  }
  function matchesPast(i, q) {
    const c = book(i);
    return norm(
      [
        c.day,
        md(c.day),
        "第" + c.chapter + "章",
        "第" + c.number + "課",
        JSON.stringify(c),
        bare(JSON.stringify(c)),
      ].join(" "),
    ).includes(norm(q));
  }
  function historyRow(i) {
    const c = book(i);
    return (
      '<button class="histrow panel" data-act="choose:' +
      i +
      '"><small>' +
      md(c.day) +
      "　" +
      label(c) +
      "</small><span>" +
      htmlSafe(c.z) +
      "</span><small>" +
      (completed(i) ? "已複習 ✓" : c.kind) +
      "</small>" +
      I("chevron-right") +
      "</button>"
    );
  }
  function indexInfo(w) {
    return (
      '<section class="panel pad mt"><b>主題索引</b><p class="mut">' +
      w.data.note +
      "</p><p class=mt>" +
      w.data.parts[0][1].join("　／　") +
      "</p></section>"
    );
  }
  function demoList(a) {
    const ds = a.filter((i) => L[i].demo);
    return ds.length
      ? '<details class="panel pad mt history" ' +
          (query ? "open" : "") +
          "><summary>示範課 · " +
          ds.length +
          " 課</summary><p class=mut>保留舊版練習和進度，示範日期不列入日課。</p>" +
          ds
            .map(
              (i) =>
                "<p class=mt>" +
                B(
                  L[i].t + " · " + stat(S.less[i]),
                  "choose:" + i,
                  "book-open",
                ) +
                "</p>",
            )
            .join("") +
          "</details>"
      : "";
  }
  function archiveStats() {
    return (
      '<section class="panel pad mt"><div class=row><h3>歷史教材</h3>' +
      B("前往課程庫", "go:1", "library") +
      "</div><p>已複習 " +
      S.historyDays.filter(d=>d<"2026-11-02").length +
      " / " +
      past.filter(d=>d.day<"2026-11-02").length +
      " 篇　·　已掌握 " +
      S.archiveKnown.length +
      " 張歷史詞卡</p><small>複習紀錄與互動課的完課獎勵分開計算。</small></section>"
    );
  }
  function histCard(w, k) {
    const [word, kana, type, z, s, zh, group] = w.data.cards[k],
      key = w.start + "-" + k;
    return (
      '<details class="histcard"><summary lang=ja>' +
      htmlSafe(word) +
      "</summary><div class=row><div><b>" +
      htmlSafe(kana) +
      "</b>　" +
      htmlSafe(type) +
      "<p>" +
      htmlSafe(z) +
      "</p></div>" +
      speakOld(kana) +
      "</div>" +
      (s
        ? '<div class="row mt"><span lang=ja>' +
          ruby(s) +
          "</span>" +
          speakOld(s) +
          "</div><p class=mut>" +
          htmlSafe(zh) +
          "</p>"
        : "") +
      '<div class="row mt"><small>' +
      htmlSafe(group) +
      "</small>" +
      B(
        S.archiveKnown.includes(key) ? "已掌握 ✓" : "標記掌握",
        "memorized:" + key,
      ) +
      "</div></details>"
    );
  }
  function wordSet(w, expand = false) {
    if (!w.data.cards.length) return "";
    let last = "";
    return (
      '<details class="panel history pad mt" ' +
      (expand ? "open" : "") +
      "><summary>單字卡 · " +
      w.data.cards.length +
      " 張</summary><small>點單字看讀音和意思，標記已掌握的詞。</small>" +
      w.data.cards
        .map((card, i) => {
          const h =
            card[6] !== last
              ? "<h3 class=mt>" + htmlSafe(card[6]) + "</h3>"
              : "";
          last = card[6];
          return h + histCard(w, i);
        })
        .join("") +
      "</details>"
    );
  }
  function lookupArchive(q) {
    if (![0, 1, 5].includes(filter)) return "";
    let n = 0;
    const res = weeks
      .filter((w) => w.data)
      .map((w) => {
        let cards = filter
          ? []
          : w.data.cards.flatMap((c, i) =>
              !q || c.slice(0, 6).some((t) => norm(t).includes(q)) ? [i] : [],
            );
        const other = w.data.parts
          .filter(([h]) =>
            filter === 5
              ? h.includes("文法")
              : filter === 1
                ? h.includes("動詞")
                : q && /動詞|文法/.test(h),
          )
          .map(([h, items]) => [
            h,
            items.filter((s) => !q || norm(bare(s)).includes(q)),
          ])
          .filter((p) => p[1].length);
        const lex = filter
          ? []
          : w.hist.flatMap((i) =>
              book(i)
                .extra.filter(([h]) => h.includes("單字"))
                .flatMap((p) =>
                  p[1]
                    .filter((t) => !q || norm(t).includes(q))
                    .map((t) => [i, t]),
                ),
            );
        if (!(cards.length || other.length || lex.length)) return "";
        n +=
          cards.length +
          lex.length +
          other.reduce((s, p) => s + p[1].length, 0);
        return (
          "<details " +
          (q ? "open" : "") +
          "><summary>" +
          chapterName(w) +
          " · " +
          md(w.start) +
          "</summary>" +
          cards.map((k) => histCard(w, k)).join("") +
          lex
            .map(
              ([i, t]) =>
                '<div class="row item"><span>' +
                ruby(t) +
                "</span>" +
                B(md(book(i).day), "choose:" + i) +
                "</div>",
            )
            .join("") +
          other.map((p) => partView(p, !!q)).join("") +
          B("開啟本章", "summary:" + w.no, "book-open", "mt") +
          "</details>"
        );
      })
      .join("");
    return n
      ? '<details class="panel pad history histresults" ' +
          (q ? "open" : "") +
          "><summary>歷史教材 · " +
          n +
          " 筆</summary>" +
          res +
          "</details>"
      : "";
  }
  function partView([title, items], expand = false) {
    let out = "",
      grid = false;
    const verbs = title.includes("動詞");
    for (const s of items) {
      if (/^\|[ |:-]+\|$/.test(s)) continue;
      const row = s.startsWith("|")
        ? s
            .split("|")
            .slice(1, -1)
            .map((t) => t.trim())
        : verbs && /ます\S* .+ .+ .+/.test(s) && s.split(" ").length <= 8
          ? s.split(" ")
          : null;
      if (row) {
        if (!grid) {
          out += "<div class=histtable><table>";
          grid = true;
        }
        out +=
          "<tr>" +
          row.map((x) => "<td>" + ruby(x) + "</td>").join("") +
          "</tr>";
        continue;
      }
      if (grid) {
        out += "</table></div>";
        grid = false;
      }
      const say =
        /日文課文|課文節錄|日文情境|單字摘錄|原課文法/.test(title) &&
        !s.includes("｜") &&
        !s.includes("登場人物");
      out +=
        '<div class="histline' +
        (say ? " row" : "") +
        '"><span>' +
        ruby(s.replace(/^- /, "")) +
        "</span>" +
        (say ? speakOld(s) : "") +
        "</div>";
    }
    return (
      '<details class="panel pad mt history" ' +
      (expand ? "open" : "") +
      "><summary>" +
      htmlSafe(title) +
      "</summary>" +
      out +
      (grid ? "</table></div>" : "") +
      "</details>"
    );
  }
  function originalNotes() {
    return (
      '<details class="panel pad history histresults"><summary>12/15 原課講義與原版練習</summary>' +
      archive["2026-12-14"].original.map((p) => partView(p)).join("") +
      "</details>"
    );
  }
  function archiveWeek(w) {
    const d = w.data;
    const heading = w.all.length
      ? d.cards.length >= 60
        ? "週複習講義"
        : "本週教材"
      : "本週索引";
    return (
      calendar(w) +
      notice() +
      '<section class="panel pad histlead"><small>' +
      chapterName(w) +
      "　/　" +
      range(w) +
      "</small><h1>" +
      heading +
      "</h1><p>" +
      (d.note || "按原課日期整理。現存資料為摘錄，未取得完整課文。") +
      "</p><small>歷史時事保留當時的語言教材，新聞事實未重新核實。</small></section>" +
      w.hist.map(historyRow).join("") +
      w.ids
        .map(
          (i) =>
            '<p class="mt">' +
            B(
              md(L[i].day) + "　" + L[i].t,
              "choose:" + i,
              "book-open",
              "main",
            ) +
            "</p>",
        )
        .join("") +
      wordSet(w) +
      d.parts.map((p) => partView(p, !w.all.length)).join("") +
      (d.original ? originalNotes() : "") +
      (contentData.reports.some((r) => r.week === w.start)
        ? '<details class="panel history pad mt"><summary>舊版週報 · 含示範課</summary>' +
          weekReport(w) +
          "</details>"
        : "") +
      '<div class="flex mt">' +
      B("所有章節", "go:1", "library") +
      (weeks[w.no]
        ? B("下一章", "summary:" + (w.no + 1), "chevron-right", "main")
        : "") +
      "</div>"
    );
  }
  function archiveDay() {
    const d = book(pastId),
      w = weeks[d.chapter - 1],
      next = timeline[timeline.indexOf(pastId) + 1],
      first = d.day === "2026-10-05";
    return (
      calendar(w) +
      notice() +
      '<section class="panel pad histlead"><small>' +
      label(d) +
      "　/　" +
      d.day +
      "　·　" +
      d.kind +
      "</small><h1 class=serif>" +
      htmlSafe(d.z) +
      "</h1>" +
      (d.g ? "<p>" + htmlSafe(d.g) + "</p>" : "") +
      "<small>" +
      (first
        ? "依初版教材整理，原課未附測驗。"
        : d.kind === "週講義摘錄"
          ? "本日三句取自週講義。單字、動詞和測驗請開啟每週總結。"
          : "保留已核對的段落與句型，未取得完整日課。") +
      ([0, 3].includes(d.weekday) || d.day < "2026-10-08"
        ? " 歷史時事僅供語言練習，新聞未重新核實。"
        : "") +
      "</small></section>" +
      d.extra
        .map((p, n) => partView(p, n === 0 && p[0].includes("課文")))
        .join("") +
      (first ? wordSet(w) : "") +
      (d.jp.length
        ? '<section class="panel pad mt"><h2>' +
          (d.jp.length === 3 ? "必記三句" : "口說練習") +
          "</h2>" +
          d.jp
            .map((p, n) => {
              const [ja, zh] = Array.isArray(p) ? p : [p];
              return (
                '<div class="item row"><div><small>' +
                num(n + 1) +
                "</small><p class=jp lang=ja>" +
                ruby(ja) +
                "</p>" +
                (zh ? "<p class=mut>" + htmlSafe(zh) + "</p>" : "") +
                "</div>" +
                speakOld(ja) +
                "</div>"
              );
            })
            .join("") +
          "</section>"
        : "") +
      '<div class="flex mt">' +
      B(
        completed(pastId) ? "已複習 · 取消" : "標記已複習",
        "pastDone",
        "check",
        "main",
      ) +
      B("每週總結", "summary:" + w.no, "book-open") +
      (next != null
        ? B("下一課 " + md(book(next).day), "choose:" + next, "chevron-right")
        : "") +
      "</div>"
    );
  }

  function library() {
    return (
      intro(
        "課程庫",
        "2026/11/02 起每週一章。十月紀錄與示範課另列於下方，補寫課程均標明來源。",
      ) +
      find("輸入日期、主題或課文內容") +
      filters(["全部", "尚未開始", "學習中", "已完成"]) +
      '<div id=books class="mt"></div><div class="panel pad mt"><h3>補記以前學過的課程</h3><div class="flex mt">' +
      order
        .map(
          (i) =>
            '<label><input type=checkbox class=check value="' +
            i +
            '" ' +
            (S.less[i].done ? "checked disabled" : "") +
            "> " +
            stamp(L[i]) +
            "　" +
            L[i].z +
            "</label>",
        )
        .join("") +
      "</div>" +
      B("將勾選課程標記為已完成", "batch", "check", "mt") +
      "</div>"
    );
  }
  function listBooks() {
    let a = order.filter(
      (i) =>
        (!filter ||
          stat(S.less[i]) === ["", "尚未開始", "學習中", "已完成"][filter]) &&
        norm(
          [
            topics[L[i].theme],
            label(L[i]),
            "第" + L[i].number + "課",
            "第" + L[i].chapter + "章",
            L[i].demo ? "示範" : "",
            L[i].date.replaceAll(" ", ""),
            L[i].date.replaceAll(" / ", "-"),
            L[i].t,sourceFor(L[i]),
            L[i].z,
            ...L[i].lines.flat(),
          ].join(" "),
        ).includes(norm(query)),
    );
    $("books").innerHTML =
      weeks
        .map((w) => {
          const found = w.ids.filter((i) => a.includes(i));
          const older = w.hist.filter(
            (i) =>
              (!filter || filter === (completed(i) ? 3 : 1)) &&
              matchesPast(i, query),
          );
          const indexed =
            !w.all.length &&
            !filter &&
            norm(
              [w.start, chapterName(w), JSON.stringify(w.data)].join(" "),
            ).includes(norm(query));
          if (!found.length && !older.length && !indexed) return "";
          return (
            '<div class="row chapterHead"><h2>' +
            chapterName(w) +
            " <small>" +
            range(w) +
            "</small></h2>" +
            B("每週總結", "summary:" + w.no, "book-open") +
            "</div>" +
            (indexed ? indexInfo(w) : "") +
            older.map(historyRow).join("") +
            "<div class=three>" +
            found
              .map((i) => {
                let c = L[i],
                  p = S.less[i];
                return (
                  '<div class="card panel pad"><div class=row>' +
                  topic(c) +
                  "<small>" +
                  stamp(c) +
                  "</small></div><div class=grow><small>"+sourceFor(c)+"</small><h2 lang=ja class=serif>" +
                  c.t +
                  "</h2><p class=mut>" +
                  c.z +
                  "</p></div><div class=row><b class=link>" +
                  stat(p) +
                  "</b><small>" +
                  p.read.length +
                  " / " +
                  c.lines.length +
                  " 句 · " +
                  c.w.length +
                  " 個詞條</small></div>" +
                  bar(pct(i)) +
                  "<div class=flex>" +
                  B(
                    p.done
                      ? "重溫課程"
                      : stat(p) === "學習中"
                        ? "繼續學習"
                        : "開始學習",
                    "open:" + i,
                    "book-open",
                    "main grow",
                  ) +
                  B(
                    p.done ? "撤銷完成" : "標記完成",
                    "done:" + i,
                    "check",
                    "grow",
                  ) +
                  "</div></div>"
                );
              })
              .join("") +
            "</div>"
          );
        })
        .join("") + demoList(a) || "<p>沒有符合的課程。</p>";
  }
  function fav(i) {
    return ic(
      "bookmark",
      "fav:" + i,
      S.fav.includes(i) ? "取消收藏" : "收藏單字",
      "fav" + i + (S.fav.includes(i) ? " on" : ""),
    );
  }
  function row(i, short = false) {
    let w = W[i];
    return (
      '<div class="item row"><button class=grow data-act="detail:' +
      i +
      '"><div class="word jp">' +
      w[0] +
      " <small>" +
      w[1] +
      "</small></div><small>" +
      (short ? "" : w[2] + " · ") +
      w[3] +
      (S.known.includes(i) ? " ✓" : "") +
      "</small></button>" +
      vol(w[0]) +
      (short ? "" : fav(i)) +
      "</div>"
    );
  }
  function detail(i) {
    if (playing) {
      pause();
      continueAudio = true;
    }
    let w = W[i],
      p = S.less[w.c];
    if (!p.seen.includes(i)) {
      p.seen.push(i);
      save();
    }
    let contexts = [],
      f = w[5].findIndex((s) => norm(s) === norm(query));
    L.forEach((c, j) =>
      c.lines.forEach(([t, z], n) => {
        if ([w[0], ...w[5]].some((s) => s !== "—" && t.includes(s)))
          contexts.push(
            '<button class=link data-act="locate:' +
              j +
              ":" +
              n +
              '">' +
              c.z +
              " · 第 " +
              (n + 1) +
              " 句 ›</button>" +
              example(t, z),
          );
      }),
    );
    show(
      title("我的字典") +
        '<div class="row mt"><span class=tag>' +
        w[2] +
        "</span><div class=grow></div>" +
        vol(w[0]) +
        fav(i) +
        '</div><h2 class="big serif" lang=ja>' +
        w[0] +
        " <small>" +
        w[1] +
        "</small></h2><b>" +
        w[3] +
        "</b>" +
        (f >= 0
          ? "<div class=box>" +
            w[5][f] +
            " → " +
            w[0] +
            " · " +
            forms[f] +
            "</div>"
          : "") +
        example(...w[4].split("／")) +
        (w[5].length ? "<h3>動詞變化</h3>" + verbs(w) : "") +
        (contexts.length
          ? "<h3 class=mt>出現過的課文</h3>" + contexts.join("")
          : "") +
        B(
          S.known.includes(i) ? "已掌握 · 改為待複習" : "標記為已掌握",
          "known:" + i,
          "check",
          "full main mt",
        ),
    );
  }
  function dictionary() {
    return (
      intro(
        "我的字典",
        W.length +
          " 個詞條 · " +
          L.reduce((n, c) => n + c.g.length, 0) +
          " 組文法 · 支援漢字、假名、中譯和動詞變化",
      ) +
      find("例如「行けません」、「きっぷ」或「出差」") +
      filters(["全部", "動詞", "收藏", "待複習", "已掌握", "文法"]) +
      '<div class="panel pad mt" id=results></div>'
    );
  }
  function norm(s) {
    return s
      .trim()
      .normalize("NFKC")
      .replace(/[ァ-ヶ]/g, (a) => String.fromCharCode(a.charCodeAt(0) - 96));
  }
  function search() {
    let q = norm(query);
    results = W.map((_, i) => i).filter((i) => {
      let w = W[i];
      return (
        [
          true,
          w[5].length,
          S.fav.includes(i),
          !S.known.includes(i),
          S.known.includes(i),
          false,
        ][filter] &&
        [w[0], w[1], w[3], ...w[5]].some(
          (x) => x !== "—" && norm(x).includes(q),
        )
      );
    });
    let grammar =
      filter === 5 || (!filter && q)
        ? L.flatMap((c) => c.g).filter((g) =>
            g.slice(0, 5).some((s) => norm(s).includes(q)),
          )
        : [];
    const priorResults = lookupArchive(q);
    $("results").innerHTML =
      priorResults +
      "<div class=row><b>" +
      results.length +
      " 個單字" +
      (grammar.length ? " · " + grammar.length + " 組文法" : "") +
      "</b>" +
      (results.length ? B("翻卡練習", "cards:results", "layers") : "") +
      "</div><div class=two>" +
      results.map((i) => row(i)).join("") +
      "</div>" +
      grammar.map(gram).join("") +
      (priorResults || results.length + grammar.length
        ? ""
        : '<p class="mut mt">找不到相符的詞條，請試試其他關鍵字。</p>');
  }
  function schedule(i, yes) {
    if (S.known.includes(i) !== yes) switchId(S.known, i);
    let level = yes ? Math.min(((S.review[i] || {}).level || 0) + 1, 5) : 0;
    S.review[i] = {
      level,
      due: Date.now() + [0, 1, 3, 7, 14, 30][level] * 86400000,
    };
    save();
  }
  function cards(ids) {
    stop();
    flash = [...ids];
    fi = 0;
    reverse = false;
    card();
  }
  function card() {
    let w = W[flash[fi]];
    show(
      title("單字翻卡　" + (fi + 1) + " / " + flash.length) +
        bar((100 * (fi + 1)) / flash.length) +
        '<div class="flash center"><h2 class="big serif" lang=ja>' +
        w[0] +
        "</h2>" +
        vol(w[0]) +
        (reverse
          ? "<small>" +
            w[1] +
            " · " +
            w[2] +
            "</small><h3>" +
            w[3] +
            "</h3>" +
            example(...w[4].split("／"))
          : "<p class=mut>試著說出讀音與意思</p>") +
        B(reverse ? "看正面" : "翻面看答案", "flip", "rotate-ccw") +
        "</div><div class=row>" +
        ic("chevron-left", "shift:-1", "上一張") +
        B("待複習", "rate:0") +
        B("已掌握", "rate:1", "check", "main") +
        ic("chevron-right", "shift:1", "下一張") +
        "</div>",
    );
  }
  function shift(n) {
    cancelVoice();
    clip.pause();
    fi = (fi + n + flash.length) % flash.length;
    reverse = false;
    card();
  }
  function rate(yes) {
    schedule(flash[fi], yes);
    if (view === 2) search();
    if (view === 4||view===0) render();
    if (fi < flash.length - 1) return shift(1);
    flash = flash.filter((i) => !S.known.includes(i));
    show(
      title("這輪已結束") +
        "<p class=box>還有 " +
        flash.length +
        " 個待複習單字</p><div class=flex>" +
        (flash.length ? B("再練一次", "cards:retry", "repeat-1", "main") : "") +
        B("完成", "close", "check") +
        "</div>",
    );
  }
  function legacyQuestions(i, seed) {
    const c = L[i],
      ids = c.ids,
      a = [],
      V = ids.filter((n) => W[n][5].length);
    function rand() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    function shuffle(xs) {
      xs = [...xs];
      for (let j = xs.length - 1; j > 0; j--) {
        const k = Math.floor(rand() * (j + 1));
        [xs[k], xs[j]] = [xs[j], xs[k]];
      }
      return xs;
    }
    let mix = shuffle(ids);
    for (let j = 0; j < 7; j++) {
      let id = mix[j],
        w = W[id],
        k = j < 3 ? 3 : 0,
        listen = j >= 5 && !!sounds[w[0]];
      a.push({
        label: listen ? "聽力辨識" : k ? "日文選中文" : "中文選日文",
        prompt: listen ? "聽音檔，選出正確的日文" : w[k ? 0 : 3],
        audio: listen ? w[0] : "",
        key: w[k],
        opts: shuffle([
          w[k],
          ...shuffle(ids.filter((x) => x !== id))
            .slice(0, 3)
            .map((x) => W[x][k]),
        ]),
        hint: w[0] + "（" + w[1] + "） · " + w[3],
        ex: w[4].split("／"),
        word: id,
      });
    }
    for (let g of c.g.length > 2 ? shuffle(c.g).slice(0, 2) : c.g) {
      let opts = g[6].split("／");
      a.push({
        label: "文法填空",
        prompt: g[5],
        key: opts[0],
        opts: shuffle(opts),
        hint: g[1] + "。" + g[2],
        ex: [g[3], g[4]],
      });
    }
    let id = shuffle(V)[0],
      w = W[id],
      k = Math.floor(rand() * 4);
    a.push({
      label: "動詞變化",
      prompt: "「" + w[0] + "」的" + forms[k] + "是？",
      key: w[5][k],
      opts: shuffle(w[5].slice(0, 4)),
      hint: w[0] + " 是" + w[2] + "。" + forms[k] + "為「" + w[5][k] + "」。",
      ex: [w[5][k], w[3]],
      word: id,
    });
    return [...a.slice(0, 5), ...a.slice(7), ...a.slice(5, 7)];
  }
  function currentDaily(i) {
    const current=S.examV8.active;
    return current?.type==='daily' && !L[i].demo && current.day===L[i].day && examPack('daily',current.day) ? current : null;
  }
  function quizHub() {
    return (
      intro("測驗中心", "每課 20 題。新版強化題包含新情境、文法應用與相近選項；尚未有強化試卷的舊課保留原測驗。") + examPanel() +
      '<div class="three mt">' +
      [S.id,...order.filter(i=>i!==S.id).sort((a,b)=>Number(!!L[a].demo)-Number(!!L[b].demo))]
        .map((i) => {
          let c = L[i],
            p = S.less[i];
          return (
            '<div class="card panel pad"><div class=row>' +
            topic(c) +
            "<small>" +
            stamp(c) +
            "</small></div><h2 class=grow>" +
            c.z +
            "</h2><small>"+(examPack("daily",c.day)?"強化試卷 · ":"既有題庫 · ") +
            (currentDaily(i) ? "答題進度 " + currentDaily(i).answers.filter(x=>x!==null).length + " / 20" : p.quiz
              ? "答題進度 " + p.quiz.answers.length + " / 20"
              : p.tries
                ? "上次 " + p.score + " 分 · 已交卷 " + p.tries + " 次"
                : "尚未測驗") +
            "</small>" +
            B(
              p.quiz || currentDaily(i) ? "繼續測驗" : p.tries ? "再考一次" : "開始測驗",
              "quiz:" + i,
              "clipboard-check",
              "main",
            ) +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      errors()
    );
  }
  function quiz(i) {
    e8Leave();
    if(!S.less[i].quiz&&!L[i].demo&&examPack("daily",L[i].day))return e8Intro(0,"daily:"+L[i].day);
    stop();
    view = 3;
    head();
    qId = i;
    let p = S.less[i];
    if (!p.quiz) p.quiz = { total:20, seed: Date.now() >>> 0, answers: [], at: 0 };
    save();
    question();
  }
  function question() {
    cancelVoice();
    clip.pause();
    const q = S.less[qId].quiz,
      t = questions(qId, q.seed)[q.at],
      chosen = q.answers[q.at],
      answered = chosen !== undefined;
    app.innerHTML =
      '<section class="narrow classicExam"><button class=link data-act="go:3">‹ 返回測驗中心</button><div class="panel pad mt"><div class=row><b>' +
      L[qId].z +
      "</b><small>第 " +
      (q.at + 1) +
      " / 20 題</small></div>" +
      bar(q.answers.length * 5) +
      "<span class=tag>" +
      t.label +
      '</span><h2 class="mt jp">' +
      t.prompt +
      "</h2>" +
      (t.audio ? B("聽題目", "voice:" + t.audio, "volume-2", "main mt") : "") +
      "<div class=mt>" +
      t.opts
        .map(
          (o, j) =>
            '<button class="opt jp ' +
            (answered ? (o === t.key ? "ok" : j === chosen ? "bad" : "") : "") +
            '" ' +
            (answered ? "disabled" : "") +
            ' data-act="answer:' +
            j +
            '"><b>' +
            "ABCD"[j] +
            "</b><span class=choiceText>" +
            htmlSafe(o) + "</span>" +
            (answered && o === t.key ? I("check") : "") +
            "</button>",
        )
        .join("") +
      "</div>" +
      (answered
        ? "<div id=feedback class=mt><b>" +
          (t.opts[chosen] === t.key ? "答對了" : "正確答案是 " + t.key) +
          "</b><p>" +
          t.hint +
          "</p>" +
          example(...t.ex) +
          B(
            q.at === 19 ? "交卷看成績" : "下一題",
            "nextQ",
            "arrow-right",
            "full main",
          ) +
          "</div>"
        : "") +
      "</div></section>";
    if (!answered) showExamTop();
  }
  function answer(n) {
    let q = S.less[qId].quiz;
    if (q.at !== q.answers.length) return;
    q.answers.push(n);
    save();
    question();
    $("feedback").scrollIntoView({ block: "nearest" });
  }
  function nextQ() {
    cancelVoice();
    clip.pause();
    let p = S.less[qId],
      q = p.quiz;
    if (q.at < 19) {
      q.at++;
      save();
      return question();
    }
    let wrong = questions(qId, q.seed).filter(
      (t, j) => t.opts[q.answers[j]] !== t.key,
    );
    for (let t of wrong) if (t.word !== undefined) schedule(t.word, false);
    q.when=Date.now();p.last = q;
    p.quiz = null;
    p.tries++;
    p.score = 100 - wrong.length * 5;
    const earned = rewardLesson(qId, true);

    save();
    app.innerHTML =
      '<div class=narrow><div class="panel pad center"><small>' +
      L[qId].z +
      " · 本次成績</small><h1 class=big>" +
      p.score +
      " 分</h1><p>答對 " +
      (20 - wrong.length) +
      " / 20 題</p><div class=box>" +
      (earned || "已保留成績") +
      "<p>本課累計 " +
      clock(S.awards.times[qId] || 0) +
      '</p></div><div class="flex mt" style="justify-content:center">' +
      B("回到課文", "open:" + qId, "book-open") +
      B("再考一次", "quiz:" + qId, "rotate-ccw", "main") +
      (p.done ? "" : B("標記為已完成", "done:" + qId, "check")) +
      "</div></div>" +
      errors(qId) +
      "</div>";
    window.scrollTo(0, 0);
  }
  function errors(id = -1) {
    let rows = [];
    S.less.forEach((p, i) => {
      if (!p.last || (id !== -1 && id !== i)) return;
      questions(i, p.last.seed,p.last.total).forEach((t, j) => {
        let ans = t.opts[p.last.answers[j]];
        if (ans !== t.key)
          rows.push(
            "<div class=item><small>" +
              L[i].z +
              " · " +
              t.label +
              "</small><h3>" +
              t.prompt +
              "</h3><p>你的答案　" +
              ans +
              "</p><b>正解　" +
              t.key +
              "</b><p>" +
              t.hint +
              "</p>" +
              example(...t.ex) +
              "</div>",
          );
      });
    });
    return (
      '<section class="panel pad mt"><h2>上次錯題 · ' +
      rows.length +
      "</h2>" +
      (rows.join("") ||
        "<p class=mut>目前沒有錯題。交卷後可查看最近一次的錯題解析。</p>") +
      "</section>"
    );
  }
  function due() {
    return Object.keys(S.review)
      .filter((i) => S.review[i].due <= Date.now())
      .map(Number);
  }
  function records() {
    return (
      intro(
        "學習紀錄",
        persist ? "儲存在這台裝置的瀏覽器中。" : "暫存模式，關閉前請匯出進度。",
      ) +
      archiveStats() +
      hall() + examBadges() + examHistory() +
      '<div class="row panel pad mt"><div><h3>到期複習 · ' +
      due().length +
      " 個單字</h3><small>答錯的單字優先複習，翻卡後依熟悉度調整間隔。</small></div>" +
      B(
        due().length ? "開始複習" : "翻卡練習",
        due().length ? "cards:due" : "cards:course",
        "layers",
        "main",
      ) +
      '</div><div class="three statsRow mt">' +
      [
        [
          S.less.filter((x) => x.done).length + " / " + L.length,
          "互動課已完成",
        ],
        [S.known.length + " / " + W.length, "單字已掌握"],
        [S.less.reduce((n, p) => n + p.tries, 0), "已交卷次數"],
      ]
        .map(
          ([n, z]) =>
            '<div class="stats center panel"><b>' +
            n +
            "</b><small>" +
            z +
            "</small></div>",
        )
        .join("") +
      '</div><div class="panel pad mt"><div class=row><h2>我的課程</h2><button class=link data-act=settings>管理進度 ›</button></div>' +
      [S.id,...order.filter(i=>i!==S.id).sort((a,b)=>Number(!!L[a].demo)-Number(!!L[b].demo))]
        .map((i) => {
          let c = L[i],
            p = S.less[i];
          return (
            '<div class="row item"><button class=grow data-act="open:' +
            i +
            '">' +
            stamp(c) +
            "　" +
            c.z +
            "<div class=mut>" +
            stat(p) +
            " " +
            p.date +
            (S.awards.first[i] != null
              ? " · 首次完課 " + clock(S.awards.first[i])
              : "") +
            " · 已讀 " +
            p.read.length +
            " 句 · " +
            (p.tries ? p.score + " 分" : "尚未交卷") +
            "</div></button>" +
            B(p.done ? "撤銷完成" : "標記完成", "done:" + i, "check") +
            "</div>"
          );
        })
        .join("") +
      '</div><div class="panel pad mt"><h2>收藏 · ' +
      S.fav.length +
      "</h2>" +
      (S.fav.length
        ? S.fav.map((i) => row(i)).join("")
        : "<small>用字典的書籤收集單字。</small>") +
      "</div>" +
      errors()
    );
  }
  function head() {
    $("nav").innerHTML = labels
      .map(
        (s, i) =>
          '<button class="' +
          (i === (view >= 5 ? 0 : view) ? "active" : "") +
          '" data-act="go:' +
          i +
          '">' +
          I(navicons[i]) +
          s +
          "</button>",
      )
      .join("");
    updateLabel();
  }
  function render() {
    head();
    app.innerHTML = [
      lesson,
      library,
      dictionary,
      quizHub,
      records,
      weekly,
      archiveDay,
    ][view]();
    if (view === 0) {
      pane();
      progress();
      refreshTime();
    }
    if (view === 1 || view === 2) {
      let run = view === 1 ? listBooks : search;
      $("search").value = query;
      $("search").oninput = (e) => {
        query = e.target.value;
        run();
      };
      run();
    }
  }
  function go(i) {
    e8Leave();
    stop();
    close();
    view = i;
    tab = filter = 0;
    query = "";
    render();
    window.scrollTo(0, 0);
  }
  function openLesson(i, n) {
    stop();
    S.id = i;
    save();
    go(0);
    let target = n === undefined ? (P().done ? 0 : P().lastRead) : n;
    if (target || n === 0) {
      $("line" + target).scrollIntoView({ block: "center" });
      $("line" + target).classList.add("current");
    }
  }
  // V0.8 - curated exams, independent of old seeded quiz indices.
  function examCategories(type){return type==='daily'?['文字・語彙','文法','情境應用']:['文字・語彙','文法','読解','聴解'];}
  function examQuestion(q,type,plain) {
    if(!q||!examCategories(type).includes(q.cat)||!['N4','N3'].includes(q.level)||
       ![q.kind,q.prompt,q.explain,q.topic].every(plain)||!Array.isArray(q.choices)||q.choices.length!==4||
       !q.choices.every(plain)||new Set(q.choices).size!==4||!Number.isInteger(q.key)||q.key<0||q.key>3) return false;
    if(q.passage!==undefined&&!plain(q.passage))return false;
    if(q.cat==='聴解')return Array.isArray(q.audio)&&q.audio.length>=1&&q.audio.length<=6&&q.audio.every(plain);
    return q.audio===undefined;
  }
  function validateExamFeed(f,dates,validDay,plain,ok){
    if(f.dailyExams!==undefined){
      ok(Array.isArray(f.dailyExams));let seen=new Set();
      for(const e of f.dailyExams){
        ok(e&&validDay(e.day)&&dates.has(e.day)&&!seen.has(e.day)&&Array.isArray(e.questions)&&e.questions.length===20&&e.questions.every(q=>examQuestion(q,'daily',plain)));
        seen.add(e.day);
        ok(examCategories('daily').every((cat,i)=>e.questions.filter(q=>q.cat===cat).length===[8,6,6][i]));
        ok(new Set(e.questions.map(q=>q.prompt)).size===20);
      }
    }
    if(f.weeklyExams!==undefined){
      ok(Array.isArray(f.weeklyExams));let seen=new Set();
      for(const e of f.weeklyExams){
        ok(e&&validDay(e.week)&&dateFor(e.week).getUTCDay()===1&&!seen.has(e.week)&&Array.isArray(e.sourceDays)&&e.sourceDays.length>=1&&e.sourceDays.length<=6&&new Set(e.sourceDays).size===e.sourceDays.length);
        seen.add(e.week);
        ok(e.sourceDays.every(d=>validDay(d)&&dates.has(d)&&d>=e.week&&d<=shifted(e.week,5)));
        ok(JSON.stringify(e.sourceDays)===JSON.stringify(e.sourceDays.slice().sort()));
        ok(Array.isArray(e.questions)&&e.questions.length===34&&e.questions.every(q=>examQuestion(q,'weekly',plain)));
        ok(new Set(e.questions.map(q=>q.prompt+'|'+(q.audio||[]).join('｜'))).size===34);
        ok(examCategories('weekly').every((cat,i)=>e.questions.filter(q=>q.cat===cat&&q.level==='N4').length===[4,4,3,3][i]&&e.questions.filter(q=>q.cat===cat&&q.level==='N3').length===[6,6,4,4][i]));
      }
    }
  }
  function availableWeek(e,now=Date.now()){return now>=Date.parse(e.week+'T10:00:00+08:00')+7*864e5;}
  function examPack(type,day,tier=0){
    if(type==='demo'&&day==='2026-12-21')return {type,day:'2026-12-21',tier:0,questions:EX8DEMO.questions,sourceDays:['2026-12-21','2026-12-22','2026-12-23'],title:'本週週考體驗・非正式紀錄'};
    if(type==='daily'){
      const e=(contentData.dailyExams||[]).find(x=>x.day===day);
      if(!e)return null;
      return {type,day,tier:0,questions:e.questions,title:L.find(c=>c.day===day&&!c.demo)?.z||day};
    }
    if(type!=='weekly'||!Number.isInteger(tier)||tier<0||tier>3)return null;
    const e=(contentData.weeklyExams||[]).find(x=>x.week===day);
    if(!e||!availableWeek(e))return null;
    const n4=[[4,4,3,3],[3,3,2,2],[2,2,1,1],[0,0,0,0]][tier],counts=[6,6,4,4];
    const questions=examCategories('weekly').flatMap((cat,i)=>[
      ...e.questions.filter(q=>q.cat===cat&&q.level==='N4').slice(0,n4[i]),
      ...e.questions.filter(q=>q.cat===cat&&q.level==='N3').slice(0,counts[i]-n4[i])]);
    return {type,day,tier,questions,sourceDays:e.sourceDays,title:day+' 週考',completeWeek:e.sourceDays.length===6};
  }
  function emptyExamState(){return {attempts:[],active:null,voice:''};}
  function validExamState(raw){
    let s=emptyExamState();if(!raw||typeof raw!=='object')return s;
    s.voice=typeof raw.voice==='string'?raw.voice.slice(0,300):'';
    const valid=(v,active=false)=>{
      if(!v||!['daily','weekly','demo'].includes(v.type)||!['audio','text','daily'].includes(v.mode)||
        (v.type==='daily')!==(v.mode==='daily')||!['daily','demo'].includes(v.type)&&!['audio','text'].includes(v.mode)||
        typeof v.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v.day)||!Number.isInteger(v.tier)||v.tier<0||v.tier>3||
        !Number.isSafeInteger(v.started)||v.started<0||!Array.isArray(v.answers)||v.answers.length!==20||
        !v.answers.every(a=>a===null||Number.isInteger(a)&&a>=0&&a<4))return null;
      const pack=examPack(v.type,v.day,v.tier);if(pack&&pack.questions.length!==20)return null;
      let r={type:v.type,day:v.day,tier:pack?.tier??v.tier,mode:v.mode,started:v.started,answers:v.answers.slice()};
      if(active){
        if(!Number.isInteger(v.index)||v.index<0||v.index>19)return null;
        const deadline=v.type==='daily'?null:v.started+900000;
        return {...r,index:v.index,deadline,played:Array.isArray(v.played)?[...new Set(v.played.filter(i=>Number.isInteger(i)&&i>=16&&i<20))]:[],locked:v.type!=='daily'&&v.index>=16};
      }
      if(!Number.isSafeInteger(v.finished)||v.finished<v.started)return null;
      return {...r,finished:v.finished,timedOut:v.timedOut===true};
    };
    if(Array.isArray(raw.attempts))s.attempts=raw.attempts.map(v=>valid(v)).filter(Boolean);
    s.active=valid(raw.active,true);
    return s;
  }
  function examResult(r){
    const pack=examPack(r.type,r.day,r.tier);if(!pack)return null;
    const sections={};pack.questions.forEach((q,i)=>{const s=sections[q.cat]??={correct:0,total:0};s.total++;if(q.key===r.answers[i])s.correct++;});
    const score=Object.values(sections).reduce((n,s)=>n+s.correct,0)*5;
    const passed=score>=80&&(r.type==='daily'||Object.values(sections).every(s=>s.correct>=Math.ceil(s.total/2)));
    return {pack,sections,score,passed,weak:[...new Set(pack.questions.filter((q,i)=>q.key!==r.answers[i]).map(q=>q.topic))].slice(0,5)};
  }
  function examTier(attempts=S.examV8.attempts){
    let first=new Map();
    for(const r of attempts.slice().sort((a,b)=>a.finished-b.finished)){
      if(r.type!=='weekly'||r.mode!=='audio'||first.has(r.day))continue;
      const x=examResult(r);if(x?.pack.completeWeek)first.set(r.day,x);
    }
    let tier=0,streak=0,prior='';
    for(const [day,r] of [...first].sort((a,b)=>a[0].localeCompare(b[0]))){
      if(prior&&shifted(prior,7)!==day)streak=0;
      if(r.score>=90&&Object.values(r.sections).every(s=>s.correct/s.total>=.75))streak++;else streak=0;
      if(streak===3){tier=Math.min(3,tier+1);streak=0;}prior=day;
    }
    return {tier,streak};
  }
  function examBadgeKeys(){
    const a=new Set();
    for(const r of S.examV8.attempts){
      const x=examResult(r);if(!x||r.type==='demo'||r.mode==='text')continue;
      if(r.type==='daily'){
        if(x.score>=80)a.add('daily');if(x.score===100)a.add('dailyPerfect');continue;
      }
      if(x.passed)a.add('pass');if(x.score>=90&&x.passed)a.add('high');if(x.score===100)a.add('perfect');
      Object.entries({'文字・語彙':'vocab','文法':'grammar','読解':'reading','聴解':'listening'}).forEach(([k,z])=>{if(x.sections[k].correct===x.sections[k].total)a.add(z)});
    }
    if(S.less.some(p=>p.score>=80)||S.awards.bestScore.some(s=>s>=80))a.add('daily');
    if(S.awards.hundred.length)a.add('dailyPerfect');
    if(examTier().tier)a.add('streak');
    return a;
  }
  function examBadges(){
    const badges=[['pass','合','週考初合格','80 分，每科至少一半'],['high','優','高分達人','90 分，每科至少一半'],['perfect','満','完全制覇','週考 100 分'],['vocab','語','語彙達人','語彙全對'],['grammar','文','文法達人','文法全對'],['reading','読','読解達人','読解全對'],['listening','聴','聴解達人','聽解全對'],['streak','続','三週連勝','三個完整週首次週考高分'],['daily','学','每日精進','日測達 80 分'],['dailyPerfect','百','每日滿分','日測 100 分']];
    const keys=examBadgeKeys(),t=examTier();
    return '<section class="panel pad mt"><div class=row><h2>測驗徽章</h2><small>'+keys.size+' / 10</small></div><div class="e8medals mt">'+badges.map(b=>'<div class="e8medal '+(keys.has(b[0])?'earned':'')+'"><span lang=ja>'+b[1]+'</span><b>'+b[2]+'</b><small>'+b[3]+'</small></div>').join('')+'</div><p class=mut>目前難度 N4 '+[70,50,30,0][t.tier]+'% ／ N3 銜接 '+[30,50,70,100][t.tier]+'%。連續 '+t.streak+' / 3 週。三個連續完整週首次正式週考 ≥90、各科 ≥75% 才提升；重考與文字體驗不列入。</p></section>';
  }
  function examHistory(){
    const rs=S.examV8.attempts;
    return '<section class="panel pad mt"><h2>週考與強化測驗紀錄</h2>'+(!rs.length?'<p class=mut>尚無新版測驗紀錄。</p>':rs.slice().reverse().map((r,j)=>{let x=examResult(r);if(!x)return '';return '<div class="row item"><div><b>'+htmlSafe(x.pack.title)+'</b><p class=mut>'+new Date(r.finished).toLocaleString('zh-TW',{timeZone:'Asia/Taipei'})+' · '+(r.mode==='text'?'文字體驗':r.type==='demo'?'試作體驗':r.type==='daily'?'日課':'正式週考')+'</p></div>'+B(x.score+' 分 · 解析','e8result:'+(rs.length-1-j),'chevron-right')+'</div>'}).join(''))+'</section>';
  }
  function examPanel(w=null){
    const t=examTier(),es=(contentData.weeklyExams||[]).filter(e=>availableWeek(e)).slice().sort((a,b)=>b.week.localeCompare(a.week));
    let list=w?es.filter(e=>e.week===w.start):es;
    const active=S.examV8.active;
    let cur=active?examPack(active.type,active.day,active.tier):null;
    const base='<section class="panel pad mt e8panel"><div class=row><div><span class=tag>JLPT N4・N3</span><h2 class=mt>週間実力テスト · 每週模擬考</h2></div><b class=e8time>15:00</b></div><p class=mut>週一 10:00 發布上一週完整教材試卷 · 20 題 · 100 分</p><div class="e8dist mt"><i style="width:'+([70,50,30,0][t.tier])+'%"></i></div><div class=row><small>N4 '+[70,50,30,0][t.tier]+'%</small><small>N3 銜接 '+[30,50,70,100][t.tier]+'%</small></div><div class="two mt"><small>語彙 6 題 · 文法 6 題</small><small>讀解 4 題 · 聽解 4 題</small></div>';
    return base+(cur?'<div class="box row"><div><b>尚有未交卷測驗</b><p class=mut>'+htmlSafe(cur.title)+'</p></div>'+B('繼續作答','e8resume','arrow-right','main')+'</div>':active?'<p class=mut>已保留未交卷紀錄，請先連線更新對應試卷。</p>':'')+
      (list.length?list.map(e=>'<div class="row item"><div><b>'+htmlSafe(e.week)+' ～ '+shifted(e.week,6)+'</b><p class=mut>'+e.sourceDays.length+' 課教材 · '+(e.sourceDays.length===6?'完整週':'部分週・缺課不計進階')+'</p></div>'+B('開始週考','e8intro:weekly:'+e.week,'clipboard-check','main')+'</div>').join(''):'<p class="box">'+(w?'本章正式週考尚未發布。':'首份正式週考預定於 12/28（一）10:00 隨週報更新。未發布的題目不會冒充正式週考。')+'</p>')+
      (!w||w.start==='2026-12-21'?'<div class="row item"><div><b>功能體驗卷</b><p class=mut>12/21–12/23 三課；不計正式成績或徽章。</p></div>'+B('試作週考','e8intro:demo:2026-12-21','clipboard-check')+'</div>':'')+'</section>';
  }
  let e8TimerId=null,e8Speaking=false,e8Token=0,e8Error='',e8ResultIndex=-1,e8Viewing=false;
  function e8StopAudio(){e8Token++;e8Speaking=false;e8Error='';cancelVoice();}
  function e8Leave(){if(e8TimerId){clearInterval(e8TimerId);e8TimerId=null;}if(e8Viewing)e8StopAudio();e8Viewing=false;}
  function e8VoiceList(){return (window.speechSynthesis?.getVoices()||[]).filter(v=>/^ja(-|$)/i.test(v.lang)&&v.localService===true);}
  function e8Voice(){let list=e8VoiceList();return list.find(v=>v.voiceURI===S.examV8.voice)||list.find(v=>/otoya|ichiro|keita|naoki|takumi|daichi/i.test(v.name))||list[0];}
  // An SPA keeps the previous document offset, even when its content is replaced.
  // Recheck once after layout to handle iOS scroll anchoring and momentum.
  function showExamTop() {
    const screen = app.firstElementChild;
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => {
      if (screen === app.firstElementChild && window.scrollY !== 0) window.scrollTo(0, 0);
    });
  }
  function e8Intro(_,arg){
    let [type,day]=arg.split(':');const tier=type==='weekly'?examTier().tier:0,pack=examPack(type,day,tier);if(!pack)return msg('尚無此試卷');
    if(S.examV8.active){if(S.examV8.active.type===type&&S.examV8.active.day===day)return e8Resume();if(!confirm('尚有未交卷測驗。要放棄該份測驗嗎？'))return;S.examV8.active=null;save();}
    stop();e8Leave();view=3;head();
    if(type==='daily')return e8Start(0,arg+':daily');
    const voices=e8VoiceList(),v=e8Voice();
    app.innerHTML='<section class="narrow panel pad e8panel"><button class=link data-act="go:3">‹ 測驗中心</button><h1 class=lead>'+htmlSafe(pack.title)+'</h1><p class=mut>20 題 · 15 分鐘 · 100 分｜交卷後顯示答案</p><div class=box>語彙、文法、讀解、聽解；開始聽力後不可回頭。'+(type==='demo'?'功能體驗不計正式週考及徽章。':'')+'</div><h3>試聽日文聲音</h3><p class=mut>只使用裝置已下載的日文語音；選擇你確認自然的男聲。無語音可改做文字體驗（不列入正式成績）。</p><select id=e8voice class="e8voice mt">'+(voices.length?voices.map(x=>'<option value="'+htmlSafe(x.voiceURI)+'" '+(x.voiceURI===v?.voiceURI?'selected':'')+'>'+htmlSafe(x.name)+'</option>').join(''):'<option>未找到本機日文語音</option>')+'</select><div class="flex mt">'+(v?B('試聽','e8audition','volume-2')+B('開始考試','e8start:'+type+':'+day+':audio','play','main'):'')+B('文字體驗','e8start:'+type+':'+day+':text','book-open')+'</div><p class=mut>Mac 可在系統朗讀設定下載日語聲音；iPhone 亦需先安裝本機語音。</p></section>';
    showExamTop();
    $('e8voice').onchange=()=>{S.examV8.voice=$('e8voice').value;save();};
    if(window.speechSynthesis&&!voices.length){const handler=()=>{window.speechSynthesis.removeEventListener('voiceschanged',handler);if($('e8voice'))e8Intro(0,arg);};window.speechSynthesis.addEventListener('voiceschanged',handler);}
  }
  function e8Audition(){const voice=e8Voice();if(!voice)return;cancelVoice();let u=new SpeechSynthesisUtterance('こんにちは。問題をよく聞いて、答えてください。');u.voice=voice;u.lang='ja-JP';u.rate=.96;u.onerror=()=>msg('無法播放，請確認已下載本機日語語音');speechSynthesis.speak(u);}
  function e8Start(_,arg){
    const [type,day,mode]=arg.split(':'),tier=type==='weekly'?examTier().tier:0,pack=examPack(type,day,tier);
    if(!pack||mode==='audio'&&!e8Voice())return msg('無法開始，請確認試卷與日文語音');
    e8Leave();stop();qId=-1;view=3;head();const started=Date.now();
    S.examV8.active={type,day,tier,mode,started,deadline:type==='daily'?null:started+900000,index:0,answers:Array(20).fill(null),played:[],locked:false};save();e8Question(true);
  }
  function e8Resume(){stop();qId=-1;view=3;head();e8Question(true);}
  function e8Clock(){let a=S.examV8.active;if(!a||!e8Viewing||!$('e8timer'))return;
    const n=a.deadline?Math.max(0,Math.ceil((a.deadline-Date.now())/1000)):Math.max(0,Math.floor((Date.now()-a.started)/1000));
    $('e8timer').textContent=num(Math.floor(n/60))+':'+num(n%60);$('e8timer').classList.toggle('urgent',!!a.deadline&&n<=60);
    if(a.deadline&&Date.now()>=a.deadline)e8Submit(true);
  }
  function e8Question(revealTop=false){
    let a=S.examV8.active,p=a&&examPack(a.type,a.day,a.tier);if(!a||!p){e8Leave();go(3);return;}
    e8Viewing=true;
    if(a.deadline&&Date.now()>=a.deadline){e8Submit(true);return;}
    let q=p.questions[a.index],done=a.answers.filter(x=>x!==null).length,listen=q.cat==='聴解'&&a.mode==='audio',played=a.played.includes(a.index);
    app.innerHTML='<section class="narrow e8exam"><div class="panel pad e8top"><div class=row><div class=grow><small class=e8caption>'+htmlSafe(p.title)+(a.mode==='text'?' · 文字體驗':'')+'</small><h2>第 '+(a.index+1)+' / 20 題</h2></div><b id=e8timer class=e8time></b></div>'+bar(done*5)+'<small id=e8done>已答 '+done+' 題'+(a.deadline?' · 時間到自動交卷':'')+'</small></div><div class="panel pad mt e8body"><div class=row><span class=tag>'+htmlSafe(q.cat)+' · '+htmlSafe(q.kind)+'</span><small>5 分</small></div>'+(q.passage?'<div lang=ja class="box e8passage">'+htmlSafe(q.passage)+'</div>':'')+'<h2 lang=ja class="jp mt" id=e8prompt>'+htmlSafe(q.prompt)+'</h2>'+
      (listen?'<div class="box row"><div><b>'+(played?'已播放一次':e8Speaking?'正在播放':'日文聽力')+'</b><p class=mut>'+(played?'請作答，不得重播':'聽完後才可選擇答案')+'</p><p class=mut>'+htmlSafe(e8Error)+'</p></div><button class="btn main" data-act=e8play '+(played||e8Speaking?'disabled':'')+'>'+I('play')+' 播放</button></div>':'')+
      (q.audio&&a.mode==='text'?'<div class=box><small>文字體驗・非正式聽力</small><p lang=ja>'+q.audio.map(htmlSafe).join('　')+'</p></div>':'')+
      '<div class="mt e8choices">'+q.choices.map((c,i)=>'<button data-act="e8answer:'+i+'" class="opt jp '+(a.answers[a.index]===i?'e8chosen':'')+'" aria-pressed="'+(a.answers[a.index]===i)+'" '+(listen&&!played?'disabled':'')+'><b>'+('ABCD'[i])+'</b><span class=choiceText>'+htmlSafe(c)+'</span></button>').join('')+'</div><div class="row mt e8actions"><button class=btn data-act="e8move:-1" '+(a.index===0||a.locked||e8Speaking?'disabled':'')+'>上一題</button>'+B('交卷','e8submit','check')+'<button class="btn main" data-act="e8move:1" '+(a.index===19||e8Speaking?'disabled':'')+'>'+(a.index===19?'下一題':a.answers[a.index]===null?'跳過／下一題':'下一題')+'</button></div><div class="e8map mt">'+p.questions.map((x,i)=>'<button class="'+(a.answers[i]!==null?'answered ':'')+(i===a.index?'selected':'')+'" data-act="e8jump:'+i+'" '+(a.locked||a.mode!=='daily'&&i>=16?'disabled':'')+'>'+ (i+1)+'</button>').join('')+'</div><p class=mut>'+ (a.locked?'聽力依序作答，不能返回。':'可回到之前的非聽力題，交卷前不顯示正解。')+'</p></div>'+B('暫離（計時不中斷）','go:3','chevron-left','mt')+'</section>';
    if(revealTop)showExamTop();
    e8Clock();if(S.examV8.active&&e8Viewing&&!e8TimerId)e8TimerId=setInterval(e8Clock,250);
  }
  function e8Answer(_,arg){let a=S.examV8.active,n=Number(arg);if(!a||!e8Viewing||!Number.isInteger(n)||n<0||n>3)return;
    if(a.mode==='audio'&&a.index>=16&&!a.played.includes(a.index))return;
    if(a.deadline && Date.now()>=a.deadline)return e8Submit(true);
    a.answers[a.index]=n;
    save();
    // Keep the tapped row and the scroll position stable on long prompts.
    app.querySelectorAll('.e8choices .opt').forEach((el,i)=>{
      el.classList.toggle('e8chosen',i===n);
      el.setAttribute('aria-pressed',String(i===n));
    });
    const done=a.answers.filter(x=>x!==null).length;
    $('e8done').textContent='已答 '+done+' 題'+(a.deadline?' · 時間到自動交卷':'');
    app.querySelector('.e8top .bar > div').style.width=done*5+'%';
    app.querySelector('.e8map .selected').classList.add('answered');
    if(a.index<19)app.querySelector('[data-act="e8move:1"]').textContent='下一題';
  }
  function e8Jump(_,arg){let a=S.examV8.active,n=Number(arg);if(!a||!e8Viewing||!Number.isInteger(n)||n<0||n>19||e8Speaking||a.locked&&n<a.index)return;
    if(a.type!=='daily'&&n>=16&&!a.locked){if(n!==16||!confirm('即將進入聽力，不能再返回之前題目。確定開始？'))return;a.locked=true;}
    e8StopAudio();a.index=n;save();e8Question(true);}
  function e8Move(_,arg){const a=S.examV8.active;if(a)e8Jump(0,String(a.index+Number(arg)));}
  function e8Play(){const a=S.examV8.active,p=a&&examPack(a.type,a.day,a.tier),q=p?.questions[a.index],v=e8Voice();if(!a||a.mode!=='audio'||!q?.audio||a.played.includes(a.index)||e8Speaking)return;
    if(!v){e8Error='本機沒有可用日語語音；請暫離後選文字體驗。';e8Question();return;}
    e8StopAudio();const token=e8Token,idx=a.index;e8Speaking=true;e8Question();
    function fail(){if(token!==e8Token)return;e8Speaking=false;e8Error='播放失敗，未扣除播放次數，可重試。';e8Question();}
    function part(n){if(token!==e8Token||!e8Viewing||S.examV8.active!==a||a.index!==idx)return;
      if(n===q.audio.length){e8Speaking=false;a.played.push(idx);save();e8Question();return;}
      let u=new SpeechSynthesisUtterance(q.audio[n]);u.voice=v;u.lang='ja-JP';u.rate=.96;u.onend=()=>part(n+1);u.onerror=fail;try{speechSynthesis.speak(u)}catch{fail();}
    }part(0);
  }
  function e8Submit(auto=false,display=true){
    const a=S.examV8.active;if(!a)return;
    if(!auto&&a.answers.some(x=>x===null)&&!confirm('還有未答題目，未答以零分計。確定交卷？'))return;
    e8Leave();e8StopAudio();
    const r={type:a.type,day:a.day,tier:a.tier,mode:a.mode,started:a.started,answers:a.answers.slice(),finished:Date.now(),timedOut:!!auto};
    const x=examResult(r);if(!x){msg('試卷未找到，保留未交卷資料');return;}
    S.examV8.attempts.push(r);S.examV8.active=null;
    if(r.type==='daily'){
      const i=L.findIndex(c=>c.day===r.day&&!c.demo);if(i>=0){const p=S.less[i];p.tries++;p.score=x.score;
        x.pack.questions.forEach((q,j)=>{if(q.key!==r.answers[j]){const id=L[i].ids.find(id=>W[id][0]===q.topic);if(id!==undefined)schedule(id,false);}});
        rewardLesson(i,true);
      }
    }
    if(r.type==='weekly'&&r.mode==='audio'&&!S.awards.tests.includes(taipeiDay()))S.awards.tests.push(taipeiDay());
    save();if(display)e8ShowResult(0,String(S.examV8.attempts.length-1));else msg('週考時間已到，已自動交卷。請到學習紀錄查看。');}
  function e8ShowResult(_,arg){
    e8Leave();stop();view=3;head();let r=S.examV8.attempts[Number(arg)],x=r&&examResult(r);if(!x){go(3);return;}
    app.innerHTML='<section class=narrow><div class="panel pad center"><small>'+htmlSafe(x.pack.title)+'</small><h1 class=big>'+x.score+' 分</h1><b>'+(r.mode==='text'?'文字體驗（不列入正式週考）':r.type==='demo'?'功能體驗':x.passed?'合格':'繼續練習')+'</b><p class=mut>'+ (r.timedOut?'時間到自動交卷。':'')+' 模擬考自訂分數，非 JLPT 官方量尺。</p></div><section class="panel pad mt"><h2>各項能力</h2>'+Object.entries(x.sections).map(([k,s])=>'<div class="row mt"><b>'+k+'</b><span>'+s.correct*5+' / '+s.total*5+' 分</span></div>'+bar(s.correct/s.total*100)).join('')+'<h3>優先複習 · 最多五項</h3><p>'+ (x.weak.length?x.weak.map(htmlSafe).join('　｜　'):'全部答對！')+'</p></section>'+examBadges()+'<section class="panel pad mt"><h2>詳細解答</h2>'+x.pack.questions.map((q,i)=>'<details class=item><summary>'+ (i+1)+'. '+(q.key===r.answers[i]?'✓ 正確':'待複習')+' · '+htmlSafe(q.kind)+'</summary>'+(q.passage?'<p class=box>'+htmlSafe(q.passage)+'</p>':'')+(q.audio?'<p class=box lang=ja>'+q.audio.map(htmlSafe).join('　')+'</p>':'')+'<p class="jp mt">'+htmlSafe(q.prompt)+'</p><p>你的答案：'+(r.answers[i]===null?'未作答':htmlSafe(q.choices[r.answers[i]]))+'</p><b>正解：'+htmlSafe(q.choices[q.key])+'</b><p>'+htmlSafe(q.explain)+'</p></details>').join('')+'</section><div class="flex mt">'+B('返回測驗中心','go:3','clipboard-check','main')+B('學習紀錄','go:4','book-open')+'</div></section>';window.scrollTo(0,0);
  }
  function e8WrongReview(){const acc=[];for(const r of S.examV8.attempts.slice().reverse()){
    if(r.type==='demo'||r.mode==='text')continue;
    const p=examPack(r.type,r.day,r.tier);if(!p)continue;
    p.questions.forEach((q,i)=>{if(q.key!==r.answers[i])acc.push({label:q.kind,prompt:q.prompt,key:q.choices[q.key],hint:q.explain,ex:[q.choices[q.key],q.explain],keyId:'miss8-'+r.finished+'-'+i});});if(acc.length>=5)break;
  }return acc;}

  const actions = {
    e8intro:e8Intro,e8start:e8Start,e8resume:e8Resume,e8audition:e8Audition,e8answer:e8Answer,e8move:e8Move,e8jump:e8Jump,e8play:e8Play,e8submit:()=>e8Submit(false),e8result:e8ShowResult,
    warmup,drillRate,scenario,compare,
    mainGrammar(){stop();tab=2;pane();$("contentPane").scrollIntoView({block:"start"})},
    pastDone() {
      const day = book(pastId).day;
      switchId(S.historyDays, day);
      save();
      render();
      msg(S.historyDays.includes(day) ? "已記錄複習" : "已取消複習紀錄");
    },
    memorized(_, key) {
      switchId(S.archiveKnown, key);
      save();
      for (const b of document.querySelectorAll(
        '[data-act="memorized:' + key + '"]',
      ))
        b.textContent = S.archiveKnown.includes(key) ? "已掌握 ✓" : "標記掌握";
    },
    archiveTop() {
      choose(timeline.find(i=>book(i).day>="2026-11-02"));
    },
    go,
    choose,
    summary,
    week: changeWeek,
    weekplay: () => {
      stop();
      mode = "week";
      queue = weeks[reviewWeek - 1].ids.map((i) => [
        L[i].phrases[L[i].keyLine][0],
        -1,
      ]);
      start();
    },
    weekcards: () => cards(weekWords(weeks[reviewWeek - 1])),
    open: openLesson,
    reminders,
    enablePush: () => pushAction("enable"),
    testPush: () => pushAction("test"),
    stopPush: () => pushAction("stop"),
    copyPush: () => pushAction("copy"),
    timer: () => {
      S.awards.paused = !S.awards.paused;
      previous = Date.now();
      save();
      refreshTime();
    },
    settings: profile,
    refreshFeed: () => refreshFeed(true),
    selectFeed: () => $("courseFile").click(),
    close,
    backup,
    import: () => $("restore").click(),
    done: complete,
    tab: (i) => {
      stop();
      tab = i;
      pane();
    },
    switch: (_, s) => {
      S[s] = !S[s];
      save();
      pane();
    },
    mark,
    read: () => {
      P().read = C().lines.map((_, n) => n);
      P().lastRead = 0;

      save();
      progress();
      if (!rewardLesson(S.id)) msg("已記錄讀完課文");
    },
    detail,
    locate: (_, s) => openLesson(...s.split(":").map(Number)),
    filter: (i) => {
      filter = i;
      render();
    },
    batch: () => {
      let a = [...document.querySelectorAll(".check:checked:not(:disabled)")];
      a.forEach((x) => done(+x.value, true));
      render();
      msg("已標記 " + a.length + " 堂課");
    },
    fav: (i) => {
      switchId(S.fav, i);
      document
        .querySelectorAll(".fav" + i)
        .forEach((x) => (x.outerHTML = fav(i)));
      if (view === 2) search();
      if (view === 4) render();
    },
    known: (i) => {
      schedule(i, !S.known.includes(i));
      close();
      if (view === 0) pane();
      else render();
    },
    cards: (_, s) =>
      cards(
        s === "retry"
          ? flash
          : s === "due"
            ? due()
            : s === "results"
              ? results
              : C().ids,
      ),
    shift,
    flip: () => {
      reverse = !reverse;
      card();
    },
    rate: (n) => rate(!!n),
    quiz,
    answer,
    nextQ,
    play: (_, s) => play(s),
    single: (n) => play("single", n),
    voice: (_, s) => voice(s),
    continue: () => play("lesson", P().pos),
    stop,
    pause: () => (playing ? pause() : resume()),
    next: () => step(1),
    prev: () => step(-1),
    echo: () => {
      echo = !echo;
      if (waiting) {
        clearTimeout(delay);
        resume();
      } else drawPlayer();
    },
    loop: () => {
      loop = !loop;
      drawPlayer();
    },
  };
  document.addEventListener("change", (e) => {
    if (e.target.id === "dates") {
      let v = e.target.value;
      if (v.startsWith("week")) summary(+v.slice(4));
      else choose(+v);
    }
  });
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    let [k, ...args] = el.dataset.act.split(":"),
      s = args.join(":");
    if (
      k === "go" ||
      k === "open" ||
      k === "mark" ||
      k === "shift" ||
      k === "tab" ||
      k === "filter" ||
      k === "detail" ||
      k === "quiz" ||
      k === "done" ||
      k === "rate" ||
      k === "answer" ||
      k === "known" ||
      k === "single" ||
      k === "fav"
    )
      actions[k](Number(s));
    else actions[k](Number(s), s);
  });
  pop.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
  pop.addEventListener("click", (e) => {
    if (e.target === pop && e.target.tagName === "DIALOG") {
      const b = pop.getBoundingClientRect();
      if (
        e.clientX < b.left ||
        e.clientX > b.right ||
        e.clientY < b.top ||
        e.clientY > b.bottom
      )
        close();
    }
  });
  render();
  connect();
  timing();
  if (hosted && navigator.serviceWorker) {
    const jump = async () => {
      await refreshFeed();
      if (view !== 3 && !pop.open) choose(order[order.length - 1]);
      else msg("請從首頁開啟最新課程");
    };
    navigator.serviceWorker.addEventListener("message", (e) => {
      if (e.data === "hibi-latest") jump();
    });
    if (new URLSearchParams(location.search).has("latest")) {
      history.replaceState(null, "", location.pathname);
      setTimeout(jump, 600);
    }
  }
})();
