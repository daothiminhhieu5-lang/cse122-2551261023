/* Phá án vật lý: đọc vụ án -> mở đủ manh mối -> tính bằng công thức -> kết luận. */
(function () {
  if (!App.ready) return;
  var $ = App.$, $$ = App.$$, esc = App.esc, key = "physicssim_cases_" + App.user.id, box = $("#cases");

  /* answer: đáp số; tol: sai số cho phép; verdict: các kết luận, right: vị trí kết luận đúng */
  var CASES = [
    { id: "speed", chapter: "Cơ học", title: "Vệt phanh trên đường Láng",
      story: "Một ô tô phanh gấp trước cổng trường. Tài xế khai: \"Tôi chỉ chạy 40 km/h, đúng luật!\"",
      clues: [["🛞 Vệt phanh", "Vệt phanh trên mặt đường dài 25 m, xe dừng hẳn ở cuối vệt."], ["🌤️ Mặt đường", "Đường nhựa khô, hệ số ma sát μ = 0,7."], ["🚸 Biển báo", "Đoạn đường giới hạn 50 km/h. Lấy g = 9,8 m/s²."]],
      question: "Vận tốc của xe lúc bắt đầu phanh là bao nhiêu km/h?", answer: 66.7, tol: 1,
      hint: "Gia tốc hãm a = μ.g, và v² = 2.a.s. Nhớ đổi m/s sang km/h (nhân 3,6).",
      solve: "v = √(2 × 0,7 × 9,8 × 25) ≈ 18,5 m/s ≈ 66,7 km/h.",
      verdict: ["Tài xế nói thật, xe chạy đúng tốc độ", "Tài xế nói dối, xe đã chạy quá tốc độ"], right: 1 },
    { id: "kettle", chapter: "Nhiệt học", title: "Ấm trà một phút",
      story: "Chiếc bánh của cả phòng biến mất. Nam khai: \"Lúc đó tôi chỉ đi 1 phút để đun nước pha trà, từ nước lạnh đến sôi.\"",
      clues: [["🫖 Ấm điện", "Công suất ấm ghi trên đáy: 1500 W, coi như không mất nhiệt."], ["💧 Lượng nước", "Trong ấm có 1 kg nước, nhiệt dung riêng 4200 J/(kg.K)."], ["🌡️ Nhiệt độ", "Nước vòi 25 °C, đun đến 100 °C."]],
      question: "Cần ít nhất bao nhiêu giây để đun sôi ấm nước đó?", answer: 210, tol: 2,
      hint: "Q = m.c.Δt, thời gian t = Q / P.",
      solve: "Q = 1 × 4200 × 75 = 315 000 J, t = 315 000 / 1500 = 210 s.",
      verdict: ["Lời khai hợp lý", "Lời khai sai, không thể đun sôi trong 1 phút"], right: 1 },
    { id: "fuse", chapter: "Điện học", title: "Cả ký túc xá mất điện",
      story: "Cầu chì phòng 302 bị đứt. Chủ phòng khăng khăng: \"Đồ điện nhà tôi bình thường, chắc cầu chì dỏm.\"",
      clues: [["🔌 Ổ cắm", "Hiệu điện thế 220 V, mọi thiết bị mắc song song."], ["🧯 Cầu chì", "Loại 10 A, mới thay tuần trước."], ["📋 Thiết bị đang bật", "Bếp điện 1500 W, ấm đun 1000 W, máy sấy tóc 800 W."]],
      question: "Dòng điện tổng chạy qua cầu chì là bao nhiêu ampe?", answer: 15, tol: 0.2,
      hint: "Cộng công suất các thiết bị rồi dùng I = P / U.",
      solve: "P = 1500 + 1000 + 800 = 3300 W, I = 3300 / 220 = 15 A, lớn hơn 10 A.",
      verdict: ["Do dùng quá tải, cầu chì đứt là đúng", "Do cầu chì bị lỗi"], right: 0 },
    { id: "diver", chapter: "Quang học", title: "Tín hiệu dưới đáy bể",
      story: "Một thợ lặn khai đã chiếu đèn từ dưới bể lên, tia sáng ra khỏi nước và chiếu vào mắt bảo vệ.",
      clues: [["🔦 Hướng đèn", "Camera dưới nước cho thấy tia sáng hợp với pháp tuyến mặt nước góc 60°."], ["💧 Nước", "Chiết suất nước n = 1,33, không khí n = 1."], ["🏊 Mặt nước", "Đêm đó mặt bể phẳng lặng, không có sóng."]],
      question: "Góc giới hạn phản xạ toàn phần từ nước ra không khí là bao nhiêu độ?", answer: 48.8, tol: 0.5,
      hint: "sin(i giới hạn) = n2 / n1.",
      solve: "sin i = 1 / 1,33 ≈ 0,752 nên i ≈ 48,8°. Góc 60° lớn hơn, tia sáng bị phản xạ toàn phần.",
      verdict: ["Thợ lặn nói thật", "Thợ lặn nói dối, ánh sáng không ra khỏi nước được"], right: 1 }
  ];

  function solved() { return App.store(key) || {}; }

  function list() {
    var done = solved();
    box.innerHTML = '<p>Đã phá ' + Object.keys(done).length + "/" + CASES.length + ' vụ án.</p><div class="grid">' + CASES.map(function (c) {
      return '<article class="card"><p class="badge ' + (done[c.id] ? "graded" : "pending") + '">' + (done[c.id] ? "Đã phá án" : "Chưa giải") + "</p><h3>" + esc(c.title) + "</h3><p>" + esc(c.chapter) + '</p><button type="button" class="btn" data-case="' + c.id + '">' + (done[c.id] ? "Xem lại" : "Điều tra") + "</button></article>";
    }).join("") + "</div>";
    $$("[data-case]", box).forEach(function (b) {
      b.onclick = function () { open(CASES.find(function (c) { return c.id === b.dataset.case; })); };
    });
  }

  function open(c) {
    var seen = {}, wrong = 0;
    box.innerHTML = '<p><button type="button" class="btn small ghost" id="back">← Danh sách vụ án</button></p>' +
      '<section class="card"><h2>' + esc(c.title) + '</h2><p class="case-story">' + esc(c.story) + "</p></section>" +
      '<section class="card"><h3>Bước 1: Mở đủ ' + c.clues.length + " manh mối</h3>" + c.clues.map(function (k, i) {
        return '<button type="button" class="chip clue" data-clue="' + i + '" aria-expanded="false">' + esc(k[0]) + " · bấm để xem</button>";
      }).join("") + "</section>" +
      '<form class="card" id="calc" novalidate hidden><h3>Bước 2: Tính toán</h3><p>' + esc(c.question) + '</p><label>Đáp số<input name="answer" inputmode="decimal" autocomplete="off"></label><p class="form-error" role="alert"></p><button class="btn">Kiểm tra</button></form>' +
      '<section class="card" id="verdict" hidden></section>';
    $("#back").onclick = list;
    $$("[data-clue]", box).forEach(function (b) {
      b.onclick = function () {
        var k = c.clues[b.dataset.clue];
        b.textContent = k[0] + ": " + k[1];
        b.setAttribute("aria-expanded", "true");
        seen[b.dataset.clue] = true;
        if (Object.keys(seen).length === c.clues.length) $("#calc").hidden = false;
      };
    });
    var form = $("#calc");
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = form.elements.answer.value.trim().replace(",", "."), error = $(".form-error", form);
      if (v === "" || isNaN(Number(v))) { error.textContent = "Hãy nhập một số."; return; }
      if (Math.abs(Number(v) - c.answer) > c.tol) {
        error.textContent = ++wrong >= 2 ? "Lời giải: " + c.solve + " Hãy nhập lại đáp số." : "Chưa đúng. Gợi ý: " + c.hint;
        return;
      }
      error.textContent = "";
      $("button", form).disabled = true;
      conclude(c);
    };
  }

  function conclude(c) {
    var v = $("#verdict");
    v.hidden = false;
    v.innerHTML = "<h3>Bước 3: Kết luận của thám tử</h3><p>" + esc(c.solve) + '</p><div class="chips">' + c.verdict.map(function (t, i) {
      return '<button type="button" class="chip" data-v="' + i + '">' + esc(t) + "</button>";
    }).join("") + '</div><p role="status" class="result"></p>';
    $$("[data-v]", v).forEach(function (b) {
      b.onclick = function () {
        if (Number(b.dataset.v) !== c.right) { $(".result", v).textContent = "Chưa khớp với số liệu, xem lại kết quả tính nhé."; return; }
        $$("[data-v]", v).forEach(function (x) { x.disabled = true; });
        $(".result", v).innerHTML = '<span class="stamp">PHÁ ÁN THÀNH CÔNG</span>';
        var done = solved(); done[c.id] = true; App.store(key, done);
        App.confetti();
        App.mascot("Thám tử giỏi quá! Vụ án đã được giải.");
      };
    });
    v.scrollIntoView({ block: "nearest" });
  }
  list();
})();
