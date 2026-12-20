// 1. KIỂM TRA ĐĂNG NHẬP & ĐỒNG BỘ THÔNG TIN + AVATAR
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));
if (!user) {
  window.location.href = "Dangky.html";
}

const email = user ? user.email : "guest";
const progressKey = "hoccungtoi_progress_" + email;
const avatarKey = "hoccungtoi_avatar_" + email;
const resultKey = "hoccungtoi_quiz_results_" + email;
let selectedTopic = localStorage.getItem("selected_topic") || "giaotiep";

const topicNames = {
  giaotiep: "Chủ đề Giao tiếp",
  cntt: "Chủ đề Công nghệ thông tin",
  dulich: "Chủ đề Du lịch",
  doan: "Chủ đề Đồ ăn",
  congviec: "Chủ đề Công việc"
};

function loadHeader() {
  const fullName = user.name || "Học viên";
  const parts = fullName.trim().split(" ");
  let shortName = fullName.slice(0, 2).toUpperCase();
  if (parts.length >= 2) {
    shortName = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  document.getElementById("dropName").textContent = fullName;
  document.getElementById("dropEmail").textContent = email;
  document.getElementById("topicBreadcrumb").textContent = topicNames[selectedTopic] || "Chủ đề Giao tiếp";

  const selectEl = document.getElementById("topicSelect");
  if (selectEl) {
    selectEl.value = topicNames[selectedTopic] ? selectedTopic : "giaotiep";
  }

  const progress = JSON.parse(localStorage.getItem(progressKey)) || { streak: 1 };
  document.getElementById("navStreak").textContent = (progress.streak || 1) + " ngày";

  // Đồng bộ avatar từ trang Tài khoản
  const navAvatar = document.getElementById("navAvatar");
  const savedAvatar = localStorage.getItem(avatarKey);
  if (savedAvatar) {
    navAvatar.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" />';
  } else {
    navAvatar.textContent = shortName;
  }
}

// 2. KHO TỪ VỰNG THEO TỪNG CHỦ ĐỀ (10 TỪ / CHỦ ĐỀ)
const topicVocabs = {
  giaotiep: [
    { en: "clarify", vi: "Làm rõ" },
    { en: "opinion", vi: "Ý kiến, quan điểm" },
    { en: "appreciate", vi: "Trân trọng" },
    { en: "introduce", vi: "Giới thiệu" },
    { en: "agree", vi: "Đồng ý" },
    { en: "apologize", vi: "Xin lỗi" },
    { en: "explain", vi: "Giải thích" },
    { en: "polite", vi: "Lịch sự" },
    { en: "message", vi: "Tin nhắn, thông điệp" },
    { en: "conversation", vi: "Cuộc hội thoại" }
  ],
  cntt: [
    { en: "database", vi: "Cơ sở dữ liệu" },
    { en: "algorithm", vi: "Thuật toán" },
    { en: "software", vi: "Phần mềm" },
    { en: "network", vi: "Mạng máy tính" },
    { en: "security", vi: "Bảo mật" },
    { en: "variable", vi: "Biến số" },
    { en: "function", vi: "Hàm" },
    { en: "server", vi: "Máy chủ" },
    { en: "interface", vi: "Giao diện" },
    { en: "bug", vi: "Lỗi phần mềm" }
  ],
  dulich: [
    { en: "passport", vi: "Hộ chiếu" },
    { en: "luggage", vi: "Hành lý" },
    { en: "destination", vi: "Điểm đến" },
    { en: "itinerary", vi: "Lịch trình" },
    { en: "ticket", vi: "Vé" },
    { en: "hotel", vi: "Khách sạn" },
    { en: "airport", vi: "Sân bay" },
    { en: "tourist", vi: "Khách du lịch" },
    { en: "souvenir", vi: "Quà lưu niệm" },
    { en: "compass", vi: "La bàn" }
  ],
  doan: [
    { en: "delicious", vi: "Ngon miệng" },
    { en: "ingredient", vi: "Nguyên liệu" },
    { en: "recipe", vi: "Công thức nấu ăn" },
    { en: "breakfast", vi: "Bữa sáng" },
    { en: "beverage", vi: "Đồ uống" },
    { en: "dessert", vi: "Món tráng miệng" },
    { en: "spicy", vi: "Cay" },
    { en: "fresh", vi: "Tươi mới" },
    { en: "menu", vi: "Thực đơn" },
    { en: "restaurant", vi: "Nhà hàng" }
  ],
  congviec: [
    { en: "deadline", vi: "Hạn chót" },
    { en: "meeting", vi: "Cuộc họp" },
    { en: "salary", vi: "Tiền lương" },
    { en: "colleague", vi: "Đồng nghiệp" },
    { en: "interview", vi: "Phỏng vấn" },
    { en: "project", vi: "Dự án" },
    { en: "manager", vi: "Người quản lý" },
    { en: "schedule", vi: "Lịch làm việc" },
    { en: "report", vi: "Báo cáo" },
    { en: "experience", vi: "Kinh nghiệm" }
  ]
};

// Hàm xáo trộn mảng
function shuffleArray(arr) {
  return arr.slice().sort(function () {
    return Math.random() - 0.5;
  });
}

let questions = [];
let currentIndex = 0;
let userAnswers = [];
let secondsLeft = 300;
let timerInterval = null;

// 3. TẠO 10 CÂU TRẮC NGHIỆM TỪ CHỦ ĐỀ ĐANG CHỌN (5 CÂU ANH->VIỆT + 5 CÂU VIỆT->ANH)
function buildQuizQuestions() {
  const words = topicVocabs[selectedTopic] || topicVocabs.giaotiep;
  const shuffledWords = shuffleArray(words).slice(0, 10);
  questions = [];

  for (let i = 0; i < shuffledWords.length; i++) {
    const target = shuffledWords[i];
    const isEnToVi = i < 5; // 5 câu Anh -> Việt, 5 câu Việt -> Anh

    // Lấy 3 đáp án nhiễu từ cùng chủ đề
    const distractors = shuffleArray(
      words.filter(function (w) { return w.en !== target.en; })
    ).slice(0, 3);

    let options = [];
    if (isEnToVi) {
      options = shuffleArray([target.vi, distractors[0].vi, distractors[1].vi, distractors[2].vi]);
      questions.push({
        type: "Trắc nghiệm (Anh → Việt)",
        title: 'Từ "' + target.en + '" có nghĩa là gì?',
        options: options,
        answer: target.vi,
        questionShort: target.en
      });
    } else {
      options = shuffleArray([target.en, distractors[0].en, distractors[1].en, distractors[2].en]);
      questions.push({
        type: "Trắc nghiệm (Việt → Anh)",
        title: 'Từ tiếng Anh nào có nghĩa là "' + target.vi + '"?',
        options: options,
        answer: target.en,
        questionShort: target.vi
      });
    }
  }

  // Xáo trộn lộn xộn vị trí cả 10 câu hỏi
  questions = shuffleArray(questions);
  currentIndex = 0;
  userAnswers = new Array(questions.length).fill("");
}

// Đổi chủ đề ngay trong trang Luyện tập
function changeTopic(newTopic) {
  selectedTopic = newTopic;
  localStorage.setItem("selected_topic", newTopic);
  document.getElementById("topicBreadcrumb").textContent = topicNames[selectedTopic] || "Chủ đề Giao tiếp";
  restartQuiz();
}

// 4. ĐỒNG HỒ ĐẾM NGƯỢC
function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return m + ":" + s;
}

