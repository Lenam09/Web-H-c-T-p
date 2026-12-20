// 1. KIỂM TRA ĐĂNG NHẬP & LẤY KEY LOCALSTORAGE
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));
if (!user) {
  window.location.href = "Dangky.html";
}

const email = user ? user.email : "guest";
const progressKey = "hoccungtoi_progress_" + email;
const avatarKey = "hoccungtoi_avatar_" + email;
const resultKey = "hoccungtoi_quiz_results_" + email;

const progress = JSON.parse(localStorage.getItem(progressKey)) || {
  streak: 1,
  todayCount: 0,
  learnedList: [],
  memorizedList: [],
  topics: {}
};
const quizResults = JSON.parse(localStorage.getItem(resultKey)) || [];

// 2. HIỂN THỊ HEADER & ĐỒNG BỘ AVATAR TỪ TRANG TÀI KHOẢN
function loadHeader() {
  const fullName = user.name || "Học viên";
  const parts = fullName.trim().split(" ");
  let shortName = fullName.slice(0, 2).toUpperCase();
  if (parts.length >= 2) {
    shortName = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  document.getElementById("dropName").textContent = fullName;
  document.getElementById("dropEmail").textContent = email;
  document.getElementById("navStreak").textContent = (progress.streak || 1) + " ngày";

  const navAvatar = document.getElementById("navAvatar");
  const savedAvatar = localStorage.getItem(avatarKey);
  if (savedAvatar) {
    navAvatar.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" />';
  } else {
    navAvatar.textContent = shortName;
  }
}

// 3. TÍNH TOÁN & HIỂN THỊ 4 Ô THỐNG KÊ THỰC TẾ
function loadOverviewStats() {
  // Tổng số từ đã học: lấy từ learnedList hoặc cộng từ topics
  let totalLearned = (progress.learnedList && progress.learnedList.length) ? progress.learnedList.length : 0;
  if (totalLearned === 0 && progress.topics) {
    for (let key in progress.topics) {
      totalLearned += Number(progress.topics[key]) || 0;
    }
  }

  const totalMemorized = (progress.memorizedList && progress.memorizedList.length)
    ? progress.memorizedList.length
    : totalLearned;

  const todayCount = progress.todayCount || 0;
  const memPercent = totalLearned > 0 ? Math.min(100, Math.round((totalMemorized / totalLearned) * 100)) : 0;

  // Số bài kiểm tra & Điểm trung bình thực tế từ Luyentap.html
  const totalQuizzes = quizResults.length;
  let avgScore = 0;
  if (totalQuizzes > 0) {
    let sum = 0;
    for (let i = 0; i < totalQuizzes; i++) {
      const q = quizResults[i];
      const scoreOutOf10 = q.total > 0 ? (q.score / q.total) * 10 : 0;
      sum += scoreOutOf10;
    }
    avgScore = (sum / totalQuizzes).toFixed(1).replace(".", ",");
  }

  document.getElementById("totalLearned").textContent = totalLearned;
  document.getElementById("todayLearnedText").textContent = "+" + todayCount + " hôm nay";
  document.getElementById("totalMemorized").textContent = totalMemorized;
  document.getElementById("memorizedPercent").textContent = memPercent + "% tổng số từ";
  document.getElementById("totalQuizzes").textContent = totalQuizzes;
  document.getElementById("avgScore").textContent = avgScore;
}

// 4. BIỂU ĐỒ CỘT THEO TUẦN (VẼ BẰNG HTML/CSS ĐƠN GIẢN)
const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function renderChart(weekType) {
  const chartEl = document.getElementById("barChart");
  chartEl.innerHTML = "";

  // Lấy thứ hôm nay (0: CN, 1: T2 ... 6: T7) -> đổi về (0: T2 ... 6: CN)
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;

  // Dữ liệu số từ theo ngày (nếu có dữ liệu thật hôm nay thì gắn vào đúng ngày hôm nay)
  let data = [0, 0, 0, 0, 0, 0, 0];
  if (weekType === "this") {
    data[todayIdx] = progress.todayCount || 0;
  } else {
    data = [0, 0, 0, 0, 0, 0, 0];
  }

  let totalWeek = 0;
  let maxVal = 10;
  for (let i = 0; i < data.length; i++) {
    totalWeek += data[i];
    if (data[i] > maxVal) maxVal = data[i];
  }

  document.getElementById("chartSubText").textContent =
    (weekType === "this" ? "Số từ đã học tuần này" : "Số từ đã học tuần trước") + " · Tổng: " + totalWeek + " từ";

  for (let i = 0; i < days.length; i++) {
    const val = data[i];
    const heightPercent = Math.max(8, Math.round((val / maxVal) * 100));
    const isToday = weekType === "this" && i === todayIdx;

    const col = document.createElement("div");
    col.className = "bar-col";
    col.innerHTML =
      '<span class="bar-num">' + val + '</span>' +
      '<div class="bar-rect' + (isToday ? " today" : "") + '" style="height:' + (val === 0 ? 6 : heightPercent) + '%;"></div>' +
      '<span class="bar-day">' + days[i] + '</span>';

    chartEl.appendChild(col);
  }
}

function switchWeek(type) {
  document.getElementById("btnThisWeek").classList.toggle("active", type === "this");
  document.getElementById("btnLastWeek").classList.toggle("active", type === "last");
  renderChart(type);
}

// 5. LỊCH SỬ HỌC TẬP & LÀM BÀI THỰC TẾ
function loadHistory() {
  const listEl = document.getElementById("historyList");
  listEl.innerHTML = "";

  if (quizResults.length === 0) {
    listEl.innerHTML = '<p class="empty-msg">Chưa có bài kiểm tra nào. Hãy sang trang Luyện tập để làm bài nhé!</p>';
    return;
  }

  // Hiển thị tối đa 6 bài gần nhất (mới nhất lên trên)
  const recent = quizResults.slice().reverse().slice(0, 6);
  for (let i = 0; i < recent.length; i++) {
    const item = recent[i];
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML =
      '<div class="history-info">' +
        '<strong>Bài kiểm tra ' + (item.topicName || "Từ vựng") + '</strong>' +
        '<small>' + (item.date || "") + ' ' + (item.time || "") + '</small>' +
      '</div>' +
      '<span class="history-badge">' + item.score + '/' + item.total + ' điểm</span>';
    listEl.appendChild(div);
  }
}

// 6. BẢNG TỪ VỰNG CẦN ÔN TẬP
const sampleReview = [
  { en: "clarify", vi: "Làm rõ", topic: "giaotiep", topicName: "Giao tiếp", percent: 40 },
  { en: "algorithm", vi: "Thuật toán", topic: "cntt", topicName: "Công nghệ thông tin", percent: 35 },
  { en: "deadline", vi: "Hạn chót", topic: "congviec", topicName: "Công việc", percent: 50 },
  { en: "ingredient", vi: "Nguyên liệu", topic: "doan", topicName: "Đồ ăn", percent: 45 }
];

function loadReviewTable() {
  const tbody = document.getElementById("reviewTableBody");
  tbody.innerHTML = "";

  for (let i = 0; i < sampleReview.length; i++) {
    const w = sampleReview[i];
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td><strong>' + w.en + '</strong></td>' +
      '<td>' + w.vi + '</td>' +
      '<td><span class="topic-pill">' + w.topicName + '</span></td>' +
      '<td>' +
        '<div class="memory-wrap">' +
          '<div class="memory-bar"><div class="memory-fill" style="width:' + w.percent + '%;"></div></div>' +
          '<span>' + w.percent + '%</span>' +
        '</div>' +
      '</td>' +
      '<td><a href="Hoctuvung.html" class="btn-small" onclick="localStorage.setItem(\'selected_topic\', \'' + w.topic + '\')">Ôn tập</a></td>';
    tbody.appendChild(tr);
  }
}

// 7. MENU THẢ XUỐNG & ĐĂNG XUẤT
function toggleDropdown() {
  document.getElementById("userDropdown").classList.toggle("hide");
}

document.addEventListener("click", function (e) {
  const userBox = document.querySelector(".user-box");
  const dropdown = document.getElementById("userDropdown");
  if (userBox && dropdown && !userBox.contains(e.target)) {
    dropdown.classList.add("hide");
  }
});

function logout() {
  localStorage.removeItem("hoccungtoi_user");
  window.location.href = "Dangky.html";
}

// Chạy khi vừa mở trang
loadHeader();
loadOverviewStats();
renderChart("this");
loadHistory();
loadReviewTable();