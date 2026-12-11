/* Tailwind Studio — bàn dựng trang của Sổ tay Tailwind CSS v4.
   Nạp riêng cho trang có `script: studio` trong frontmatter (xem build/gen.py `thuoc_trang`).

   Hợp đồng với demo-frame.html: bàn dựng KHÔNG tự nhúng Tailwind. Nó gửi nguyên văn markup
   sang khung demo qua cùng giao thức mà mọi khung demo trong sổ tay dùng
   ({type:'st-vi-ma', html} → {type:'st-vi-xong', css, cao, rong}), nên cái mà người đọc thấy
   ở sân khấu ĐÚNG LÀ cái mà nút "CSS" của mọi demo khác đang hiển thị. Muốn đổi khổ xem thì
   đổi bề rộng THẬT của iframe (media query trong frame nhìn theo viewport của chính nó). */
(function () {
  "use strict";

  var khung = document.querySelector(".st-studio");
  var o_khoi = document.getElementById("st-khoi");

  var canvas = document.getElementById("st-canvas");
  var hop = canvas ? canvas.parentElement : null;
  var bao_el = document.getElementById("st-bao");
  var danhSach = document.getElementById("st-danh-sach");
  var demSo = khung.querySelector(".st-studio__dem");
  var loc = document.getElementById("st-loc");
  var o_mau = document.getElementById("st-mau");
  var o_dieuKhien = document.getElementById("st-dieu-khien");
  var o_kho = document.getElementById("st-kho");
  var o_tile = document.getElementById("st-tile");
  var ma = document.getElementById("st-ma");
  var ghiNho = document.getElementById("st-nho");

  var FRAME = (function () {
    var s = document.querySelector('script[src*="assets/js/studio.js"]');
    var goc = s && s.src
      ? s.src.replace(/assets\/js\/studio\.js.*$/, "assets/tailwind/demo-frame.html")
      : "../../assets/tailwind/demo-frame.html";
    // `?tron=1` = bỏ đệm 16px của khung demo: bàn dựng cần trang chạm mép viewport như thật.
    return goc + "?tron=1";
  })();

  /* ── 1. Từ điển lớp ───────────────────────────────────────────────────
     Mọi chuỗi trong vùng LOP: BAT DAU → LOP: KET THUC đều là utility THẬT do núm điều
     khiển ghép vào trang. build/kiem_studio.py trích đúng vùng này, đưa hết vào một tệp
     probe rồi cho @tailwindcss/cli 4.3.5 biên dịch — tên nào không sinh ra selector là tên bịa.
     Vì vậy các ánh xạ viết NGUYÊN VĂN tên lớp, không ghép chuỗi: ghép chuỗi thì cổng không đọc được. */
  /* ── LOP: BAT DAU ── */
  var MAU = {
    "xanh-duong": {
      sang: { bg: "bg-sky-600", bg_h: "hover:bg-sky-500", tx: "text-sky-600", soft: "bg-sky-50", softtx: "text-sky-700", ring: "focus-visible:ring-sky-500", bd: "border-sky-200", from: "from-sky-500", to: "to-sky-700" },
      toi: { bg: "bg-sky-500", bg_h: "hover:bg-sky-400", tx: "text-sky-400", soft: "bg-sky-500/10", softtx: "text-sky-300", ring: "focus-visible:ring-sky-400", bd: "border-sky-500/30", from: "from-sky-600", to: "to-sky-400" }
    },
    "tim": {
      sang: { bg: "bg-violet-600", bg_h: "hover:bg-violet-500", tx: "text-violet-600", soft: "bg-violet-50", softtx: "text-violet-700", ring: "focus-visible:ring-violet-500", bd: "border-violet-200", from: "from-violet-500", to: "to-violet-700" },
      toi: { bg: "bg-violet-500", bg_h: "hover:bg-violet-400", tx: "text-violet-400", soft: "bg-violet-500/10", softtx: "text-violet-300", ring: "focus-visible:ring-violet-400", bd: "border-violet-500/30", from: "from-violet-600", to: "to-violet-400" }
    },
    "xanh-la": {
      sang: { bg: "bg-emerald-600", bg_h: "hover:bg-emerald-500", tx: "text-emerald-600", soft: "bg-emerald-50", softtx: "text-emerald-700", ring: "focus-visible:ring-emerald-500", bd: "border-emerald-200", from: "from-emerald-500", to: "to-emerald-700" },
      toi: { bg: "bg-emerald-500", bg_h: "hover:bg-emerald-400", tx: "text-emerald-400", soft: "bg-emerald-500/10", softtx: "text-emerald-300", ring: "focus-visible:ring-emerald-400", bd: "border-emerald-500/30", from: "from-emerald-600", to: "to-emerald-400" }
    },
    "vang": {
      sang: { bg: "bg-amber-500", bg_h: "hover:bg-amber-400", tx: "text-amber-600", soft: "bg-amber-50", softtx: "text-amber-700", ring: "focus-visible:ring-amber-500", bd: "border-amber-200", from: "from-amber-400", to: "to-amber-600" },
      toi: { bg: "bg-amber-400", bg_h: "hover:bg-amber-300", tx: "text-amber-400", soft: "bg-amber-400/10", softtx: "text-amber-300", ring: "focus-visible:ring-amber-400", bd: "border-amber-400/30", from: "from-amber-500", to: "to-amber-300" }
    },
    "hong": {
      sang: { bg: "bg-rose-600", bg_h: "hover:bg-rose-500", tx: "text-rose-600", soft: "bg-rose-50", softtx: "text-rose-700", ring: "focus-visible:ring-rose-500", bd: "border-rose-200", from: "from-rose-500", to: "to-rose-700" },
      toi: { bg: "bg-rose-500", bg_h: "hover:bg-rose-400", tx: "text-rose-400", soft: "bg-rose-500/10", softtx: "text-rose-300", ring: "focus-visible:ring-rose-400", bd: "border-rose-500/30", from: "from-rose-600", to: "to-rose-400" }
    },
    "xam": {
      sang: { bg: "bg-slate-800", bg_h: "hover:bg-slate-700", tx: "text-slate-700", soft: "bg-slate-100", softtx: "text-slate-700", ring: "focus-visible:ring-slate-500", bd: "border-slate-300", from: "from-slate-700", to: "to-slate-900" },
      toi: { bg: "bg-slate-200", bg_h: "hover:bg-white", tx: "text-slate-200", soft: "bg-slate-100/10", softtx: "text-slate-200", ring: "focus-visible:ring-slate-400", bd: "border-slate-700", from: "from-slate-600", to: "to-slate-800" }
    }
  };

  var NEN = {
    sang: {
      page: "bg-white text-slate-900", card: "bg-white ring-1 ring-slate-200", soft: "bg-slate-50",
      muted: "text-slate-500", line: "border-slate-200", doi: "bg-slate-100"
    },
    toi: {
      page: "bg-slate-950 text-slate-100", card: "bg-slate-900 ring-1 ring-slate-800", soft: "bg-slate-900",
      muted: "text-slate-400", line: "border-slate-800", doi: "bg-slate-800"
    }
  };

  var BO = {
    vuong: { round: "rounded-none", round_sm: "rounded-none", round_full: "rounded-none" },
    mem: { round: "rounded-xl", round_sm: "rounded-lg", round_full: "rounded-full" },
    tron: { round: "rounded-3xl", round_sm: "rounded-2xl", round_full: "rounded-full" }
  };

  var MAT = {
    chen: { pad: "p-4", pad_sm: "p-3", gap: "gap-4", gap_lg: "gap-6", py: "py-10" },
    vua: { pad: "p-6", pad_sm: "p-4", gap: "gap-6", gap_lg: "gap-8", py: "py-16" },
    thoang: { pad: "p-10", pad_sm: "p-6", gap: "gap-8", gap_lg: "gap-12", py: "py-24" }
  };

  var CHU = {
    khong: { font: "font-sans", tieu_de: "font-sans" },
    seri: { font: "font-serif", tieu_de: "font-serif" },
    don: { font: "font-mono", tieu_de: "font-mono" }
  };

  var DEN = "outline outline-2 outline-dashed outline-fuchsia-400/70 -outline-offset-2";
  /* ── LOP: KET THUC ── */

  var NUM = {
    mau: { ten: "Màu nhấn", gia_tri: Object.keys(MAU), mac_dinh: "xanh-duong", kieu: "o" },
    nen: { ten: "Nền trang", gia_tri: ["sang", "toi"], mac_dinh: "sang", kieu: "nut" },
    bo: { ten: "Góc bo", gia_tri: ["vuong", "mem", "tron"], mac_dinh: "mem", kieu: "nut" },
    mat: { ten: "Mật độ", gia_tri: ["chen", "vua", "thoang"], mac_dinh: "vua", kieu: "nut" },
    chu: { ten: "Chữ", gia_tri: ["khong", "seri", "don"], mac_dinh: "khong", kieu: "nut" }
  };

  var MAU_O = {
    "xanh-duong": "#0284c7", tim: "#7c3aed", "xanh-la": "#059669",
    vang: "#f59e0b", hong: "#e11d48", xam: "#334155"
  };

  /* ── 2. Kho khối ───────────────────────────────────────────────────────
     Mỗi khối là một `<section>` độc lập, tự chịu bề ngang (mx-auto max-w-*), nên xếp khối
     nào lên khối nào cũng không vỡ. Không khối nào nạp ảnh từ mạng: ảnh thật là placeholder
     bằng gradient + chữ, bàn dựng phải chạy được khi mở bằng file://. */
  var KHOI = [
    {
      key: "navbar", nhom: "Điều hướng", ten: "Thanh điều hướng", mo_ta: "Logo, menu, nút đăng ký",
      html: '<header class="border-b {line}">\n  <nav class="mx-auto flex max-w-6xl items-center justify-between gap-4 {px} {py_sm}">\n    <a href="#" class="flex items-center gap-2 font-bold {tieu_de}">\n      <span class="grid h-8 w-8 place-items-center {round_sm} {a-bg} text-sm text-white">{bg}</span>\n      Sao Mai\n    </a>\n    <ul class="hidden items-center gap-6 text-sm md:flex {muted}">\n      <li><a href="#" class="hover:{a_tx}">Tính năng</a></li>\n      <li><a href="#" class="hover:{a_tx}">Bảng giá</a></li>\n      <li><a href="#" class="hover:{a_tx}">Tài liệu</a></li>\n    </ul>\n    <div class="flex items-center gap-2">\n      <a href="#" class="hidden text-sm {muted} hover:underline sm:block">Đăng nhập</a>\n      <a href="#" class="{round_sm} {a-bg} {a_bg_h} px-3.5 py-2 text-sm font-semibold text-white transition-colors">Dùng thử</a>\n    </div>\n  </nav>\n</header>'
    },
    {
      key: "breadcrumb", nhom: "Điều hướng", ten: "Đường dẫn", mo_ta: "Breadcrumb có phân cách",
      html: '<nav aria-label="Breadcrumb" class="border-b {line} {soft}">\n  <ol class="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5 px-4 py-3 text-sm {muted}">\n    <li><a href="#" class="hover:{a_tx}">Trang chủ</a></li>\n    <li aria-hidden="true">/</li>\n    <li><a href="#" class="hover:{a_tx}">Sản phẩm</a></li>\n    <li aria-hidden="true">/</li>\n    <li aria-current="page" class="font-medium text-{ink}">Bảng giá</li>\n  </ol>\n</nav>'
    },
    {
      key: "hero-standard", nhom: "Hero", ten: "Hero tiêu chuẩn", mo_ta: "Tiêu đề lớn, hai nút, một dòng phụ",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-3xl px-4 text-center">\n    <span class="inline-flex items-center gap-2 {round_full} {a-soft} {a-softtx} px-3 py-1 text-xs font-semibold uppercase tracking-wide">\n      <span class="h-1.5 w-1.5 rounded-full {a-bg}"></span> Phiên bản mới\n    </span>\n    <h1 class="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl {tieu_de}">Bàn làm việc gọn cho đội nhỏ</h1>\n    <p class="mx-auto mt-4 max-w-xl text-lg {muted}">Gom việc, tài liệu và hội thoại về một nơi. Không phải học thêm một công cụ nữa.</p>\n    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">\n      <a href="#" class="{round} {a-bg} {a_bg_h} px-5 py-3 font-semibold text-white shadow-sm transition-colors">Bắt đầu miễn phí</a>\n      <a href="#" class="{round} border {bd} px-5 py-3 font-semibold {muted} hover:{soft} transition-colors">Xem demo</a>\n    </div>\n    <p class="mt-4 text-xs {muted}">Không cần thẻ tín dụng · Huỷ bất cứ lúc nào</p>\n  </div>\n</section>'
    },
    {
      key: "hero-split", nhom: "Hero", ten: "Hero hai cột", mo_ta: "Chữ bên trái, thẻ nội dung bên phải",
      html: '<section class="{py}">\n  <div class="mx-auto grid max-w-6xl items-center gap-{gap} px-4 lg:grid-cols-2">\n    <div>\n      <p class="text-sm font-semibold uppercase tracking-widest {a-tx}">Từ ý tưởng đến bản chạy</p>\n      <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl {tieu_de}">Viết ít mô tả, nhận nhiều kết quả</h2>\n      <p class="mt-4 text-base {muted}">Bộ công cụ đọc chính thiết kế của bạn và sinh ra giao diện đồng nhất, thay vì một mẩu code cô lập.</p>\n      <ul class="mt-6 grid gap-3 text-sm">\n        <li class="flex gap-2"><span aria-hidden="true" class="mt-0.5 {a-tx}">✓</span> Thiết kế đồng nhất trên mọi trang</li>\n        <li class="flex gap-2"><span aria-hidden="true" class="mt-0.5 {a-tx}">✓</span> Không dependency thừa</li>\n        <li class="flex gap-2"><span aria-hidden="true" class="mt-0.5 {a-tx}">✓</span> Xuất HTML sạch, dán vào đâu cũng chạy</li>\n      </ul>\n      <a href="#" class="mt-7 inline-block {round} {a-bg} {a_bg_h} px-5 py-3 font-semibold text-white transition-colors">Dùng thử 14 ngày</a>\n    </div>\n    <div class="{card} {round} {pad} shadow-sm">\n      <div class="flex items-center gap-2 border-b {line} pb-3">\n        <span class="h-2.5 w-2.5 rounded-full bg-rose-400"></span>\n        <span class="h-2.5 w-2.5 rounded-full bg-amber-400"></span>\n        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>\n        <span class="ms-auto text-xs {muted}">trang-chu.html</span>\n      </div>\n      <pre class="mt-3 overflow-x-auto text-xs leading-relaxed {muted}"><code>&lt;section class="grid gap-6 md:grid-cols-3"&gt;\n  &lt;article class="rounded-xl p-6 ring-1"&gt;\n    &lt;h3&gt;Nhanh&lt;/h3&gt;\n  &lt;/article&gt;\n&lt;/section&gt;</code></pre>\n      <div class="mt-4 grid grid-cols-3 gap-2">\n        <div class="h-12 {round_sm} {a-soft}"></div>\n        <div class="h-12 {round_sm} {doi}"></div>\n        <div class="h-12 {round_sm} {a-bg}"></div>\n      </div>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "hero-gradient", nhom: "Hero", ten: "Hero dải màu", mo_ta: "Nền gradient + chữ trắng",
      html: '<section class="bg-linear-to-br {a-from} {a-to}">\n  <div class="mx-auto max-w-6xl px-4 py-20 text-center text-white">\n    <h2 class="text-3xl font-extrabold tracking-tight sm:text-4xl {tieu_de}">Nền gradient mà chữ vẫn đọc được</h2>\n    <p class="mx-auto mt-4 max-w-2xl text-base text-white/85">Độ tương phản đến từ lớp phủ, không từ độ đậm của màu. Thêm `bg-black/25` là đủ cho chữ trắng trên mọi dải.</p>\n    <div class="mt-8 flex flex-wrap justify-center gap-3">\n      <a href="#" class="{round} bg-white px-5 py-3 font-semibold text-slate-900 shadow-sm">Nhận báo giá</a>\n      <a href="#" class="{round} border border-white/40 px-5 py-3 font-semibold text-white hover:bg-white/10">Tìm hiểu thêm</a>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "stats", nhom: "Hero", ten: "Bảng số liệu", mo_ta: "Bốn chỉ số, kẻ vạch",
      html: '<section class="border-y {line} {soft}">\n  <dl class="mx-auto grid max-w-6xl grid-cols-2 gap-{gap} px-4 py-10 sm:grid-cols-4">\n    <div class="text-center">\n      <dt class="text-xs uppercase tracking-widest {muted}">Người dùng</dt>\n      <dd class="mt-1 text-3xl font-extrabold tabular-nums {a-tx}">12.480</dd>\n    </div>\n    <div class="text-center">\n      <dt class="text-xs uppercase tracking-widest {muted}">Tốc độ tải</dt>\n      <dd class="mt-1 text-3xl font-extrabold tabular-nums">0,9 s</dd>\n    </div>\n    <div class="text-center">\n      <dt class="text-xs uppercase tracking-widest {muted}">Quốc gia</dt>\n      <dd class="mt-1 text-3xl font-extrabold tabular-nums">34</dd>\n    </div>\n    <div class="text-center">\n      <dt class="text-xs uppercase tracking-widest {muted}">Hài lòng</dt>\n      <dd class="mt-1 text-3xl font-extrabold tabular-nums">97%</dd>\n    </div>\n  </dl>\n</section>'
    },
    {
      key: "features-3", nhom: "Nội dung", ten: "Ba tính năng", mo_ta: "Lưới thẻ icon, tự xếp trên mobile",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-6xl px-4">\n    <div class="max-w-2xl">\n      <h2 class="text-2xl font-bold tracking-tight sm:text-3xl {tieu_de}">Ba việc hay bị chậm</h2>\n      <p class="mt-2 {muted}">Mỗi thẻ một vấn đề, không viết chung một đoạn dài.</p>\n    </div>\n    <div class="mt-8 grid gap-{gap} sm:grid-cols-2 lg:grid-cols-3">\n      <article class="{card} {round} {pad} transition-shadow hover:shadow-md">\n        <span class="grid h-10 w-10 place-items-center {round_sm} {a-soft} {a-softtx} text-lg font-bold">1</span>\n        <h3 class="mt-4 font-semibold">Đổi màu toàn dự án</h3>\n        <p class="mt-1.5 text-sm {muted}">Một biến trong `@theme` thay mười tệp CSS thủ công.</p>\n      </article>\n      <article class="{card} {round} {pad} transition-shadow hover:shadow-md">\n        <span class="grid h-10 w-10 place-items-center {round_sm} {a-soft} {a-softtx} text-lg font-bold">2</span>\n        <h3 class="mt-4 font-semibold">Responsive không đếm breakpoint</h3>\n        <p class="mt-1.5 text-sm {muted}">Lưới tự co bằng `auto-fit`, ít lớp `md:` hơn.</p>\n      </article>\n      <article class="{card} {round} {pad} transition-shadow hover:shadow-md">\n        <span class="grid h-10 w-10 place-items-center {round_sm} {a-soft} {a-softtx} text-lg font-bold">3</span>\n        <h3 class="mt-4 font-semibold">Bản dựng nhẹ</h3>\n        <p class="mt-1.5 text-sm {muted}">Chỉ lớp bạn dùng đi vào CSS cuối, không cần tree-shaking thêm.</p>\n      </article>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "card-grid", nhom: "Nội dung", ten: "Lưới bài viết", mo_ta: "Thẻ ảnh gradient + nhãn + ngày",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-6xl px-4">\n    <div class="flex flex-wrap items-end justify-between gap-3">\n      <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Bài mới nhất</h2>\n      <a href="#" class="text-sm font-semibold {a-tx} hover:underline">Xem tất cả →</a>\n    </div>\n    <div class="mt-6 grid gap-{gap} sm:grid-cols-2 lg:grid-cols-3">\n      <article class="group overflow-hidden {card} {round} transition-transform hover:-translate-y-0.5">\n        <div class="h-40 bg-linear-to-br {a-from} {a-to}"></div>\n        <div class="{pad_sm}">\n          <span class="{round_full} {a-soft} {a-softtx} px-2 py-0.5 text-xs font-semibold">Kỹ thuật</span>\n          <h3 class="mt-2 font-semibold group-hover:{a_tx}">Vì sao `grid-cols-3` không đủ</h3>\n          <p class="mt-1 text-sm {muted}">Ba cột đều nhau phá nát bố cục khi một thẻ có tiêu đề dài.</p>\n        </div>\n      </article>\n      <article class="group overflow-hidden {card} {round} transition-transform hover:-translate-y-0.5">\n        <div class="h-40 bg-linear-to-br from-slate-500 to-slate-800"></div>\n        <div class="{pad_sm}">\n          <span class="{round_full} {doi} {muted} px-2 py-0.5 text-xs font-semibold">Vận hành</span>\n          <h3 class="mt-2 font-semibold group-hover:{a_tx}">Đo CSS thật, không đọc docs</h3>\n          <p class="mt-1 text-sm {muted}">Biên dịch bằng CLI rồi so selector: hết đoán.</p>\n        </div>\n      </article>\n      <article class="group overflow-hidden {card} {round} transition-transform hover:-translate-y-0.5">\n        <div class="h-40 bg-linear-to-br {a-to} {a-from}"></div>\n        <div class="{pad_sm}">\n          <span class="{round_full} {a-soft} {a-softtx} px-2 py-0.5 text-xs font-semibold">Thiết kế</span>\n          <h3 class="mt-2 font-semibold group-hover:{a_tx}">khoảng trắng là một lớp</h3>\n          <p class="mt-1 text-sm {muted}">`gap` và `py` quyết định cảm giác đắt hay rẻ của trang.</p>\n        </div>\n      </article>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "pricing", nhom: "Nội dung", ten: "Bảng giá", mo_ta: "Ba gói, gói giữa nổi bật",
      html: '<section class="{py} {soft}">\n  <div class="mx-auto max-w-6xl px-4">\n    <h2 class="text-center text-2xl font-bold tracking-tight sm:text-3xl {tieu_de}">Chọn gói theo số người, không theo tính năng</h2>\n    <div class="mt-10 grid items-start gap-{gap} lg:grid-cols-3">\n      <div class="{card} {round} {pad}">\n        <h3 class="font-semibold">Cá nhân</h3>\n        <p class="mt-1 text-sm {muted}">Cho một người, một dự án.</p>\n        <p class="mt-4 text-3xl font-extrabold">0₫<span class="text-sm font-normal {muted}">/tháng</span></p>\n        <a href="#" class="mt-5 block text-center {round} border {bd} py-2.5 text-sm font-semibold hover:{soft} transition-colors">Dùng miễn phí</a>\n        <ul class="mt-5 grid gap-2 text-sm {muted}">\n          <li>✓ 3 trang dựng sẵn</li>\n          <li>✓ Xuất HTML</li>\n        </ul>\n      </div>\n      <div class="relative {a-bg} text-white {round} {pad} shadow-lg">\n        <span class="absolute end-4 top-4 {round_full} bg-white/20 px-2 py-0.5 text-xs font-semibold">Được chọn nhiều</span>\n        <h3 class="font-semibold">Đội</h3>\n        <p class="mt-1 text-sm text-white/80">Đến 20 người, có phân quyền.</p>\n        <p class="mt-4 text-3xl font-extrabold">290.000₫<span class="text-sm font-normal text-white/80">/tháng</span></p>\n        <a href="#" class="mt-5 block text-center {round} bg-white py-2.5 text-sm font-bold text-slate-900">Bắt đầu dùng thử</a>\n        <ul class="mt-5 grid gap-2 text-sm text-white/90">\n          <li>✓ Không giới hạn trang</li>\n          <li>✓ Thư viện khối chung</li>\n          <li>✓ Hỗ trợ trong 4 giờ</li>\n        </ul>\n      </div>\n      <div class="{card} {round} {pad}">\n        <h3 class="font-semibold">Doanh nghiệp</h3>\n        <p class="mt-1 text-sm {muted}">RIêng, có hợp đồng.</p>\n        <p class="mt-4 text-3xl font-extrabold">Liên hệ</p>\n        <a href="#" class="mt-5 block text-center {round} border {bd} py-2.5 text-sm font-semibold hover:{soft} transition-colors">Nhận báo giá</a>\n        <ul class="mt-5 grid gap-2 text-sm {muted}">\n          <li>✓ Đăng nhập một lần</li>\n          <li>✓ Nhật ký truy cập</li>\n        </ul>\n      </div>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "cta-band", nhom: "Nội dung", ten: "Dải kêu gọi", mo_ta: "Khối đậm một hàng, chữ + nút",
      html: '<section class="mx-auto max-w-6xl px-4 py-12">\n  <div class="flex flex-col items-start justify-between gap-6 {a-bg} {round} {pad} text-white sm:flex-row sm:items-center">\n    <div>\n      <h2 class="text-xl font-bold {tieu_de}">Còn một trang chưa xong?</h2>\n      <p class="mt-1 text-sm text-white/85">Thả khối vào sân khấu, đổi núm điều khiển, chép HTML. Ba bước, không dòng lệnh.</p>\n    </div>\n    <a href="#" class="shrink-0 {round} bg-white px-5 py-3 font-semibold text-slate-900">Dựng ngay</a>\n  </div>\n</section>'
    },
    {
      key: "testimonials", nhom: "Nội dung", ten: "Trích dẫn", mo_ta: "Hai thẻ dẫn chứng + avatar chữ",
      html: '<section class="{py} {soft}">\n  <div class="mx-auto max-w-6xl px-4">\n    <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Người dùng nói gì</h2>\n    <div class="mt-6 grid gap-{gap} md:grid-cols-2">\n      <figure class="{card} {round} {pad}">\n        <blockquote class="text-base leading-relaxed">“Trước đây mỗi lần đổi màu thương hiệu là sửa bốn mươi tệp. Giờ sửa một biến.”</blockquote>\n        <figcaption class="mt-4 flex items-center gap-3">\n          <span aria-hidden="true" class="grid h-10 w-10 place-items-center {round_full} {a-soft} {a-softtx} font-bold">LH</span>\n          <span class="text-sm"><strong class="block">Lê Hoài</strong><span class="{muted}">Trưởng nhóm thiết kế</span></span>\n        </figcaption>\n      </figure>\n      <figure class="{card} {round} {pad}">\n        <blockquote class="text-base leading-relaxed">“Học viên nộp bài bằng chính trang họ dựng ở đây, nên lỗi bố cục thấy ngay thay vì chấm bằng lời.”</blockquote>\n        <figcaption class="mt-4 flex items-center gap-3">\n          <span aria-hidden="true" class="grid h-10 w-10 place-items-center {round_full} {doi} font-bold">NT</span>\n          <span class="text-sm"><strong class="block">Nguyễn Thị Ninh</strong><span class="{muted}">Giảng viên</span></span>\n        </figcaption>\n      </figure>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "team", nhom: "Nội dung", ten: "Đội ngũ", mo_ta: "Lưới avatar, tên, vai trò, liên kết",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-6xl px-4">\n    <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Bốn người, một bàn</h2>\n    <ul class="mt-8 grid grid-cols-2 gap-{gap} sm:grid-cols-4">\n      <li class="text-center">\n        <span class="mx-auto grid h-20 w-20 place-items-center {round_full} bg-linear-to-br {a-from} {a-to} text-xl font-bold text-white">MQ</span>\n        <strong class="mt-3 block text-sm">Mai Quang</strong>\n        <span class="text-xs {muted}">Kỹ thuật</span>\n      </li>\n      <li class="text-center">\n        <span class="mx-auto grid h-20 w-20 place-items-center {round_full} {doi} text-xl font-bold">TD</span>\n        <strong class="mt-3 block text-sm">Thu Dung</strong>\n        <span class="text-xs {muted}">Thiết kế</span>\n      </li>\n      <li class="text-center">\n        <span class="mx-auto grid h-20 w-20 place-items-center {round_full} bg-linear-to-br {a-to} {a-from} text-xl font-bold text-white">PK</span>\n        <strong class="mt-3 block text-sm">Phong Khôi</strong>\n        <span class="text-xs {muted}">Nội dung</span>\n      </li>\n      <li class="text-center">\n        <span class="mx-auto grid h-20 w-20 place-items-center {round_full} {doi} text-xl font-bold">AV</span>\n        <strong class="mt-3 block text-sm">Anh Vũ</strong>\n        <span class="text-xs {muted}">Vận hành</span>\n      </li>\n    </ul>\n  </div>\n</section>'
    },
    {
      key: "logo-strip", nhom: "Nội dung", ten: "Dải đối tác", mo_ta: "Chữ mờ, hover rõ",
      html: '<section class="border-y {line} py-8">\n  <p class="text-center text-xs uppercase tracking-widest {a-tx}">Đang dùng bởi</p>\n  <ul class="mx-auto mt-4 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-lg font-bold opacity-60">\n    <li class="transition-opacity hover:opacity-100">Hoà Bình</li>\n    <li class="transition-opacity hover:opacity-100">FPT</li>\n    <li class="transition-opacity hover:opacity-100">Viettel</li>\n    <li class="transition-opacity hover:opacity-100">TH True</li>\n    <li class="transition-opacity hover:opacity-100">MoMo</li>\n  </ul>\n</section>'
    },
    {
      key: "gallery", nhom: "Nội dung", ten: "Thư viện ảnh", mo_ta: "Lưới ô vuông không vỡ tỉ lệ",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-6xl px-4">\n    <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Ảnh không làm vỡ lưới</h2>\n    <p class="mt-1 text-sm {muted}">`aspect-square` + `object-cover` giữ mọi ô vuông kể cả khi ảnh dọc.</p>\n    <div class="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-br {a-from} {a-to}"></div>\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-tr from-slate-400 to-slate-700"></div>\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-br {a-to} {a-from}"></div>\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-t {a-from} {a-to}"></div>\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-r from-rose-400 to-amber-300"></div>\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-br from-emerald-400 to-sky-500"></div>\n      <div class="aspect-square overflow-hidden {round_sm} bg-linear-to-bl {a-from} {a-to}"></div>\n      <div class="grid aspect-square place-items-center {round_sm} {soft} text-sm {muted}">+12</div>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "faq", nhom: "Nội dung", ten: "Hỏi đáp", mo_ta: "details/summary, không một dòng JS",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-3xl px-4">\n    <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Câu hỏi thường gặp</h2>\n    <div class="mt-6 grid gap-3">\n      <details class="group {card} {round} {pad_sm}" open>\n        <summary class="flex cursor-pointer items-center justify-between gap-4 font-medium list-none">Dựng xong có giữ được mã không?<span aria-hidden="true" class="text-xl transition-transform group-open:rotate-45 {a-tx}">+</span></summary>\n        <p class="mt-3 text-sm {muted}">Có. Khối "Mã nguồn trang đang dựng" in ra HTML thuần, dán vào dự án Vite hoặc Laravel đều chạy.</p>\n      </details>\n      <details class="group {card} {round} {pad_sm}">\n        <summary class="flex cursor-pointer items-center justify-between gap-4 font-medium list-none">Có cần mạng để mở không?<span aria-hidden="true" class="text-xl transition-transform group-open:rotate-45 {a-tx}">+</span></summary>\n        <p class="mt-3 text-sm {muted}">Không. Toàn bộ sổ tay và bàn dựng nằm trong tệp tĩnh trên máy.</p>\n      </details>\n      <details class="group {card} {round} {pad_sm}">\n        <summary class="flex cursor-pointer items-center justify-between gap-4 font-medium list-none">Lớp Tailwind nào cũng có thật?<span aria-hidden="true" class="text-xl transition-transform group-open:rotate-45 {a-tx}">+</span></summary>\n        <p class="mt-3 text-sm {muted}">Mỗi tên lớp đều đi qua cổng biên dịch thật của v4.3.5 trước khi vào trang.</p>\n      </details>\n    </div>\n  </div>\n</section>'
    },
    {
      key: "timeline", nhom: "Nội dung", ten: "Mốc thời gian", mo_ta: "Đường dọc, các mốc",
      html: '<section class="{py}">\n  <div class="mx-auto max-w-3xl px-4">\n    <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Ba tuần để có bản chạy</h2>\n    <ol class="mt-8 ms-2 border-s-2 {line} ps-6">\n      <li class="relative pb-8">\n        <span class="absolute -start-[31px] top-0 grid h-6 w-6 place-items-center {round_full} {a-bg} text-xs font-bold text-white">1</span>\n        <h3 class="font-semibold">Tuần 1 · Nền móng</h3>\n        <p class="mt-1 text-sm {muted}">Cấu trúc trang, lưới, khoảng cách. Chưa đụng tới màu.</p>\n      </li>\n      <li class="relative pb-8">\n        <span class="absolute -start-[31px] top-0 grid h-6 w-6 place-items-center {round_full} {a-bg} text-xs font-bold text-white">2</span>\n        <h3 class="font-semibold">Tuần 2 · Thành phần</h3>\n        <p class="mt-1 text-sm {muted}">Nút, thẻ, biểu mẫu, trạng thái hover/focus.</p>\n      </li>\n      <li class="relative">\n        <span class="absolute -start-[31px] top-0 grid h-6 w-6 place-items-center {round_full} {doi} text-xs font-bold">3</span>\n        <h3 class="font-semibold">Tuần 3 · Nghiệm thu</h3>\n        <p class="mt-1 text-sm {muted}">Đo CSS sinh ra, soi tương phản, cắt lớp thừa.</p>\n      </li>\n    </ol>\n  </div>\n</section>'
    },
    {
      key: "contact-form", nhom: "Biểu mẫu", ten: "Form liên hệ", mo_ta: "Nhãn, ô nhập có focus ring",
      html: '<section class="{py} {soft}">\n  <div class="mx-auto grid max-w-5xl gap-{gap} px-4 lg:grid-cols-2">\n    <div>\n      <h2 class="text-2xl font-bold tracking-tight {tieu_de}">Để lại lời nhắn</h2>\n      <p class="mt-2 text-sm {muted}">Không có bước nhảy nào của form mà thiếu `focus-visible:ring`. Bàn phím không nhìn thấy outline mặc định của bạn.</p>\n      <dl class="mt-6 grid gap-3 text-sm">\n        <div class="flex gap-3"><dt class="w-24 shrink-0 {muted}">Email</dt><dd class="font-medium">xinchao@saomai.vn</dd></div>\n        <div class="flex gap-3"><dt class="w-24 shrink-0 {muted}">Điện thoại</dt><dd class="font-medium">024 000 0000</dd></div>\n      </dl>\n    </div>\n    <form class="{card} {round} {pad}" novalidate>\n      <label class="block text-sm font-medium">Họ và tên <span aria-hidden="true" class="text-rose-500">*</span>\n        <input class="mt-1.5 w-full {round_sm} border {bd} bg-transparent px-3 py-2.5 text-sm outline-none transition focus-visible:ring-2 {a-ring}" placeholder="Nguyễn Văn A" required>\n      </label>\n      <label class="mt-4 block text-sm font-medium">Email\n        <input type="email" class="mt-1.5 w-full {round_sm} border {bd} bg-transparent px-3 py-2.5 text-sm outline-none transition focus-visible:ring-2 {a-ring}" placeholder="ban@congty.vn">\n      </label>\n      <label class="mt-4 block text-sm font-medium">Nội dung\n        <textarea rows="4" class="mt-1.5 w-full resize-none {round_sm} border {bd} bg-transparent px-3 py-2.5 text-sm outline-none transition focus-visible:ring-2 {a-ring}" placeholder="Bạn cần giúp gì?"></textarea>\n      </label>\n      <button type="submit" class="mt-5 w-full {round} {a-bg} {a_bg_h} py-2.5 font-semibold text-white transition-colors">Gửi</button>\n    </form>\n  </div>\n</section>'
    },
    {
      key: "newsletter", nhom: "Biểu mẫu", ten: "Đăng ký nhận tin", mo_ta: "Input + nút dính liền",
      html: '<section class="mx-auto max-w-6xl px-4 py-12">\n  <div class="{soft} {round} {pad} text-center">\n    <h2 class="text-xl font-bold {tieu_de}">Mỗi tuần một mẩu Tailwind</h2>\n    <p class="mx-auto mt-1.5 max-w-md text-sm {muted}">Ngắn, có CSS biên dịch thật kèm theo.</p>\n    <form class="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row">\n      <label class="sr-only" for="st-mail">Email của bạn</label>\n      <input id="st-mail" type="email" placeholder="ban@congty.vn" class="w-full flex-1 {round} border {bd} bg-transparent px-4 py-2.5 text-sm outline-none focus-visible:ring-2 {a-ring}">\n      <button type="submit" class="{round} {a-bg} {a_bg_h} px-5 py-2.5 text-sm font-semibold text-white transition-colors">Nhận tin</button>\n    </form>\n  </div>\n</section>'
    },
    {
      key: "login-card", nhom: "Biểu mẫu", ten: "Thẻ đăng nhập", mo_ta: "Giữa màn hình, có phân cách 'hoặc'",
      html: '<section class="grid min-h-[26rem] place-items-center {soft} px-4 py-12">\n  <form class="w-full max-w-sm {card} {round} {pad} shadow-sm">\n    <span class="grid h-10 w-10 place-items-center {round_sm} {a-bg} font-bold text-white">S</span>\n    <h2 class="mt-4 text-lg font-bold {tieu_de}">Đăng nhập</h2>\n    <p class="mt-1 text-sm {muted}">Trang dựng của bạn vẫn còn nguyên.</p>\n    <label class="mt-5 block text-sm font-medium">Email\n      <input type="email" class="mt-1.5 w-full {round_sm} border {bd} bg-transparent px-3 py-2.5 text-sm outline-none focus-visible:ring-2 {a-ring}">\n    </label>\n    <label class="mt-3 block text-sm font-medium">Mật khẩu\n      <input type="password" class="mt-1.5 w-full {round_sm} border {bd} bg-transparent px-3 py-2.5 text-sm outline-none focus-visible:ring-2 {a-ring}">\n    </label>\n    <label class="mt-3 flex items-center gap-2 text-sm {muted}">\n      <input type="checkbox" class="h-4 w-4 rounded border {bd} {a-accent}">\n      Nhớ tôi\n    </label>\n    <button type="submit" class="mt-5 w-full {round} {a-bg} {a_bg_h} py-2.5 font-semibold text-white transition-colors">Vào bàn dựng</button>\n    <div class="my-4 flex items-center gap-3 text-xs {muted}">\n      <span class="h-px flex-1 {doi}"></span>hoặc<span class="h-px flex-1 {doi}"></span>\n    </div>\n    <a href="#" class="block text-center text-sm font-medium {a-tx} hover:underline">Dùng tài khoản trường</a>\n  </form>\n</section>'
    },
    {
      key: "footer", nhom: "Điều hướng", ten: "Kết trang", mo_ta: "Bốn cột liên kết + dòng bản quyền",
      html: '<footer class="border-t {line} {soft}">\n  <div class="mx-auto grid max-w-6xl gap-{gap} px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">\n    <div>\n      <strong class="flex items-center gap-2 {tieu_de}"><span class="grid h-7 w-7 place-items-center {round_sm} {a-bg} text-xs text-white">S</span> Sao Mai</strong>\n      <p class="mt-2 text-sm {muted}">Tài liệu tra cứu cho người học và người dạy.</p>\n    </div>\n    <nav class="text-sm">\n      <h3 class="text-xs uppercase tracking-widest {muted}">Sản phẩm</h3>\n      <ul class="mt-3 grid gap-2">\n        <li><a href="#" class="hover:{a_tx}">Bàn dựng</a></li>\n        <li><a href="#" class="hover:{a_tx}">Thư viện khối</a></li>\n      </ul>\n    </nav>\n    <nav class="text-sm">\n      <h3 class="text-xs uppercase tracking-widest {muted}">Học</h3>\n      <ul class="mt-3 grid gap-2">\n        <li><a href="#" class="hover:{a_tx}">Bắt đầu</a></li>\n        <li><a href="#" class="hover:{a_tx}">Lưới & responsive</a></li>\n      </ul>\n    </nav>\n    <nav class="text-sm">\n      <h3 class="text-xs uppercase tracking-widest {muted}">Liên hệ</h3>\n      <ul class="mt-3 grid gap-2">\n        <li>xinchao@saomai.vn</li>\n        <li>024 000 0000</li>\n      </ul>\n    </nav>\n  </div>\n  <div class="border-t {line} px-4 py-4 text-center text-xs {muted}">© 2026 Sao Mai · Dựng bằng Sổ tay Tailwind CSS v4</div>\n</footer>'
    }
  ];

  var MA_DUNG = {
    "Landing": ["navbar", "hero-standard", "logo-strip", "features-3", "pricing", "cta-band", "footer"],
    "Blog": ["navbar", "hero-split", "card-grid", "newsletter", "footer"],
    "Cửa hàng": ["navbar", "hero-gradient", "gallery", "testimonials", "pricing", "footer"],
    "Hồ sơ": ["navbar", "hero-split", "stats", "timeline", "contact-form", "footer"]
  };

  /* ── 3. Trạng thái ─────────────────────────────────────────────────── */

  /* Mở bằng file://: Chrome giữ nguyên chuỗi `file://` trong location.href còn Firefox thì nội
     suy thành đường dẫn tuyệt đối, nên không được đoán vị trí query — cắt theo dấu hỏi THẬT. */
  var dau_hoi = location.href.indexOf("?") === -1 ? "?" : "&";

  var CHUA = "st-xuong-v1";
  var trang = [];           // danh sách key khối đã chèn, theo đúng thứ tự
  var nut = {};            // trạng thái núm điều khiển
  var chiDinh = -1;        // khối đang được chọn (viền trên sân khấu)
  var nho = null;          // hen giu trang

  for (var k in NUM) if (NUM.hasOwnProperty(k)) nut[k] = NUM[k].mac_dinh;

  function doc_lop() {
    var m = MAU[nut.mau][nut.nen === "toi" ? "toi" : "sang"];
    return {
      "{a-bg}": m.bg, "{a_bg_h}": m.bg_h, "{a-tx}": m.tx, "{a-soft}": m.soft,
      "{a-softtx}": m.softtx, "{a-ring}": m.ring, "{bd}": m.bd, "{a-from}": m.from, "{a-to}": m.to,
      "{line}": NEN[nut.nen].line, "{soft}": NEN[nut.nen].soft, "{card}": NEN[nut.nen].card,
      "{doi}": NEN[nut.nen].doi, "{muted}": NEN[nut.nen].muted, "{page}": NEN[nut.nen].page,
      "{round}": BO[nut.bo].round, "{round_sm}": BO[nut.bo].round_sm, "{round_full}": BO[nut.bo].round_full,
      "{pad}": MAT[nut.mat].pad, "{pad_sm}": MAT[nut.mat].pad_sm, "{gap}": MAT[nut.mat].gap.replace("gap-", ""),
      "{px}": nut.mat === "chen" ? "px-4" : "px-6",
      "{py}": MAT[nut.mat].py, "{py_sm}": nut.mat === "chen" ? "py-3" : "py-4",
      "{font}": CHU[nut.chu].font, "{tieu_de}": CHU[nut.chu].tieu_de,
      "{ink}": nut.nen === "toi" ? "white" : "slate-900",
      "{a_tx}": m.tx,
      "{a-accent}": "accent-" + m.bg.replace("bg-", "").replace(/-\d00$/, "-500"),
      "{bg}": "S"
    };
  }

  function mo_phong(html) {
    var bang = doc_lop();
    return html.replace(/\{([a-z_0-9-]+)\}/g, function (_, token) {
      var gia = bang["{" + token + "}"];
      return gia === undefined ? "" : gia;
    });
  }

  function theo_key(key) {
    for (var i = 0; i < KHOI.length; i++) if (KHOI[i].key === key) return KHOI[i];
    return null;
  }

  function sinh_html() {
    var bang = doc_lop();
    var manh = trang.map(function (key, i) {
      var k = theo_key(key);
      if (!k) return "";
      var noi_dung = mo_phong(k.html);
      // Mỗi khối một mốc để khung xem cuộn tới được khi bấm dòng trong danh sách.
      return noi_dung.replace(/(<(?:header|section|footer|nav)[^>]*?)class="([^"]*)"/, function (_, mo, lop) {
        return mo + 'class="' + lop + " " + (i === chiDinh ? DEN : "") + '" data-st-khoi="' + i + '"';
      });
    }).join("\n\n");
    return '<main class="min-h-screen ' + bang["{page}"] + " " + bang["{font}"] + ' antialiased">\n\n' + manh + "\n\n</main>";
  }

  /* ── 4. Khung xem ──────────────────────────────────────────────────── */

  var daNap = false;
  var caoNoi_dung = 0;
  var kho = 1280;

  /* Mã dựng có lớp cao theo viewport (h-screen, min-h-dvh, h-[100vh]…) thì NỘI DUNG cao đúng bằng
     chiều cao khung, mà khung lại lấy nội dung làm chiều cao → vòng lặp tự tham chiếu: mỗi cú bấm
     núm cộng thêm 32px vô hạn (đo 10-12-2026: 1999 → 2031 → 2063 → …). Trang thật không đổi kích
     thước cửa sổ khi ta sửa code, nên trường hợp ấy khung đứng ở CAO_XEM và trang cuộn bên trong. */
  var MAN_VI = /(?:^|[\s"'])(?:min-)?h-(?:screen|dvh|svh|lvh)(?:[\s"']|$)|-(?:\[[^\]]*vh\])/;
  var CAO_XEM = 860;
  var theo_viewport = false;

  function ve_khung(giu_cuộn) {
    if (!canvas) return;
    var html = sinh_html();
    theo_viewport = MAN_VI.test(html);
    if (ma && document.activeElement !== ma) ma.value = html;
    if (daNap && canvas.contentWindow) {
      try {
        canvas.contentWindow.postMessage({ type: "st-vi-ma", html: html }, "*");
      } catch (e) {
        canvas.src = FRAME + "#" + encodeURIComponent(html);
      }
    } else {
      canvas.src = FRAME + "#" + encodeURIComponent(html);
    }
    ghi_trang();
  }

  window.addEventListener("message", function (e) {
    if (!canvas || !e.source || e.source !== canvas.contentWindow) return;
    var d = e.data || {};
    if (d.type !== "st-vi-xong") return;
    daNap = true;
    if (d.cao) {
      caoNoi_dung = theo_viewport ? CAO_XEM : Math.min(Math.max(d.cao, 320), 1400);
      dinh_co();
    }
  });

  /* `transform: scale()` chỉ vẽ lại, hộp layout của iframe vẫn nguyên — nên vùng cuộn của
     .st-viewport sẽ dài hơn thứ người đọc nhìn thấy. Vì thế hop mang kích thước ĐÃ CO. */
  var ti_le = 1;

  function dinh_co() {
    if (!canvas || !hop) return;
    var tu = hop.parentElement ? hop.parentElement.clientWidth - 29 : 0; // trừ padding .9rem * 2
    ti_le = tu > 0 && tu < kho ? Math.max(tu / kho, 0.25) : 1;
    canvas.style.width = kho + "px";
    canvas.style.transform = ti_le === 1 ? "none" : "scale(" + ti_le + ")";
    var cao = Math.max(caoNoi_dung, 320);
    hop.style.width = Math.round(kho * ti_le) + "px";
    hop.style.height = Math.round(cao * ti_le) + "px";
    canvas.style.height = cao + "px";
    if (o_tile) {
      o_tile.textContent = kho + "px · co còn " + Math.round(ti_le * 100) + "%";
    }
  }

  if (window.ResizeObserver && hop && hop.parentElement) {
    new ResizeObserver(function () { dinh_co(); }).observe(hop.parentElement);
  } else {
    window.addEventListener("resize", dinh_co);
  }

  /* ── 5. Danh sách khối ─────────────────────────────────────────────── */

  function ve_danh_sach() {
    if (!danhSach) return;
    danhSach.innerHTML = "";
    if (!trang.length) {
      var trong = document.createElement("li");
      trong.className = "st-studio__empty";
      trong.textContent = "Chưa có khối nào. Chọn một mẫu dựng sẵn, hoặc bấm khối trong kho bên dưới.";
      danhSach.appendChild(trong);
    }
    trang.forEach(function (key, i) {
      var k = theo_key(key);
      if (!k) return;
      var li = document.createElement("li");
      li.className = "st-studio__lop" + (i === chiDinh ? " is-chon" : "");
      li.setAttribute("draggable", "true");
      li.dataset.index = String(i);
      li.innerHTML =
        '<span class="st-studio__so" aria-hidden="true">' + (i + 1) + "</span>" +
        '<span class="st-studio__ten"><button type="button">' + k.ten + "</button></span>" +
        '<span class="st-studio__hanh">' +
        '<button type="button" data-dich="len" title="Đưa lên trên" aria-label="Đưa ' + k.ten + ' lên trên">↑</button>' +
        '<button type="button" data-dich="xuong" title="Đưa xuống dưới" aria-label="Đưa ' + k.ten + ' xuống dưới">↓</button>' +
        '<button type="button" data-dich="kep" title="Nhân đôi" aria-label="Nhân đôi ' + k.ten + '">⧉</button>' +
        '<button type="button" data-dich="xoa" title="Xoá" aria-label="Xoá ' + k.ten + '">✕</button>' +
        "</span>";
      li.querySelector(".st-studio__ten button").addEventListener("click", function () {
        chiDinh = chiDinh === i ? -1 : i;
        ve_danh_sach();
        ve_khung(true);
        if (chiDinh >= 0) chi_den(i);
      });
      li.querySelectorAll("[data-dich]").forEach(function (b) {
        b.addEventListener("click", function (ev) {
          ev.stopPropagation();
          dich(i, b.getAttribute("data-dich"));
        });
      });
      keo(li, i);
      danhSach.appendChild(li);
    });
    if (demSo) demSo.textContent = trang.length + " khối";
  }

  function dich(i, len) {
    if (len === "len" && i > 0) { dao(i, i - 1); }
    else if (len === "xuong" && i < trang.length - 1) { dao(i, i + 1); }
    else if (len === "kep") { trang.splice(i + 1, 0, trang[i]); chiDinh = i + 1; ve_khung(); }
    else if (len === "xoa") {
        var ten = (theo_key(trang[i]) || {}).ten || "khối";
        trang.splice(i, 1);
        chiDinh = -1;
        ve_khung();
        ve_danh_sach();
        bao("Đã xoá " + ten);
        return;
      }
  }

  function dao(a, b) {
    var t = trang[a];
    trang[a] = trang[b];
    trang[b] = t;
    chiDinh = b;
    ve_khung();
    ve_danh_sach();
  }

  function keo(li, i) {
    li.addEventListener("dragstart", function (ev) {
      ev.dataTransfer.effectAllowed = "move";
      try { ev.dataTransfer.setData("text/plain", String(i)); } catch (e) {}
      li.style.opacity = ".45";
    });
    li.addEventListener("dragend", function () { li.style.opacity = ""; });
    li.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      li.classList.add("is-denh");
    });
    li.addEventListener("dragleave", function () { li.classList.remove("is-denh"); });
    li.addEventListener("drop", function (ev) {
      ev.preventDefault();
      li.classList.remove("is-denh");
      var tu = parseInt((ev.dataTransfer && ev.dataTransfer.getData("text/plain")) || "", 10);
      if (isNaN(tu) || tu === i) return;
      var key = trang.splice(tu, 1)[0];
      trang.splice(i, 0, key);
      chiDinh = i;
      ve_khung();
      ve_danh_sach();
    });
  }

  function chi_den(i) {
    if (canvas && canvas.contentWindow) {
      try { canvas.contentWindow.postMessage({ type: "st-chi-dinh", khoi: i }, "*"); } catch (e) {}
    }
  }

  /* ── 6. Kho khối + mẫu dựng sẵn ────────────────────────────────────── */

  function nhom_hoa() {
    var theo = {};
    KHOI.forEach(function (k) {
      (theo[k.nhom] = theo[k.nhom] || []).push(k);
    });
    return theo;
  }

  function ve_kho() {
    var theo = nhom_hoa();
    o_khoi.innerHTML = "";
    Object.keys(theo).forEach(function (n) {
      var h = document.createElement("p");
      h.className = "st-studio__group";
      h.dataset.nhom = n;
      h.textContent = n;
      o_khoi.appendChild(h);
      theo[n].forEach(function (k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "st-studio__block";
        b.dataset.tim = (k.ten + " " + k.mo_ta + " " + k.key + " " + k.nhom).toLowerCase();
        b.innerHTML = "<strong>" + k.ten + "</strong><span>" + k.mo_ta + "</span>";
        b.addEventListener("click", function () {
          trang.push(k.key);
          chiDinh = trang.length - 1;
          ve_khung();
          ve_danh_sach();
          bao("Đã chèn " + k.ten);
        });
        o_khoi.appendChild(b);
      });
    });
  }

  function ve_mau() {
    if (!o_mau) return;
    o_mau.innerHTML = "";
    Object.keys(MA_DUNG).forEach(function (ten) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "st-studio__preset";
      b.innerHTML = "<strong>Mẫu " + ten + "</strong><span>" + MA_DUNG[ten].length + " khối</span>";
      b.addEventListener("click", function () {
        trang = MA_DUNG[ten].slice();
        chiDinh = -1;
        o_mau.querySelectorAll(".st-studio__preset").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        ve_khung();
        ve_danh_sach();
        bao("Đã dựng mẫu " + ten);
      });
      o_mau.appendChild(b);
    });
  }

  function kh_dau(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  if (loc) {
    loc.addEventListener("input", function () {
      var t = kh_dau(loc.value.trim());
      var thang = o_khoi.querySelectorAll(".st-studio__block");
      var thay = {};
      Array.prototype.forEach.call(thang, function (b) {
        var khop = !t || kh_dau(b.dataset.tim).indexOf(t) !== -1;
        b.hidden = !khop;
        if (khop) thay[b.querySelector("strong").textContent] = 1;
      });
      o_khoi.querySelectorAll(".st-studio__group").forEach(function (h) {
        var co = false;
        var roi = h.nextElementSibling;
        while (roi && !roi.classList.contains("st-studio__group")) {
          if (roi.classList.contains("st-studio__block") && !roi.hidden) { co = true; break; }
          roi = roi.nextElementSibling;
        }
        h.hidden = !co;
      });
      var xuong = o_khoi.querySelector(".st-studio__empty");
      if (!Object.keys(thay).length) {
        if (!xuong) {
          xuong = document.createElement("p");
          xuong.className = "st-studio__empty";
          o_khoi.appendChild(xuong);
        }
        xuong.textContent = "Kho không có khối nào khớp “" + loc.value + "”.";
      } else if (xuong) {
        xuong.remove();
      }
    });
  }

  /* ── 7. Núm điều khiển ─────────────────────────────────────────────── */

  function ve_dieu_khien() {
    if (!o_dieuKhien) return;
    o_dieuKhien.innerHTML = "";
    Object.keys(NUM).forEach(function (ten) {
      var n = NUM[ten];
      var knob = document.createElement("div");
      knob.className = "st-knob";
      var nhan = document.createElement("span");
      nhan.className = "st-knob__ten";
      nhan.textContent = n.ten;
      knob.appendChild(nhan);
      n.gia_tri.forEach(function (gt) {
        if (n.kieu === "o") {
          var o = document.createElement("button");
          o.type = "button";
          o.className = "st-sw" + (nut[ten] === gt ? " is-on" : "");
          o.style.background = MAU_O[gt] || "#888";
          o.title = gt;
          o.setAttribute("aria-label", n.ten + ": " + gt);
          o.addEventListener("click", function () {
            nut[ten] = gt;
            ve_dieu_khien();
            ve_khung();
          });
          knob.appendChild(o);
        } else {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "st-btn" + (nut[ten] === gt ? " is-on" : "");
          b.textContent = gt;
          b.addEventListener("click", function () {
            nut[ten] = gt;
            ve_dieu_khien();
            ve_khung();
          });
          knob.appendChild(b);
        }
      });
      o_dieuKhien.appendChild(knob);
    });
    var danhDau = document.createElement("div");
    danhDau.className = "st-knob";
    danhDau.innerHTML = '<span class="st-knob__ten">Khối</span>';
    var nutDanhDau = document.createElement("button");
    nutDanhDau.type = "button";
    nutDanhDau.className = "st-btn" + (chiDinh >= 0 ? " is-on" : "");
    nutDanhDau.textContent = "Đánh dấu khối đang chọn";
    nutDanhDau.addEventListener("click", function () {
      chiDinh = chiDinh >= 0 ? -1 : 0;
      ve_danh_sach();
      ve_dieu_khien();
      ve_khung(true);
      if (chiDinh >= 0) chi_den(0);
    });
    danhDau.appendChild(nutDanhDau);
    o_dieuKhien.appendChild(danhDau);
  }

  /* Nút "Đưa vào bàn dựng" trên trang thư viện khối. sessionStorage bị chặn khi mở bằng
     file:// trên một số trình duyệt, nên khóa gửi đi nằm ở URL (`?them=`) — luôn chạy. */
  function ve_khoi_thi(o) {
    var theo = nhom_hoa();
    o.innerHTML = "";
    Object.keys(theo).forEach(function (n) {
      theo[n].forEach(function (k) {
        var b = document.createElement("a");
        b.className = "st-btn";
        b.href = "xuong.html?them=" + k.key;
        b.textContent = "Đưa " + k.ten.toLowerCase() + " vào bàn dựng";
        b.title = k.mo_ta;
        o.appendChild(b);
      });
    });
  }

  if (!khung || !o_khoi || !canvas) {
    var o_thi = document.getElementById("st-khoi-thi");
    if (o_thi) ve_khoi_thi(o_thi);
    return; // trang thư viện khối: không có sân khấu nào để dựng
  }

  /* ── 8. Thanh trên + xuất mã ───────────────────────────────────────── */

  if (o_kho) {
    o_kho.querySelectorAll("[data-kho]").forEach(function (b) {
      b.addEventListener("click", function () {
        kho = parseInt(b.getAttribute("data-kho"), 10) || 1280;
        o_kho.querySelectorAll("[data-kho]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        dinh_co();
      });
    });
    var dau = o_kho.querySelector('[data-kho="' + kho + '"]');
    if (dau) dau.classList.add("is-on");
  }

  // Phạm vi chọn lọc phải ghi rõ: khung demo cũng mang [data-act]="copy|reset". Quét trần trên cả
  // trang sẽ cướp nút của khung demo (so-tay.js) và làm nó im lặng không báo gì (đo 10-12-2026).
  // Nút xuất mã lại nằm trong <details class="st-studio__ma"> ở NGOÀI bàn dựng nên gộp hai phạm vi.
  // Tên biến PHẢI khác `nut` (object trạng thái núm ở mục 5): `var` được kéo lên đầu phạm vi IIFE, nên
  // khai báo trùng tên biến mảng DOM ở đây sẽ đè lên trạng thái ngay khi khởi động — mọi lần gọi
  // doc_lop() sau đó đọc MAU[nut.mau] trên một mảng và ném "Cannot read properties of undefined
  // (reading 'sang')" sập cả bàn dựng; núm cũng mất tác dụng vì `nut[t] = gt` ghi lên mảng (đo 10-12-2026).
  var cac_nut = [].slice.call(khung.querySelectorAll("[data-act]")).concat(
    [].slice.call(document.querySelectorAll(".st-studio__ma [data-act]")));
  cac_nut.forEach(function (b) {
    b.addEventListener("click", function () {
      var viec = b.getAttribute("data-act");
      if (viec === "xoa") {
        trang = [];
        chiDinh = -1;
        ve_khung();
        ve_danh_sach();
        bao("Đã gỡ hết khối");
      } else if (viec === "sach") {
        for (var t in NUM) if (NUM.hasOwnProperty(t)) nut[t] = NUM[t].mac_dinh;
        ve_dieu_khien();
        ve_khung();
        bao("Đã trả núm điều khiển về mặc định");
      } else if (viec === "chep") {
        chep(ma ? ma.value : sinh_html(), b, "Đã chép HTML");
      } else if (viec === "chep-cdn") {
        chep(tron_cdn(), b, "Đã chép bản chạy ngay");
      } else if (viec === "tai") {
        tai();
      } else if (viec === "mo") {
        mo_tab();
      }
    });
  });

  function tron_cdn() {
    return '<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Trang dựng từ Sổ tay Tailwind CSS v4</title>\n<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5"></script>\n</head>\n<body>\n' + sinh_html() + "\n</body>\n</html>\n";
  }

  function chep(van, nut, loi) {
    function xong(ok) {
      if (nut) {
        var goc = nut.textContent;
        nut.textContent = ok ? "Đã chép ✓" : "Bôi thủ công";
        nut.classList.add("is-done");
        setTimeout(function () { nut.textContent = goc; nut.classList.remove("is-done"); }, 1600);
      }
      bao(ok ? loi : "Trình duyệt chặn bảng nhớ tạm — bôi khối mã rồi Copy");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(van).then(function () { xong(true); }, function () { xong(thu(van)); });
    } else {
      xong(thu(van));
    }
    function thu(v) {
      if (!ma) return false;
      var an = ma.hasAttribute("readonly");
      ma.removeAttribute("readonly");
      ma.value = v;
      ma.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      if (an) ma.setAttribute("readonly", "");
      return ok;
    }
  }

  function tai() {
    var ten = "trang-dung-tu-so-tay.html";
    try {
      var luu = new Blob([tron_cdn()], { type: "text/html;charset=utf-8" });
      var url = URL.createObjectURL(luu);
      var a = document.createElement("a");
      a.href = url;
      a.download = ten;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      bao("Đang tải " + ten);
    } catch (e) {
      mo_tab();
    }
  }

  function mo_tab() {
    var c = window.open("", "_blank");
    if (!c) {
      bao("Trình duyệt chặn tab mới — hãy dùng nút Tải .html");
      return;
    }
    c.document.open();
    c.document.write(tron_cdn());
    c.document.close();
    bao("Đã mở trang dựng ở tab mới");
  }

  function bao(noi) {
    if (!bao_el) return;
    bao_el.textContent = noi;
    bao_el.classList.add("is-on");
    clearTimeout(bao_hen);
    bao_hen = setTimeout(function () { bao_el.classList.remove("is-on"); }, 1900);
  }
  var bao_hen = null;

  /* ── 9. Ghi nhớ + nhận khối gửi sang ───────────────────────────── */

  function ghi_trang() {
    clearTimeout(nho);
    nho = setTimeout(function () {
      try {
        localStorage.setItem(CHUA, JSON.stringify({ trang: trang, nut: nut, kho: kho }));
        if (ghiNho) ghiNho.textContent = "Đã lưu trên máy này";
      } catch (e) {
        if (ghiNho) ghiNho.textContent = "Máy này không cho lưu (mở file://)";
      }
    }, 500);
  }

  function doc_trang() {
    var du_lieu = null;
    try { du_lieu = JSON.parse(localStorage.getItem(CHUA) || "null"); } catch (e) {}
    if (du_lieu && Array.isArray(du_lieu.trang)) {
      du_lieu.trang.forEach(function (key) { if (theo_key(key)) trang.push(key); });
      for (var t in NUM) {
        if (NUM.hasOwnProperty(t) && du_lieu.nut && du_lieu.nut[t] && NUM[t].gia_tri.indexOf(du_lieu.nut[t]) !== -1) nut[t] = du_lieu.nut[t];
      }
      if (du_lieu.kho) kho = du_lieu.kho;
    } else {
      trang = MA_DUNG["Landing"].slice();
      var dau = o_mau ? o_mau.querySelector(".st-studio__preset") : null;
      if (dau) dau.classList.add("is-on");
    }
    // thư viện khối gửi thẳng sang đây: ?them=hero-split (hoặc nhiều lần, cách nhau bởi dấu phẩy)
    var them = new URLSearchParams(location.href.split(dau_hoi)[1] || "").get("them");
    if (!them) {
      try { them = sessionStorage.getItem("st-gui"); sessionStorage.removeItem("st-gui"); } catch (e) {}
    }
    if (them) {
      them.split(",").forEach(function (key) { if (theo_key(key.trim())) trang.push(key.trim()); });
      chiDinh = trang.length - 1;
      bao("Đã nhận " + them.split(",").length + " khối từ thư viện");
    }
  }

  /* ── 10. Bắt đầu ───────────────────────────────────────────────────── */

  ve_kho();
  ve_mau();
  doc_trang();
  ve_dieu_khien();
  ve_danh_sach();
  ve_khung();
  requestAnimationFrame(dinh_co);
  if (ma) {
    ma.value = sinh_html();
    var chiTiet = ma.closest(".st-studio__ma");
    if (chiTiet) {
      chiTiet.addEventListener("toggle", function () {
        if (chiTiet.open) ma.value = sinh_html();
      });
    }
  }
})();
