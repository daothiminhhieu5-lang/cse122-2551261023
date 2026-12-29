/* Bộ máy mô phỏng: mỗi loại thí nghiệm có tham số, công thức số liệu và hàm vẽ trên canvas 700x360. */
(function () {
  var G = 9.8, W = 700, H = 360;
  function rad(d) { return d * Math.PI / 180; }
  function f(n) { return (Math.round(n * 100) / 100).toLocaleString("vi-VN"); }
  function line(c, x1, y1, x2, y2, color, width) {
    c.strokeStyle = color; c.lineWidth = width || 2;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function text(c, s, x, y) { c.fillStyle = "#111827"; c.font = "15px system-ui"; c.fillText(s, x, y); }

  var TYPES = {
    projectile: {
      name: "Ném xiên",
      params: [["angle", "Góc ném (°)", 0, 85, 1], ["speed", "Vận tốc đầu (m/s)", 5, 40, 1]],
      info: function (p) {
        var a = rad(p.angle), v = p.speed, T = 2 * v * Math.sin(a) / G;
        return [["Thời gian bay (s)", f(T)], ["Tầm xa (m)", f(v * Math.cos(a) * T)], ["Độ cao cực đại (m)", f(Math.pow(v * Math.sin(a), 2) / (2 * G))]];
      },
      draw: function (c, p, t) {
        var a = rad(p.angle), v = p.speed, T = 2 * v * Math.sin(a) / G;
        var k = 3.8; /* 1 m = 3,8 px, giữ cố định để so sánh các lần ném */
        function pos(s) { return [30 + v * Math.cos(a) * s * k, 320 - (v * Math.sin(a) * s - G * s * s / 2) * k]; }
        line(c, 0, 320, W, 320, "#65a30d", 4);
        c.setLineDash([5, 6]);
        for (var s = 0; s < T; s += T / 60) { var q = pos(s), n = pos(Math.min(s + T / 60, T)); line(c, q[0], q[1], n[0], n[1], "#94a3b8"); }
        c.setLineDash([]);
        var now = Math.min(t, T), b = pos(now);
        dot(c, b[0], b[1], 9, "#dc2626");
        text(c, "t = " + f(now) + " s   x = " + f(v * Math.cos(a) * now) + " m", 30, 345);
        return t >= T; /* true = đã xong */
      }
    },
    pendulum: {
      name: "Con lắc đơn",
      params: [["length", "Chiều dài dây (m)", 0.5, 2.5, 0.1], ["amplitude", "Biên độ góc (°)", 5, 40, 1]],
      info: function (p) { var T = 2 * Math.PI * Math.sqrt(p.length / G); return [["Chu kì (s)", f(T)], ["Tần số (Hz)", f(1 / T)]]; },
      draw: function (c, p, t) {
        var theta = rad(p.amplitude) * Math.cos(Math.sqrt(G / p.length) * t), L = p.length * 115;
        var x = 350 + L * Math.sin(theta), y = 30 + L * Math.cos(theta);
        line(c, 260, 30, 440, 30, "#334155", 6); line(c, 350, 30, x, y, "#334155");
        dot(c, x, y, 18, "#7c3aed");
        text(c, "t = " + f(t) + " s   góc lệch = " + f(theta * 180 / Math.PI) + "°", 20, 345);
      }
    },
    circuit: {
      name: "Mạch điện nối tiếp",
      params: [["voltage", "Hiệu điện thế U (V)", 1, 24, 1], ["r1", "Điện trở R1 (Ω)", 1, 20, 1], ["r2", "Điện trở R2 (Ω)", 1, 20, 1]],
      info: function (p) { var I = p.voltage / (p.r1 + p.r2); return [["R tương đương (Ω)", f(p.r1 + p.r2)], ["Dòng điện I (A)", f(I)], ["U1 (V)", f(I * p.r1)], ["U2 (V)", f(I * p.r2)], ["Công suất (W)", f(p.voltage * I)]]; },
      draw: function (c, p, t) {
        var I = p.voltage / (p.r1 + p.r2);
        c.strokeStyle = "#334155"; c.lineWidth = 3; c.strokeRect(120, 80, 460, 200);
        [[210, "R1 = " + p.r1 + " Ω"], [400, "R2 = " + p.r2 + " Ω"]].forEach(function (r) {
          c.fillStyle = "#fde68a"; c.fillRect(r[0], 62, 90, 36); c.strokeRect(r[0], 62, 90, 36); text(c, r[1], r[0] + 8, 85);
        });
        c.fillStyle = "#fff"; c.fillRect(320, 262, 60, 36);
        line(c, 335, 255, 335, 305, "#111827", 3); line(c, 362, 268, 362, 292, "#111827", 7);
        text(c, "U = " + p.voltage + " V", 320, 330);
        /* các chấm xanh chạy quanh mạch, dòng càng lớn chạy càng nhanh */
        var P = 2 * (460 + 200);
        for (var i = 0; i < 16; i++) {
          var d = (i * P / 16 + t * I * 60) % P, x, y;
          if (d < 460) { x = 120 + d; y = 80; } else if (d < 660) { x = 580; y = 80 + d - 460; }
          else if (d < 1120) { x = 580 - (d - 660); y = 280; } else { x = 120; y = 280 - (d - 1120); }
          dot(c, x, y, 5, "#2563eb");
        }
        text(c, "I = " + f(I) + " A", 320, 180);
      }
    },
    refraction: {
      name: "Khúc xạ ánh sáng",
      params: [["incident", "Góc tới i (°)", 0, 85, 1], ["n1", "Chiết suất n1", 1, 2.4, 0.1], ["n2", "Chiết suất n2", 1, 2.4, 0.1]],
      info: function (p) {
        var s = p.n1 * Math.sin(rad(p.incident)) / p.n2;
        return [["Góc khúc xạ r", s > 1 ? "Phản xạ toàn phần" : f(Math.asin(s) * 180 / Math.PI) + "°"], ["Góc phản xạ", p.incident + "°"]];
      },
      draw: function (c, p, t) {
        var i = rad(p.incident), s = p.n1 * Math.sin(i) / p.n2, L = 190;
        c.fillStyle = "#dbeafe"; c.fillRect(0, 180, W, 180);
        line(c, 0, 180, W, 180, "#334155");
        c.setLineDash([6, 6]); line(c, 350, 10, 350, 350, "#64748b"); c.setLineDash([]);
        var x0 = 350 - L * Math.sin(i), y0 = 180 - L * Math.cos(i);
        line(c, x0, y0, 350, 180, "#dc2626", 3);
        line(c, 350, 180, 350 + L * Math.sin(i), y0, "#f59e0b", s > 1 ? 3 : 1);
        if (s <= 1) { var r = Math.asin(s); line(c, 350, 180, 350 + L * Math.sin(r), 180 + L * Math.cos(r), "#2563eb", 3); }
        var k = (t * 0.6) % 1; dot(c, x0 + (350 - x0) * k, y0 + (180 - y0) * k, 6, "#dc2626");
        text(c, "Môi trường 1 (n1 = " + p.n1 + ")", 16, 24); text(c, "Môi trường 2 (n2 = " + p.n2 + ")", 16, 340);
      }
    },
    newton: {
      name: "Định luật II Newton",
      params: [["force", "Lực kéo F (N)", 0, 100, 1], ["mass", "Khối lượng m (kg)", 1, 20, 1], ["friction", "Hệ số ma sát", 0, 0.8, 0.05]],
      info: function (p) {
        var max = p.friction * p.mass * G, fms = Math.min(p.force, max);
        return [["Lực ma sát (N)", f(fms)], ["Hợp lực (N)", f(p.force - fms)], ["Gia tốc (m/s²)", f((p.force - fms) / p.mass)]];
      },
      draw: function (c, p, t) {
        var fms = Math.min(p.force, p.friction * p.mass * G), a = (p.force - fms) / p.mass;
        var s = a * t * t / 2, x = 60 + Math.min(s * 20, 520);
        line(c, 0, 260, W, 260, "#334155", 4);
        c.fillStyle = "#38bdf8"; c.fillRect(x, 200, 80, 60); text(c, p.mass + " kg", x + 18, 235);
        line(c, x + 80, 230, x + 80 + p.force, 230, "#dc2626", 5);
        line(c, x, 250, x - fms, 250, "#f59e0b", 5);
        text(c, "Đỏ: lực kéo, cam: ma sát", 20, 30);
        text(c, "t = " + f(t) + " s   v = " + f(a * t) + " m/s", 20, 340);
        return s * 20 >= 520;
      }
    }
  };

  /* Gắn mô phỏng vào một vùng HTML. Trả về đối tượng để lấy tham số hiện tại. */
  function mount(el, type, initial) {
    var def = TYPES[type];
    if (!def) { el.innerHTML = App.empty("Bài này chưa có mô phỏng."); return null; }
    var p = {};
    def.params.forEach(function (d) { p[d[0]] = initial && initial[d[0]] != null ? Number(initial[d[0]]) : d[2]; });
    el.innerHTML = '<canvas width="700" height="360" role="img" aria-label="Mô phỏng ' + def.name + '"></canvas>' +
      '<div class="actions"><button type="button" class="btn play">▶ Chạy</button><button type="button" class="btn ghost reset">↺ Đặt lại</button></div><div class="sliders"></div><div class="readout" aria-live="polite"></div>';
    var ctx = App.$("canvas", el).getContext("2d"), t = 0, running = false, last = 0, frame;
    var play = App.$(".play", el);
    function paint() { ctx.clearRect(0, 0, W, H); return def.draw(ctx, p, t); }
    function readout() {
      App.$(".readout", el).innerHTML = def.info(p).map(function (i) { return '<div class="stat">' + i[0] + "<strong>" + i[1] + "</strong></div>"; }).join("");
    }
    function stop() { running = false; cancelAnimationFrame(frame); play.textContent = "▶ Chạy"; }
    function tick(now) {
      if (!running) return;
      t += Math.min((now - last) / 1000, 0.05); last = now;
      if (paint()) return stop();
      frame = requestAnimationFrame(tick);
    }
    play.onclick = function () {
      if (running) return stop();
      if (paint()) t = 0;
      running = true; play.textContent = "⏸ Dừng"; last = performance.now(); frame = requestAnimationFrame(tick);
    };
    App.$(".reset", el).onclick = function () { stop(); t = 0; paint(); };
    def.params.forEach(function (d) {
      var label = document.createElement("label");
      label.innerHTML = d[1] + ': <b>' + p[d[0]] + '</b><input type="range" name="' + d[0] + '" min="' + d[2] + '" max="' + d[3] + '" step="' + d[4] + '" value="' + p[d[0]] + '">';
      App.$(".sliders", el).appendChild(label);
      App.$("input", label).oninput = function () {
        p[d[0]] = Number(this.value); App.$("b", label).textContent = this.value;
        stop(); t = 0; paint(); readout();
      };
    });
    paint(); readout();
    return { params: function () { return Object.assign({}, p); }, info: function () { return def.info(p); }, stop: stop };
  }
  window.Sim = { TYPES: TYPES, mount: mount };
})();
