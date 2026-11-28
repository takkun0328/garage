// 写真：ファイル名、撮影日（不明は空欄）、タイトル、コメント。
// 動画：YouTube ID、タイトルに記載された撮影日時、タイトル、コメント。
// 撮影日が不明な項目は最後に表示。アップロード日では並べません。
(() => {
  const photos = [
    ['zrx400-takenobu-1995','1995-12-01','写らん会へ向かう途中','友達のZRX400と、写らん会へ向かう途中のTAKENOBU。当時のバイク仲間との時間を残す、冬の一枚。',false,'1995年・冬（約31年前）'],
    ['impulse-takenobu-1999','1999-11-08','SUZUKI IMPULSEとTAKENOBU','1999年の秋、SUZUKI IMPULSEと残したTAKENOBUの思い出。'],
    ['zrx1100-akemi-2001','2001-10-24','KAWASAKI ZRX1100とAKEMI','2001年の秋、ZRX1100とAKEMIの一枚。バイクと過ごした時間を今へつなぐ記録。'],
    ['zrx1100-takenobu-2001','2001-11-19','KAWASAKI ZRX1100とTAKENOBU','ZRX1100とTAKENOBU。大切な相棒と残した2001年の一枚。'],
    ['zrx1100-takenobu-2003-05-10','2003-05-10','山あいに佇むZRX1100','2003年5月、山あいの道でひと休み。緑のZRX1100と過ごした、初夏の思い出。'],
    ['zrx1100-takenobu-shiogamori-2003','2003-06-21','塩ヶ森ふるさと公園とTAKENOBU','紫陽花が咲く塩ヶ森ふるさと公園で。ZRX1100とTAKENOBUが残した、2003年6月21日の一枚。'],
    ['zrx1100-akemi-shiogamori-2003','2003-06-21','塩ヶ森ふるさと公園とAKEMI','ZRX1100と訪れた塩ヶ森ふるさと公園。紫陽花に囲まれてAKEMIと残した、初夏の記念写真。'],
    ['zrx1100-takenobu-2003','2003-06-21','KAWASAKI ZRX1100とTAKENOBU','初夏の光の中、ZRX1100とTAKENOBUが残した思い出。'],
    ['ajno0304','2024-10-27T10:08:33','並んだ相棒たち','RYUSEI、KAZUMA、TAKENOBUで出かけた親子3人、初めてのツーリング。佐田岬を目指す途中の道の駅で並べた一枚。このあとKAZUMAのCB400SFが転倒し、レッカーで修理へ。灯台までは届かなかったけれど、忘れられない出発の日。'],
    ['img_2459','2024-01-01T13:54:43','元日のZRX400','新しい年も、緑の相棒とともに。'],
    ['img_2641','2024-04-28T12:03:18','天狗高原での一枚','霧に包まれた高原も、バイクと訪れた大切な景色。'],
    ['img_2799','2024-06-29T11:52:24','CB400SFとKAZUMA','家族で手をかけたCB400SFと、ガレージでの笑顔。'],
    ['img_3015','2025-04-06T10:56:44','桜と隼','春の光の中に佇む、白と青の一台。'],
    ['img_3065','2025-04-14T09:33:42','桜の下のCB400SF','季節の景色も、相棒と一緒に残していく。'],
    ['img_3078','2025-04-20T09:34:57','海を望む道で','TAKENOBUがレンタルのクロスカブで、香川県の小豆島を一周ツーリングしたときの一枚。海を望む道でひと休み。島を巡った時間も、大切なバイクの思い出。'],
    ['img_3118','2025-05-04T15:03:27','海辺の記念写真','修理を終えたCB400SFと、もう一度RYUSEI・KAZUMA・TAKENOBUの3人で佐田岬へ。前回はたどり着けなかった灯台の駐車場で、青い海を背景に残したリベンジツーリングの記念写真。'],
    ['img_3125','2025-05-05T17:00:59','旅先で笑顔の一枚','学生時代からの友人・KIMURAさんと、20年以上ぶりに一緒に走った日。昔と変わらない笑顔がうれしい一枚。'],
    ['img_3261','2025-08-17','修理中のZRX400','知り合いの方の手を借りて修理中。また走れる日を楽しみに。'],
    ['img_3293','2025-09-13T14:46:57','DAEGが家族に仲間入り','DAEGが前田家の一員になった日の記念写真。これから家族と一緒に、たくさんの思い出を重ねていく相棒です。'],
    ['img_3307','2025-09-14T14:44:52','CB400SFと過ごす休日','松山市北条の道の駅ふわりで、KAZUMAのCB400SFにRYOUYAを乗せてひと休み。仲良し兄弟の笑顔も残る一枚。'],
    ['img_3330','2025-09-27T11:45:57','DAEGとひと休み','道の途中で残した、相棒との一枚。'],
    ['img_3332','2025-09-28T10:32:57','2台で並んだ日','伊予市・双海シーサイド公園の駐車場で。海を見渡せる、バイカーにも人気の場所で並べた二台。'],
    ['img_3344','2025-09-28T16:36:19','ガレージのCB400SF','身近なガレージにも、バイクと笑える時間がある。'],
    ['img_3360','2025-10-05T16:49:13','借りたNS250Rと','ZRX400の修理をお願いしている方から借りた一台。復活を待つ間にも、新しい思い出が増えていく。'],
    ['img_3526','2025-11-08T15:54:54','紅葉の下でひと休み','TAKENOBUと学生時代からの友人・KIMURAさんで出かけた秋のツーリング。NS250RとDAEGを並べ、のんびり過ごした時間。'],
    ['img_3619','2025-11-23T11:11:39','秋晴れのDAEG','UFOラインで、石鎚山を背景に撮影した一枚。澄んだ秋空の下、DAEGと一緒に眺めた大切な景色。'],
    ['img_3949','2026-04-06T10:28:22','桜とCB400SF','砥部町の重信川沿いにある赤坂泉公園で。何度も修理を重ねてきた相棒と、また春の景色へ。'],
    ['img_4060','2026-05-17T15:05:21','家族で手をかけるAPE50','3年間放置されていた一台。家族で一緒に直してきた、大切な相棒。'],
    ['img_4078','2026-05-30T10:37:57','APE50の修理の記録','家族で力を合わせて、完成を目指した時間。'],
    ['img_4119','2026-06-30','NS250Rで走る道','三坂峠を走るRYUSEIを友達が撮影。懐かしい風合いに加工した一枚は、40年前のバイクと現代のRYUSEIが、一緒に過去へタイムスリップしたよう。時代を越えて走る姿に、どこか胸が熱くなる。'],
    ['img_e2451','1995','誌面に残るバイクの思い出','約31年前の冬、学生だったTAKENOBUがMJバイクの「写らん会」に参加したときの記事。当時はお金がなく、愛車はHONDA タクト50。ずっとバイクに憧れていました。あの頃の憧れとタクト50の思い出は、今、家族とバイクを楽しむ時間へとつながっています。',false,'1995年・冬（約31年前）'],
    ['img_e3258','2025-08-15T14:34:33','夏のCB400SF','まだ免許を持っていなかったRYOUYAが、KAZUMAのCB400SFにまたがって撮影。バイクへの憧れが伝わる、夏の一枚。'],
    ['irta7147','2024-10-27T11:56:56','ツーリング先で、また修理へ','転倒でエンジンカバーが割れ、自走不能に。楽しさだけではない、この日も家族とCB400SFの大切な記録。'],
    ['zrx400-revival-family-2026-11-01','2026-11-01','ZRX400復活の記念写真','修理を終えたZRX400を囲んで、RYUUSEI、RYOUYA、YAMANOGUCHIさんで記念撮影。再び走り出せた喜びを分かち合った一枚。'],
    ['zrx400-accident-ryouya-2026-11-19-01','2026-11-19','憧れのZRX400に刻まれた傷','手に入れて間もないZRX400で転倒。カウルに残った傷とともに、忘れられない出来事を記録。'],
    ['zrx400-accident-ryouya-2026-11-19-02','2026-11-19','破損したウインカー','転倒の衝撃で傷んだウインカー。安全にまた走るため、修理へ向き合うことに。'],
    ['zrx400-accident-ryouya-2026-11-19-03','2026-11-19','タンクに残った転倒の跡','大切なZRX400のタンクにも傷が残りました。乗り越えていく修理の記録。'],
    ['zrx400-accident-ryouya-2026-11-19-04','2026-11-19','リアまわりの損傷','後ろ側にも転倒の跡が。ひとつずつ状態を確かめながら、復旧を目指します。'],
    ['zrx400-accident-ryouya-2026-11-19-05','2026-11-19','メーターに残った衝撃','メーターにも損傷が及びました。憧れの一台と続いていく、修理と再出発の物語。'],
    ['zrx400-accident-ryouya-2026-11-19-06','2026-11-19','エンジンカバーの傷','エンジンカバーにも転倒の跡。家族とともに修理を乗り越え、また走る日を待ちます。'],
    ['zrx400-futami-ryouya-2026-11-22-01','2026-11-22','憧れのZRX400で双海へ','手に入れたばかりのZRX400で、RYOUYAが双海へ。憧れの相棒と走る喜びを残した一枚。'],
    ['zrx400-futami-ryouya-2026-11-22-heic','2026-11-22','双海の景色と憧れのZRX400','双海の景色を背に、憧れのZRX400と記念撮影。手にした相棒で走り出す喜びが伝わる一枚。'],
    ['zrx400-futami-ryouya-2026-11-22-02','2026-11-22','ZRX400と走る双海ツーリング','憧れのZRX400と迎えたツーリングの日。走り出したRYOUYAの、新しいバイクライフが始まります。']
  ];
  const videos = [
    ['tlVtqNtSozw','2003-06-21','ZRX1100とTAKENOBUが梅雨を駆け巡る走行シーン','梅雨の道を、ZRX1100とTAKENOBUが駆け巡る。2003年の走りの記録。'],
    ['_lndrJSbTvE','2026-05-30T10:39:50','APE50を修理するRYOUYA','家族で一緒に直してきたAPE50。完成に向けて、RYOUYAも手を動かす。'],
    ['s1MViLMHtvk','2026-04-18T13:19:05','APE50とRYOUYA','譲り受けた一台が、RYOUYAの相棒になっていく。'],
    ['P70j2kaMYWg','2026-05-02T13:21:00','APEの修理をするRYUSEIとKAZUMAとRYOUYA','家族で力を合わせて直してきたAPE。RYUSEI、KAZUMA、RYOUYAが一緒に手を動かす、完成へつながる大切な時間。'],
    ['9Vb8VY_5od8','2026-05-17T10:06:00','APEのタイヤ交換をするKAZUMAとRYOUYA','家族で手をかけてきたAPE。KAZUMAとRYOUYAが一緒にタイヤ交換をする、ガレージでの大切な時間。'],
    ['VE4bEwhigbo','2023-11-16T15:38:00','ZRX400で駆け抜けるRYUSEI','緑の相棒と走った道を、動画でも振り返る。'],
    ['pwmK2LKeEAI','2026-05-03T10:46:00','YAMANOGUCHIさんのZ1の迫力あるエンジンサウンド','RYUSEIのZRX400を修理してくれているYAMANOGUCHIさんのKawasaki Z1フォア。RYUSEIと修理の具合を見に訪れた日に、最近購入された一台の迫力あるサウンドを残した動画。'],
    ['gAyFeyx4Qh4','2025-06-04T13:14:00','ZRX400で駆け抜けるRYUSEI','RYUSEIとZRX400が走り抜ける、記憶に残るひととき。'],
    ['0EiiX6ucxH0','2025-11-16T16:02:53','レンタルのスーパーカブ125で遊ぶTAKENOBU','いつもとは違う相棒で楽しむ、バイクの時間。'],
    ['MCCp_sMK-7o','2025-11-16','小豆島観光ツーリング','会社の同僚・隅田さんと、レンタルのスーパーカブと原付で秋の小豆島へ。紅葉を目指して走った、珍道中も楽しい思い出。'],
    ['vuOx5p6Ae1c','2026-05-31T13:11:39','修理完成のAPE50で旅立つRYOUYA','家族みんなで直したAPE50が、ついに完成。今ではRYOUYAが毎日楽しく乗っています。'],
    ['_R_BKrmnLuo','2025-09-28T16:20:06','ダエグとRYUSEI','DAEGと過ごすひとときを、音と動きでも。'],
    ['Dc17sEXBYW0','2025-10-05T16:47:00','NS250Rの排気の輪っか','NS250Rならではの排気の表情も、走りの楽しさを感じさせるひとコマ。'],
    ['9qWUupa--Fs','2026-01-01T17:10:15','APE50とKAZUMAとRYOUYA','年の始まりにも、バイクを囲む家族の時間。'],
    ['gPZlNhZN6aI','2025-10-05T16:50:47','NS250RとRYUSEI','ZRX400の復活を待ちながら、借りたNS250Rで思い出を重ねる。'],
    ['c7NCP_uGF1I','2026-08-16T09:31:00','ZRX1200ダエグMAVERICKマフラー音','DAEGの音も、ガレージの思い出に。',true],
    ['ymvXhLj4mUg','2026-09-09T16:40:00','ZRX400復活に向けてエンジン始動','YAMANOGUCHIさんから届いた実況動画。修理中のZRX400が、復活へ向けて再びエンジンに命を吹き込まれる瞬間。'],
    ['gu6CBxHLnCc','2026-09-23T17:19:00','ほぼ復活！ZRX400外装取付たエンジン始動','YAMANOGUCHIさんから届いた実況動画。外装を取り付け、ほぼ復活したZRX400のエンジン始動。再び走り出す日が、いよいよ近づいてきました。'],
    ['Zxtvb7ymNLc','2024-06-29T11:54:00','CB400SFとKAZUMA','家族で手をかけてきたCB400SF。写真と一緒に、この日の姿を残して。']
  ];

  // gallery.html に最初から置いている写真も、MEMORY REEL と共有します。
  // 今後の追加は上の photos / videos に1行加えるだけで、両方のページへ反映されます。
  const staticPhotos = [
    ['memory-01','2023-11-16','ワインディングを駆ける','山道のカーブを走り抜けた、躍動感あふれる一枚。'],
    ['memory-02','2024-10-14','ZRX400と仲間たち','バイクが並ぶ景色も、ツーリングの楽しみのひとつ。'],
    ['memory-03','2025-09-28','DAEGと出発前','ヘルメットをかぶって、今日の道へ走り出す準備。'],
    ['memory-04','2026-06-30','NS250Rで駆ける','旧車ならではの姿と音を感じながら走った思い出。'],
    ['memory-05','2026-05-31','APEと兄弟','ガレージに笑顔が集まった、何気なくて大切な一日。'],
    ['memory-06','2026-04-18','APEに乗る日','小さな車体から始まる、大きなバイクの物語。'],
    ['memory-07','2026-05-05','天空の道で','四国カルストで、KAZUMAとTAKENOBUが一緒に走った日。青空と山の稜線に囲まれた、忘れられないツーリング。'],
    ['memory-08','2025-07-29','再び走る日を待つZRX400','深い緑の道でひと休み。事故を乗り越え、また走り出す日のために現在修理中。'],
    ['memory-09','2026-07-18','完全復活のNS250R','静かな商店街に佇む、ロスマンズカラーが映える一枚。']
  ];
  window.MAEDA_GALLERY_DATA = { photos: [...staticPhotos, ...photos], videos };

  const grid = document.getElementById('photos');
  if (!grid) return;
  const requestedYear = document.body.dataset.galleryYear || new URLSearchParams(window.location.search).get('year') || '';
  const selectedYear = /^\d{4}$/.test(requestedYear) ? requestedYear : '';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.textContent.trim() === '思い出ギャラリー') link.href = 'gallery-latest.html';
  });
  const title = document.getElementById('galleryTimelineTitle');
  const lead = document.getElementById('galleryTimelineLead');
  if (title) title.textContent = selectedYear ? `${selectedYear}年の思い出` : 'すべての思い出';
  if (lead) lead.textContent = selectedYear
    ? `${selectedYear}年に家族とバイクが重ねた、忘れたくない瞬間。新しい日付からご覧ください。`
    : '一緒に直した日も、走った日も。新しい日付から振り返る、家族とバイクの物語。';
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const availableYears = [...new Set([...window.MAEDA_GALLERY_DATA.photos, ...window.MAEDA_GALLERY_DATA.videos]
    .map(([, date]) => (date || '').slice(0, 4))
    .filter(year => /^\d{4}$/.test(year)))]
    .sort((a, b) => b.localeCompare(a));
  document.querySelectorAll('.gallery-years').forEach(nav => {
    const links = availableYears.map(year => {
      const link = el('a', 'year-link', `${year}年`);
      link.dataset.year = year;
      link.href = `gallery-year.html?year=${year}`;
      if (year === selectedYear) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
      return link;
    });
    const all = el('a', 'year-link', 'すべて');
    all.href = 'gallery.html';
    if (!selectedYear) {
      all.classList.add('active');
      all.setAttribute('aria-current', 'page');
    }
    nav.replaceChildren(...links, all);
  });
  const entries = [];
  const make = (row, video) => {
    const [id,date,title,comment,short,dateText] = row;
    const card = el('article','memory-card');
    const media = el('div',video ? 'memory-video' + (short ? ' is-short' : '') : 'memory-photo');
    if (video) {
      const frame = el('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id;
      frame.title = title;
      frame.loading = 'lazy';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      media.append(frame);
    } else {
      const img = el('img');
      img.src = 'images/gallery/' + id + '.jpg';
      img.alt = title;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.append(img);
    }
    const body = el('div','memory-body');
    const dateLabel = el(date ? 'time' : 'span','memory-date',dateText || (date ? date.slice(0,10).replaceAll('-','.') : '撮影日を確認中'));
    if (date) dateLabel.dateTime = date;
    body.append(dateLabel,el('h2','',title),el('p','',comment));
    if (video) {
      const link = el('a','','YouTubeで見る ↗');
      link.href = 'https://www.youtube.com/watch?v=' + id;
      link.target = '_blank'; link.rel = 'noopener noreferrer';
      const p = el('p'); p.append(link); body.append(p);
    }
    card.append(media,body);
    return {card,date};
  };
  entries.push(...window.MAEDA_GALLERY_DATA.photos.map(r => make(r,false)), ...window.MAEDA_GALLERY_DATA.videos.map(r => make(r,true)));
  const visibleEntries = selectedYear ? entries.filter(entry => entry.date.slice(0,4) === selectedYear) : entries;
  visibleEntries.sort((a,b) => (b.date || '').localeCompare(a.date || ''));
  const fragment = document.createDocumentFragment();
  let year;
  for (const entry of visibleEntries) {
    const group = entry.date ? entry.date.slice(0,4) : '撮影日を確認中';
    if (group !== year) { fragment.append(el('h2','memory-year',group)); year = group; }
    fragment.append(entry.card);
  }
  grid.replaceChildren(fragment);

  const footer = document.querySelector('.gallery-footer');
  if (footer) {
    const oldHomeLink = footer.querySelector('a');
    const actions = el('div', 'gallery-footer-actions');
    const home = el('a', 'garage-return');
    home.href = 'index.html';
    home.setAttribute('aria-label', '前田家ガレージへ戻る');
    home.append(
      el('span', 'return-arrow', '←'),
      el('span', 'return-maeda', 'MAEDA'),
      el('span', 'return-garage', 'GARAGE')
    );
    const top = el('a', 'back-to-top', 'ページ上部へ ↑');
    top.href = '#';
    top.addEventListener('click', event => {
      event.preventDefault();
      const start = window.scrollY;
      const duration = 750;
      const startedAt = performance.now();
      const animate = now => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, start * (1 - eased));
        if (progress < 1) window.requestAnimationFrame(animate);
      };
      window.requestAnimationFrame(animate);
    });
    actions.append(home, top);
    oldHomeLink?.closest('p')?.remove();
    footer.prepend(actions);
  }
})();