function startTimer() {
  clearInterval(timerInterval);
  secondsLeft = 300;
  document.getElementById("timerText").textContent = formatTime(secondsLeft);

  timerInterval = setInterval(function () {
    secondsLeft--;
    document.getElementById("timerText").textContent = formatTime(secondsLeft);
    if (secondsLeft <= 0) {
      finishQuiz();
    }
  }, 1000);
}

// 5. HIỂN THỊ LƯỚI 10 SỐ CÂU HỎI & CÂU HỎI HIỆN TẠI
function renderQuestionList() {
  const listEl = document.getElementById("questionList");
  listEl.innerHTML = "";
  let doneCount = 0;

  for (let i = 0; i < questions.length; i++) {
    const isAnswered = userAnswers[i] !== "";
    if (isAnswered) doneCount++;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "q-num-btn" + (i === currentIndex ? " active" : "") + (isAnswered ? " done" : "");
    btn.textContent = i + 1;
    btn.onclick = function () {
      currentIndex = i;
      renderCurrentQuestion();
    };

    listEl.appendChild(btn);
  }

  document.getElementById("answeredCount").textContent = doneCount;
  document.getElementById("currentQuestionText").textContent = (currentIndex + 1) + " / " + questions.length;
}

function renderCurrentQuestion() {
  const q = questions[currentIndex];
  document.getElementById("questionType").textContent = q.type;
  document.getElementById("questionTitle").textContent = q.title;

  const area = document.getElementById("answerArea");
  area.innerHTML = "";

  const keys = ["A", "B", "C", "D"];
  for (let i = 0; i < q.options.length; i++) {
    const opt = q.options[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn" + (userAnswers[currentIndex] === opt ? " selected" : "");
    btn.innerHTML = '<span class="option-key">' + keys[i] + '</span><span>' + opt + '</span>';
    btn.onclick = function () {
      userAnswers[currentIndex] = opt;
      renderCurrentQuestion();
    };
    area.appendChild(btn);
  }

  document.getElementById("btnCheck").textContent =
    currentIndex < questions.length - 1 ? "Câu tiếp theo →" : "Nộp bài & Xem kết quả";

  renderQuestionList();
}

function checkOrNext() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderCurrentQuestion();
  } else {
    finishQuiz();
  }
}

