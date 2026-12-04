// EN / VI language switch.
// English lives in the HTML; elements tagged data-i18n="key" get the Vietnamese
// string below when VI is selected. The choice is remembered per browser.
(function () {
  var VI = {
    'nav.projects': 'Dự án',
    'nav.experience': 'Kinh nghiệm',
    'nav.case': 'Case study',
    'nav.contact': 'Liên hệ',

    'hero.status': 'Sẵn sàng cho cơ hội mới',
    'hero.class': 'Game Designer',
    'hero.title': 'Xin chào, tôi là Phong',
    'hero.lead': 'Game designer với kinh nghiệm làm game mobile đang vận hành, tập trung vào cân bằng game và thể loại RPG/chiến thuật. Hiện đang phát triển <a href="projects/embers-of-aldmere.html">Embers of Aldmere</a>; các dự án trước gồm <a href="projects/the-one-after.html">The One After</a> và <a href="projects/echoes-of-the-depths.html">Echoes of the Depths</a>.',
    'hero.start': 'Xem dự án',
    'hero.cv': 'Tải CV',

    'skills.main': 'Chính',
    'skills.sub': 'Phụ',
    'skills.tools': 'Công cụ',
    'skills.balancing': 'Cân bằng game',
    'skills.level': 'Level design',
    'skills.systems': 'Thiết kế hệ thống',
    'skills.data': 'Phân tích dữ liệu',
    'skills.gdd': 'Viết GDD',

    'stats.title': 'Tóm tắt',
    'stats.levels': 'Level đã thiết kế cho game live',
    'stats.titles': 'Game đã phát hành',
    'stats.projects': 'Dự án cá nhân',

    'inv.title': 'Dự án',
    'inv.legendary': '■ Nổi bật',
    'inv.rare': '■ Dự án khác',
    'inv.common': '■ Lưu trữ',

    'embers.tag': 'Nổi bật · Đang phát triển',
    'embers.pitch': 'Tactics RPG với địa hình sống: tướng kích hoạt Ley Seal để dẫn nước tràn kênh, châm lửa lan dần hoặc mọc rừng, và người chơi thấy trước chính xác ô nào sẽ thay đổi trước khi dùng. Phần gacha được làm sao cho mỗi tướng mới mang đến một cách mới để giải bản đồ.',
    'embers.genre': 'Thể loại: Tactics RPG có gacha',
    'embers.role': 'Vai trò: Solo designer',
    'embers.engine': 'Engine: Unity 6',
    'embers.status': 'Trạng thái: Đang phát triển',
    'embers.page': 'Phân tích thiết kế',
    'embers.sheet': 'Bảng cân bằng · sắp có',
    'embers.video': 'Video · sắp có',

    'toa.kind': 'Chơi được · Game jam',
    'toa.desc': 'Đánh boss theo lượt · Designer &amp; developer, nhóm 3 người · Boss tiến hóa sau mỗi lần bị đánh bại',
    'eotd.kind': 'Chơi được · Dự án cá nhân',
    'eotd.desc': 'Metroidvania · Designer &amp; lập trình · Thử thách giải đố giúp làm suy yếu boss',
    'rf.kind': 'Phân tích thiết kế',
    'rf.desc': 'Thủ thành kết hợp hành động · Designer · Cân bằng tháp xoay quanh việc sửa chữa giữa trận',
    'ls.kind': 'Bắn súng theo đợt',
    'am.kind': 'Giải đố match-3',
    'pit.kind': 'Giải đố platformer UE5',
    'kh.kind': 'Board game',

    'quests.title': 'Kinh nghiệm',
    'titles.head': 'Game đã phát hành (5)',
    'titles.did': 'Công việc của tôi',
    'titles.downloads': 'lượt tải',
    'titles.case': 'Xem case study',
    'titles.removed': 'Đã gỡ khỏi store',
    'titles.genre.catdom': 'Giải đố trượt, phân loại mèo',
    'titles.genre.carnival-blast': 'Giải đố bắn pháo vật lý',
    'titles.genre.royal-hive': 'Giải đố phân loại màu 3D',
    'titles.genre.fish-jam-fever': 'Giải đố phân loại cá',
    'titles.genre.block-world': 'Giải đố phân loại màu 3D',
    'catdom.did1': 'Thiết kế khoảng 300 level đang vận hành',
    'catdom.did2': 'Phân tích level design của một game top chart và cùng team đề xuất áp dụng vào level của Catdom (đã thử nghiệm qua A/B test)',
    'catdom.did3': 'Đề xuất ý tưởng cho các blocker mới',
    'bw.did1': 'Giai đoạn prototype: thử nghiệm tool xếp level nội bộ và kiểm tra logic game, phản hồi cho team dev',
    'bw.did2': 'Thiết kế khoảng 200 level',
    'bw.did3': 'Thiết kế level curve cho giai đoạn onboarding (FTUE)',
    'bw.did4': 'Phối hợp với team UA thiết kế level cho playable ads',
    'cb.did1': 'Thiết kế khoảng 200 level',
    'cb.did2': 'Thiết kế level cho playable ads',
    'rh.did1': 'Thiết kế khoảng 200 level',
    'rh.did2': 'Thiết kế level cho playable ads',
    'rh.did3': 'Phân tích dữ liệu A/B test: tỉ lệ giữ chân người chơi (retention) và tỉ lệ thắng/thua',
    'rh.did4': 'Soạn đề xuất A/B test thay đổi level curve giai đoạn onboarding (FTUE)',
    'fj.did1': 'Đã thiết kế khoảng 200 level (vẫn đang tiếp tục)',
    'fj.did2': 'Lên bản nháp level curve cho nội dung level mới',
    'fj.did3': 'Điều chỉnh tool xếp level nội bộ cho phù hợp hơn với quy trình thiết kế',
    'job1.when': 'Hiện tại · 6/2026 – nay',
    'job1.title': 'Game Designer · XGame Studio',
    'job1.desc': 'Hơn 1.000 level trên 5 game đã phát hành. Thiết kế level curve, phân tích A/B test, thiết kế level cho playable ads và cải tiến tool xếp level.',
    'job2.when': '5/2025 – 9/2025',
    'job2.title': 'Thực tập sinh Game Design · Percas Game Studio',
    'job2.desc': 'Thiết kế hơn 100 level cho các game đang vận hành trên Play Store và cân bằng dựa trên dữ liệu người chơi. Duy trì tài liệu GDD của studio và đề xuất ý tưởng game, một số đã được phát triển và phát hành.',

    'case.label': 'Case study · Catdom',
    'case.title': 'Áp dụng level curve của một game top chart cho Catdom',
    'case.bug': 'Phân tích 100 level đầu của Block Out: nhịp độ khó, lời giải tuyến tính và level chia phase.',
    'case.change': 'Chuyển thành quy tắc cho 75 level đầu của Catdom; tôi thiết kế level 31–40.',
    'case.result': 'Đã A/B test, kết quả chưa rõ ràng. Điều tôi rút ra: mượn cấu trúc, nhưng giữ lại thứ làm nên độ khó của game mình.',
    'case.read': 'Xem case study',
    'case.caption': 'Level 34 do tôi thiết kế: bàn chơi mở ra qua ba phase',

    'save.title': 'Liên hệ',
    'save.sub': 'Sẵn sàng cho các vị trí game design về cân bằng, hệ thống và live ops.',
    'save.slot1': 'CV',
    'save.slot2': 'CV',
    'save.meta': 'PDF · cập nhật 12/2026',
    'save.new': 'Liên hệ',
    'save.email': 'Gửi email',

    // Shared by project pages with a playable build.
    'play.btn': 'Chơi trên trình duyệt',
    'play.desktop': 'Nên chơi trên máy tính',
    'play.full': 'Toàn màn hình'
  };

  // Project pages add their own strings through window.VI_EXTRA (see i18n/).
  if (window.VI_EXTRA) { for (var k in window.VI_EXTRA) VI[k] = window.VI_EXTRA[k]; }

  var KEY = 'portfolio-lang';
  var nodes = document.querySelectorAll('[data-i18n]');
  var english = [];
  for (var i = 0; i < nodes.length; i++) english.push(nodes[i].innerHTML);

  function apply(lang) {
    for (var i = 0; i < nodes.length; i++) {
      var vi = VI[nodes[i].getAttribute('data-i18n')];
      nodes[i].innerHTML = lang === 'vi' && vi ? vi : english[i];
    }
    document.documentElement.lang = lang;
    var buttons = document.querySelectorAll('[data-lang]');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute('aria-pressed', String(buttons[j].getAttribute('data-lang') === lang));
    }
    try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }
  if (!saved) saved = /^vi\b/i.test(navigator.language || '') ? 'vi' : 'en';
  if (saved === 'vi') apply('vi');

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-lang]');
    if (btn) apply(btn.getAttribute('data-lang'));
  });
})();
