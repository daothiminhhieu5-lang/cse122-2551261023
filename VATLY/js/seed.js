/* Dữ liệu mẫu ban đầu. Lần đầu mở web, dữ liệu này được chép vào LocalStorage. */
window.SEED = {
  users: [
    { id: 1, name: "Quản trị viên", email: "admin@physicssim.vn", password: "123456", role: "admin", status: "active" },
    { id: 2, name: "Thầy Nguyễn Văn Lý", email: "gv@physicssim.vn", password: "123456", role: "teacher", status: "active" },
    { id: 3, name: "Sinh viên Demo", email: "sv@physicssim.vn", password: "123456", role: "student", status: "active" },
    { id: 4, name: "Trần Thu An", email: "an@physicssim.vn", password: "123456", role: "student", status: "active" },
    { id: 5, name: "Lê Minh Bình", email: "binh@physicssim.vn", password: "123456", role: "student", status: "active" },
    { id: 6, name: "Phạm Gia Chi", email: "chi@physicssim.vn", password: "123456", role: "student", status: "pending" },
    { id: 7, name: "Đỗ Quốc Dũng", email: "dung@physicssim.vn", password: "123456", role: "student", status: "rejected" }
  ],
  courses: [
    { id: 1, title: "Vật lý đại cương 1", semester: "HKI", status: "active", description: "Cơ học và Nhiệt học.", syllabus: "Động học; Định luật Newton; Dao động; Nhiệt động lực học" },
    { id: 2, title: "Vật lý đại cương 2", semester: "HKII", status: "active", description: "Điện, Từ và Quang học.", syllabus: "Điện trường; Mạch điện; Từ trường; Khúc xạ; Giao thoa" },
    { id: 3, title: "Thí nghiệm Vật lý đại cương", semester: "HKII", status: "active", description: "Thực hành đo đạc ảo.", syllabus: "Con lắc đơn; Định luật Ohm; Đo chiết suất" },
    { id: 4, title: "Ôn tập Vật lý hè", semester: "Hè", status: "active", description: "Tổng ôn các chương.", syllabus: "Công thức; Bài tập tổng hợp" },
    { id: 5, title: "Vật lý đại cương (khoá cũ)", semester: "HKI", status: "archived", description: "Đã lưu trữ.", syllabus: "-" }
  ],
  chapters: [
    { id: 1, courseId: 1, title: "Cơ học", order: 1, status: "active" },
    { id: 2, courseId: 1, title: "Nhiệt học", order: 2, status: "active" },
    { id: 3, courseId: 2, title: "Điện học", order: 3, status: "active" },
    { id: 4, courseId: 2, title: "Từ học", order: 4, status: "active" },
    { id: 5, courseId: 2, title: "Quang học và sóng", order: 5, status: "active" }
  ],
  lessons: [
    { id: 1, order: 1, chapterId: 1, title: "Định luật Newton", status: "published", sim: "fbd", content: "Định luật I: vật giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều nếu hợp lực bằng 0.\nĐịnh luật II: F = m.a, gia tốc cùng hướng với hợp lực.\nĐịnh luật III: lực và phản lực cùng phương, ngược chiều, bằng độ lớn, đặt vào hai vật khác nhau." },
    { id: 2, order: 2, chapterId: 1, title: "Chuyển động ném xiên", status: "published", sim: "projectile", content: "Tách chuyển động thành hai phương.\nPhương ngang: x = v0.cos(a).t (đều).\nPhương đứng: y = v0.sin(a).t - g.t²/2 (biến đổi đều).\nTầm xa: L = v0².sin(2a)/g." },
    { id: 3, order: 3, chapterId: 1, title: "Dao động con lắc đơn", status: "published", sim: "pendulum", content: "Với góc lệch nhỏ, con lắc đơn dao động điều hoà.\nChu kì: T = 2π.√(l/g), không phụ thuộc khối lượng." },
    { id: 4, order: 4, chapterId: 3, title: "Định luật Ohm", status: "published", sim: "circuit", content: "Cường độ dòng điện: I = U/R.\nHai điện trở nối tiếp: R = R1 + R2.\nCông suất: P = U.I." },
    { id: 5, order: 5, chapterId: 5, title: "Khúc xạ ánh sáng", status: "published", sim: "refraction", content: "Định luật Snell: n1.sin(i) = n2.sin(r).\nPhản xạ toàn phần xảy ra khi n1 > n2 và i lớn hơn góc giới hạn." },
    { id: 6, order: 6, chapterId: 2, title: "Nguyên lí I nhiệt động lực học", status: "draft", sim: "", content: "ΔU = A + Q." }
  ],
  simulations: [
    { id: 1, lessonId: 2, title: "Chuyển động ném xiên", type: "projectile", params: { angle: 45, speed: 20 }, description: "Đổi góc ném và vận tốc đầu.", status: "active" },
    { id: 2, lessonId: 3, title: "Con lắc đơn", type: "pendulum", params: { length: 1.5, amplitude: 20 }, description: "Đổi chiều dài và biên độ góc.", status: "active" },
    { id: 3, lessonId: 4, title: "Mạch điện nối tiếp", type: "circuit", params: { voltage: 12, r1: 4, r2: 8 }, description: "Đổi hiệu điện thế và điện trở.", status: "active" },
    { id: 4, lessonId: 5, title: "Khúc xạ ánh sáng", type: "refraction", params: { incident: 40, n1: 1, n2: 1.5 }, description: "Đổi góc tới và chiết suất.", status: "active" },
    { id: 5, lessonId: 1, title: "Định luật II Newton", type: "newton", params: { force: 20, mass: 4, friction: 0.1 }, description: "Đổi lực kéo, khối lượng, hệ số ma sát.", status: "active" },
    { id: 6, lessonId: 2, title: "Ném ngang (đang soạn)", type: "projectile", params: { angle: 0, speed: 15 }, description: "Bản nháp.", status: "closed" }
  ],
  questions: [
    { id: 1, chapterId: 1, type: "choice", difficulty: "de", text: "Đơn vị của lực trong hệ SI là gì?", options: ["Jun", "Niutơn", "Oát", "Pascal"], answer: 1, explain: "Lực đo bằng niutơn (N), 1 N = 1 kg.m/s².", status: "active" },
    { id: 2, chapterId: 1, type: "choice", difficulty: "trung_binh", text: "Vật 2 kg chịu hợp lực 10 N. Gia tốc bằng bao nhiêu?", options: ["2 m/s²", "5 m/s²", "8 m/s²", "20 m/s²"], answer: 1, explain: "a = F/m = 10/2 = 5 m/s².", status: "active" },
    { id: 3, chapterId: 1, type: "choice", difficulty: "trung_binh", text: "Bỏ qua sức cản, góc ném cho tầm xa lớn nhất trên mặt ngang là?", options: ["30°", "45°", "60°", "90°"], answer: 1, explain: "L = v0².sin(2a)/g lớn nhất khi 2a = 90°.", status: "active" },
    { id: 4, chapterId: 3, type: "choice", difficulty: "de", text: "Mạch có U = 12 V, R = 4 Ω. Cường độ dòng điện là?", options: ["3 A", "8 A", "16 A", "48 A"], answer: 0, explain: "I = U/R = 12/4 = 3 A.", status: "active" },
    { id: 5, chapterId: 3, type: "choice", difficulty: "trung_binh", text: "R1 = 4 Ω nối tiếp R2 = 8 Ω. Điện trở tương đương là?", options: ["2,67 Ω", "4 Ω", "12 Ω", "32 Ω"], answer: 2, explain: "Nối tiếp: R = R1 + R2 = 12 Ω.", status: "active" },
    { id: 6, chapterId: 5, type: "choice", difficulty: "kho", text: "Phản xạ toàn phần có thể xảy ra khi ánh sáng đi từ?", options: ["Không khí vào nước", "Không khí vào thuỷ tinh", "Thuỷ tinh ra không khí", "Chân không vào nước"], answer: 2, explain: "Cần đi từ môi trường chiết suất lớn sang nhỏ.", status: "active" },
    { id: 7, chapterId: 2, type: "choice", difficulty: "trung_binh", text: "Hệ nhận nhiệt 100 J và sinh công 40 J. Nội năng thay đổi?", options: ["+60 J", "+140 J", "-60 J", "-140 J"], answer: 0, explain: "ΔU = Q + A = 100 - 40 = 60 J.", status: "active" },
    { id: 8, chapterId: 4, type: "choice", difficulty: "de", text: "Đơn vị của cảm ứng từ là?", options: ["Tesla", "Vêbe", "Henry", "Fara"], answer: 0, explain: "Cảm ứng từ B đo bằng tesla (T).", status: "active" }
  ],
  assignments: [
    { id: 1, lessonId: 1, title: "Bài tập định luật Newton", type: "essay", difficulty: "trung_binh", due: "2027-01-03", status: "active", prompt: "Vật 5 kg được kéo trên sàn ngang bằng lực 30 N, hệ số ma sát 0,2, g = 10 m/s². Tính gia tốc.", steps: ["Vẽ 4 lực: trọng lực, phản lực, lực kéo, ma sát.", "Phương đứng: N = m.g = 50 N.", "Lực ma sát: Fms = 0,2 × 50 = 10 N.", "Phương ngang: a = (30 - 10)/5 = 4 m/s²."], answer: 4, unit: "m/s²" },
    { id: 2, lessonId: 2, title: "Bài tập ném xiên", type: "essay", difficulty: "trung_binh", due: "2027-01-03", status: "active", prompt: "Ném vật với v0 = 20 m/s, góc 30°, g = 10 m/s². Tính thời gian bay.", steps: ["v0y = 20 × sin30° = 10 m/s.", "Thời gian bay t = 2.v0y/g = 2 s."], answer: 2, unit: "s" },
    { id: 3, lessonId: 4, title: "Bài tập định luật Ohm", type: "essay", difficulty: "de", due: "2027-01-03", status: "active", prompt: "U = 24 V, R1 = 3 Ω nối tiếp R2 = 5 Ω. Tính I.", steps: ["R = 3 + 5 = 8 Ω.", "I = U/R = 24/8 = 3 A."], answer: 3, unit: "A" },
    { id: 4, lessonId: 3, title: "Bài tập con lắc đơn", type: "essay", difficulty: "kho", due: "2027-01-03", status: "active", prompt: "Con lắc dài 1 m, g = π² m/s². Tính chu kì.", steps: ["T = 2π.√(l/g) = 2π/π = 2 s."], answer: 2, unit: "s" },
    { id: 5, lessonId: 5, title: "Bài tập khúc xạ", type: "essay", difficulty: "kho", due: "2026-12-20", status: "closed", prompt: "Tia sáng từ không khí vào thuỷ tinh n = 1,5 với i = 30°. Tính góc khúc xạ (độ, làm tròn 1 chữ số).", steps: ["sin r = sin30°/1,5 = 0,333.", "r ≈ 19,5°."], answer: 19.5, unit: "độ" }
  ],
  exams: [
    { id: 1, title: "Kiểm tra Cơ học", questionIds: [1, 2, 3], minutes: 10, status: "active" },
    { id: 2, title: "Kiểm tra Điện học", questionIds: [4, 5], minutes: 5, status: "active" },
    { id: 3, title: "Đề tổng hợp", questionIds: [1, 2, 3, 4, 5, 6, 7, 8], minutes: 15, status: "active" },
    { id: 4, title: "Kiểm tra Quang học", questionIds: [6], minutes: 5, status: "active" },
    { id: 5, title: "Đề đã huỷ", questionIds: [7], minutes: 5, status: "cancelled" }
  ],
  submissions: [
    { id: 1, studentId: 3, kind: "assignment", refId: 1, answer: "4", score: 10, status: "graded", feedback: "Làm tốt.", createdAt: "2026-12-20" },
    { id: 2, studentId: 3, kind: "exam", refId: 1, answer: "", score: 6.7, status: "graded", feedback: "", wrong: [2], createdAt: "2026-12-22" },
    { id: 3, studentId: 4, kind: "assignment", refId: 2, answer: "2", score: null, status: "pending", feedback: "", createdAt: "2026-12-26" },
    { id: 4, studentId: 4, kind: "exam", refId: 1, answer: "", score: 3.3, status: "graded", feedback: "", wrong: [2, 3], createdAt: "2026-12-23" },
    { id: 5, studentId: 5, kind: "exam", refId: 2, answer: "", score: 10, status: "graded", feedback: "", wrong: [], createdAt: "2026-12-24" },
    { id: 6, studentId: 5, kind: "assignment", refId: 3, answer: "4", score: null, status: "pending", feedback: "", createdAt: "2026-12-27" }
  ],
  flashcards: [{"id": 1, "lessonId": 1, "front": "Đơn vị của lực là gì?", "back": "Niutơn (N)", "status": "active"}, {"id": 2, "lessonId": 2, "front": "Góc ném nào cho tầm xa lớn nhất (bỏ qua sức cản)?", "back": "45°", "status": "active"}, {"id": 3, "lessonId": 3, "front": "Muốn con lắc dao động chậm hơn thì làm gì?", "back": "Tăng chiều dài dây", "status": "active"}, {"id": 4, "lessonId": 4, "front": "Đơn vị của điện trở là gì?", "back": "Ôm (Ω)", "status": "active"}, {"id": 5, "lessonId": 5, "front": "Chiết suất của không khí xấp xỉ bằng bao nhiêu?", "back": "1", "status": "active"}],
  learned: [ { id: 1, studentId: 3, lessonId: 1 } ],
  results: [],
  notifications: [
    { id: 1, role: "all", title: "Chào mừng đến PhysicsSim", body: "Hãy bắt đầu với thư viện thí nghiệm.", read: false },
    { id: 2, role: "student", title: "Hạn nộp bài", body: "Các bài tập đang mở có hạn ngày 03/01/2027.", read: false },
    { id: 3, role: "teacher", title: "Có bài chờ chấm", body: "Mở Quản lý bài và chấm.", read: false },
    { id: 4, role: "admin", title: "Tài khoản chờ duyệt", body: "Mở Quản lý tài khoản.", read: false }
  ],
  config: [ { id: 1, siteName: "PhysicsSim", gravity: 9.8, allowRegister: true } ]
};
