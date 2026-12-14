// 1. Kiểm tra đăng nhập
const savedUser = JSON.parse(localStorage.getItem("hoccungtoi_user"));
if (!savedUser) {
  window.location.href = "Dangky.html";
} else {
  const name = savedUser.name || "Học viên";
  document.getElementById("userNameDisplay").textContent = name;
  document.getElementById("userEmailDisplay").textContent = savedUser.email || "";

  const parts = name.trim().split(" ");
  const initials = parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
  document.getElementById("userInitials").textContent = initials;
}

// 2. Quản lý dữ liệu tiến độ học tập theo thời gian thực (lưu theo từng tài khoản)
const userKey = `hoccungtoi_progress_${savedUser ? savedUser.email : "guest"}`;
const todayStr = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

const defaultProgress = {
  learnedWords: [],      // Danh sách từ đã học
  memorizedWords: [],    // Danh sách từ đã ghi nhớ
  dailyDate: todayStr,   // Ngày học hiện tại
  dailyCount: 0,         // Số từ học trong hôm nay (mục tiêu 10)
  streak: 1,             // Chuỗi ngày học liên tiếp
  lastStudyDate: todayStr,
  topics: {
    giaotiep: 0,         // Trên tổng 120 từ
    cntt: 0,             // Trên tổng 150 từ
    dulich: 0            // Trên tổng 110 từ
  }
};

function loadProgress() {
  const raw = JSON.parse(localStorage.getItem(userKey));
  if (!raw) return structuredClone(defaultProgress);

  // Nếu qua ngày mới thì tự động reset mục tiêu hôm nay về 0 và tính lại streak
  if (raw.dailyDate !== todayStr) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);

    raw.streak = (raw.lastStudyDate === yesterdayStr) ? (raw.streak + 1) : 1;
    raw.dailyDate = todayStr;
    raw.dailyCount = 0;
  }
  return raw;
}

let progressData = loadProgress();

function saveProgress() {
  progressData.lastStudyDate = todayStr;
  localStorage.setItem(userKey, JSON.stringify(progressData));
}

// 3. Kho từ vựng mẫu gắn với 3 chủ đề
const heroWords = [
  {
    id: "clarify",
    topicKey: "giaotiep",
    type: "Giao tiếp · Động từ",
    word: "clarify",
    phonetic: "/ˈklær.ə.faɪ/",
    meaning: "làm rõ",
    enEx: "Could you clarify what you mean?",
    viEx: "Bạn có thể làm rõ ý của mình không?"
  },
  {
    id: "negotiate",
    topicKey: "giaotiep",
    type: "Giao tiếp · Động từ",
    word: "negotiate",
    phonetic: "/nɪˈɡəʊ.ʃi.eɪt/",
    meaning: "đàm phán, thương lượng",
    enEx: "We need to negotiate a better price.",
    viEx: "Chúng ta cần thương lượng một mức giá tốt hơn."
  },
  {
    id: "algorithm",
    topicKey: "cntt",
    type: "Công nghệ thông tin · Danh từ",
    word: "algorithm",
    phonetic: "/ˈæl.ɡə.rɪ.ðəm/",
    meaning: "thuật toán",
    enEx: "This search algorithm is very fast.",
    viEx: "Thuật toán tìm kiếm này rất nhanh."
  },
  {
    id: "deploy",
    topicKey: "cntt",
    type: "Công nghệ thông tin · Động từ",
    word: "deploy",
    phonetic: "/dɪˈplɔɪ/",
    meaning: "triển khai (hệ thống/ứng dụng)",
    enEx: "The team will deploy the website tonight.",
    viEx: "Nhóm sẽ triển khai trang web vào tối nay."
  },
  {
    id: "itinerary",
    topicKey: "dulich",
    type: "Du lịch · Danh từ",
    word: "itinerary",
    phonetic: "/aɪˈtɪn.ər.ər.i/",
    meaning: "lịch trình chuyến đi",
    enEx: "We planned a detailed itinerary for Da Nang.",
    viEx: "Chúng tôi đã lên lịch trình chi tiết cho chuyến đi Đà Nẵng."
  },
  {
    id: "departure",
    topicKey: "dulich",
    type: "Du lịch · Danh từ",
    word: "departure",
    phonetic: "/dɪˈpɑː.tʃər/",
    meaning: "sự khởi hành",
    enEx: "Our flight departure is at 8:00 AM.",
    viEx: "Chuyến bay của chúng tôi khởi hành lúc 8 giờ sáng."
  }
];

let heroIndex = 0;