// 6. CHẤM ĐIỂM, LƯU KẾT QUẢ & CHUYỂN SANG MÀN HÌNH KẾT QUẢ
function finishQuiz() {
  clearInterval(timerInterval);

  let correctCount = 0;
  const detailList = document.getElementById("detailList");
  detailList.innerHTML = "";

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const ans = userAnswers[i];
    const done = ans !== "";
    const right = done && ans === q.answer;
    if (right) correctCount++;

    const statusLabel = right ? "Đúng" : (done ? "Sai" : "Chưa làm");

    const item = document.createElement("div");
    item.className = "detail-item" + (right ? " correct" : "");
    item.innerHTML =
      '<div class="detail-left">' +
        '<div class="detail-num">' + (i + 1) + '</div>' +
        '<div><strong>' + q.title + '</strong><small>Đáp án đúng: ' + q.answer + '</small></div>' +
      '</div>' +
      '<span class="status-badge">' + statusLabel + '</span>';

    detailList.appendChild(item);
  }

  const wrongCount = questions.length - correctCount;
  const percent = Math.round((correctCount / questions.length) * 100);
  const usedTime = formatTime(300 - secondsLeft);

  document.getElementById("finalScore").textContent = correctCount + "/" + questions.length;
  document.getElementById("finalPercent").textContent = percent + "% chính xác";
  document.getElementById("resultTime").textContent = usedTime;
  document.getElementById("resultCorrect").textContent = correctCount;
  document.getElementById("resultWrong").textContent = wrongCount;

  if (correctCount >= 8) {
    document.getElementById("resultHeading").textContent = "Xuất sắc!";
    document.getElementById("resultMessage").textContent = "Bạn đã nắm rất chắc từ vựng của chủ đề này.";
  } else if (correctCount >= 5) {
    document.getElementById("resultHeading").textContent = "Khá tốt rồi!";
    document.getElementById("resultMessage").textContent = "Ôn lại thêm vài từ chưa đúng để đạt điểm tối đa nhé.";
  } else {
    document.getElementById("resultHeading").textContent = "Cố gắng thêm nhé!";
    document.getElementById("resultMessage").textContent = "Hãy quay lại flashcard để ôn các từ chưa nhớ rồi làm lại bài.";
  }

  // Lưu kết quả vào localStorage để trang thống kê đọc được
  const history = JSON.parse(localStorage.getItem(resultKey)) || [];
  history.push({
    topic: selectedTopic,
    topicName: topicNames[selectedTopic] || "Chủ đề Giao tiếp",
    score: correctCount,
    total: questions.length,
    percent: percent,
    date: new Date().toLocaleDateString("en-CA"),
    time: new Date().toLocaleTimeString("vi-VN")
  });
  localStorage.setItem(resultKey, JSON.stringify(history));

  const progress = JSON.parse(localStorage.getItem(progressKey)) || {
    streak: 1,
    date: new Date().toLocaleDateString("en-CA"),
    learnedList: [],
    memorizedList: [],
    todayCount: 0
  };
  progress.lastQuizScore = correctCount + "/" + questions.length;
  progress.quizCount = (progress.quizCount || 0) + 1;
  localStorage.setItem(progressKey, JSON.stringify(progress));

  document.getElementById("quizScreen").classList.add("hide");
  document.getElementById("topStats").classList.add("hide");
  document.getElementById("resultScreen").classList.remove("hide");
}

function restartQuiz() {
  buildQuizQuestions();
  document.getElementById("resultScreen").classList.add("hide");
  document.getElementById("quizScreen").classList.remove("hide");
  document.getElementById("topStats").classList.remove("hide");
  renderCurrentQuestion();
  startTimer();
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
buildQuizQuestions();
renderCurrentQuestion();
startTimer();