// 4. Hàm cập nhật giao diện Tiến độ theo thời gian thực
function renderProgressUI(highlightCardId = null) {
  // 4 thẻ tổng quan
  document.getElementById("totalWordsStat").textContent = progressData.learnedWords.length.toLocaleString("vi-VN");
  document.getElementById("memorizedWordsStat").textContent = progressData.memorizedWords.length.toLocaleString("vi-VN");
  document.getElementById("streakDaysStat").textContent = `${progressData.streak} ngày`;
  document.getElementById("navStreakDisplay").textContent = `${progressData.streak} ngày`;
  document.getElementById("heroStreakBadge").textContent = `${progressData.streak} ngày · Học liên tiếp`;

  // Mục tiêu hôm nay (tối đa hiển thị thanh 100%)
  const daily = progressData.dailyCount;
  const percent = Math.min(100, Math.round((daily / 10) * 100));
  document.getElementById("dailyGoalCount").textContent = daily;
  document.getElementById("dailyPercentBadge").textContent = `${percent}%`;
  document.getElementById("dailyGoalBar").style.width = `${percent}%`;

  // Thanh tiến độ 3 chủ đề
  const topicTotals = { giaotiep: 120, cntt: 150, dulich: 110 };
  Object.keys(topicTotals).forEach((key) => {
    const learnedInTopic = progressData.topics[key] || 0;
    const total = topicTotals[key];
    const topicPct = Math.min(100, Math.round((learnedInTopic / total) * 100));

    document.getElementById(`topicProgressText-${key}`).textContent = `${learnedInTopic} / ${total} từ`;
    document.getElementById(`topicProgressBar-${key}`).style.width = `${topicPct}%`;
  });

  // Hiển thị giờ cập nhật thực tế (HH:MM:SS)
  const now = new Date();
  const timeString = now.toLocaleTimeString("vi-VN");
  document.getElementById("lastUpdatedText").textContent = `Cập nhật lúc: ${timeString}`;

  // Hiệu ứng nháy viền xanh khi vừa cập nhật
  if (highlightCardId) {
    const el = document.getElementById(highlightCardId);
    if (el) {
      el.classList.add("stat-updated");
      setTimeout(() => el.classList.remove("stat-updated"), 700);
    }
  }
}

// 5. Hiển thị thẻ từ vựng trên Hero Banner
function renderHeroWord() {
  const item = heroWords[heroIndex];
  document.getElementById("heroWordType").textContent = item.type;
  document.getElementById("heroCardCounter").textContent = `${heroIndex + 1} / ${heroWords.length}`;
  document.getElementById("heroWord").textContent = item.word;
  document.getElementById("heroPhonetic").textContent = item.phonetic;
  document.getElementById("heroMeaning").textContent = item.meaning;
  document.getElementById("heroEnEx").textContent = item.enEx;
  document.getElementById("heroViEx").textContent = item.viEx;

  // Đổi trạng thái nút nếu từ này đã học / đã ghi nhớ
  const isLearned = progressData.learnedWords.includes(item.id);
  const isMemorized = progressData.memorizedWords.includes(item.id);

  const learnedBtn = document.getElementById("markLearnedBtn");
  learnedBtn.textContent = isLearned ? "✓ Đã học từ này" : "✓ Đã học từ này (+1)";
  learnedBtn.classList.toggle("opacity-75", isLearned);

  const memBtn = document.getElementById("markMemorizedBtn");
  memBtn.textContent = isMemorized ? "★ Đã thuộc lòng" : "★ Đã ghi nhớ";
}

// Bấm "Đã học từ này (+1)" -> tăng số từ đã học, tăng tiến độ chủ đề & mục tiêu hôm nay
document.getElementById("markLearnedBtn").addEventListener("click", () => {
  const item = heroWords[heroIndex];
  if (!progressData.learnedWords.includes(item.id)) {
    progressData.learnedWords.push(item.id);
    progressData.dailyCount += 1;
    progressData.topics[item.topicKey] = (progressData.topics[item.topicKey] || 0) + 1;
    saveProgress();
    renderProgressUI("cardTotalLearned");
  }
  // Tự chuyển sang từ tiếp theo
  heroIndex = (heroIndex + 1) % heroWords.length;
  renderHeroWord();
});

// Bấm "Đã ghi nhớ" -> tăng số từ đã ghi nhớ (và tự tính là đã học nếu chưa học)
document.getElementById("markMemorizedBtn").addEventListener("click", () => {
  const item = heroWords[heroIndex];
  if (!progressData.learnedWords.includes(item.id)) {
    progressData.learnedWords.push(item.id);
    progressData.dailyCount += 1;
    progressData.topics[item.topicKey] = (progressData.topics[item.topicKey] || 0) + 1;
  }
  if (!progressData.memorizedWords.includes(item.id)) {
    progressData.memorizedWords.push(item.id);
    saveProgress();
    renderProgressUI("cardMemorized");
  }
  renderHeroWord();
});

document.getElementById("nextHeroWordBtn").addEventListener("click", () => {
  heroIndex = (heroIndex + 1) % heroWords.length;
  renderHeroWord();
});

document.getElementById("heroSpeakBtn").addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(heroWords[heroIndex].word);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
});

document.getElementById("startLearnBtn").addEventListener("click", () => {
  document.getElementById("heroCard").scrollIntoView({ behavior: "smooth" });
});

function selectTopic(topicKey) {
  const foundIdx = heroWords.findIndex((w) => w.topicKey === topicKey);
  if (foundIdx !== -1) {
    heroIndex = foundIdx;
    renderHeroWord();
  }
  document.getElementById("heroCard").scrollIntoView({ behavior: "smooth" });
}

// 6. Menu tài khoản, Reset tiến độ & Đăng xuất
const userMenuBtn = document.getElementById("userMenuBtn");
const userDropdown = document.getElementById("userDropdown");

userMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  userDropdown.classList.toggle("hidden");
});

document.addEventListener("click", () => {
  userDropdown.classList.add("hidden");
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
  progressData = structuredClone(defaultProgress);
  saveProgress();
  renderProgressUI();
  renderHeroWord();
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("hoccungtoi_user");
  window.location.href = "Dangky.html";
});

// 7. Đồng bộ thời gian thực nếu mở nhiều tab trình duyệt cùng lúc
window.addEventListener("storage", (e) => {
  if (e.key === userKey) {
    progressData = loadProgress();
    renderProgressUI();
    renderHeroWord();
  }
});

// Khởi chạy ban đầu
renderProgressUI();
renderHeroWord();