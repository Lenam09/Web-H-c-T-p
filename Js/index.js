// 1. KIỂM TRA ĐĂNG NHẬP
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));

if (!user) {
  window.location.href = "Dangky.html";
} else {
  const fullName = user.name || "Học viên";
  document.getElementById("userName").textContent = fullName;
  document.getElementById("userEmail").textContent = user.email || "";

  // Lấy 2 chữ cái đầu làm ảnh đại diện chữ
  const words = fullName.trim().split(" ");
  let shortName = fullName.slice(0, 2).toUpperCase();
  if (words.length >= 2) {
    shortName = (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }
  document.getElementById("userShortName").textContent = shortName;
}

// 2. DỮ LIỆU TIẾN ĐỘ HỌC TẬP & CHUỖI NGÀY ĐĂNG NHẬP (STREAK)
const storageKey = "hoccungtoi_progress_" + (user ? user.email : "guest");

const now = new Date();
const today = now.toLocaleDateString("en-CA");

const yesterdayDate = new Date(now);
yesterdayDate.setDate(now.getDate() - 1);
const yesterday = yesterdayDate.toLocaleDateString("en-CA");

function getDefaultData() {
  return {
    learnedList: [],
    memorizedList: [],
    date: today,
    todayCount: 0,
    streak: 1,
    topics: {
      giaotiep: 0,
      cntt: 0,
      dulich: 0
    }
  };
}

let data = JSON.parse(localStorage.getItem(storageKey));

function saveData() {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

if (!data) {
  data = getDefaultData();
  saveData();
} else if (data.date !== today) {
  if (data.date === yesterday) {
    data.streak = (data.streak || 1) + 1;
  } else {
    data.streak = 1;
  }
  data.date = today;
  data.todayCount = 0;
  saveData();
}

// 3. TỪ VỰNG CỐ ĐỊNH TRÊN THẺ TRANG CHỦ
const wordList = [
  {
    id: "clarify",
    topic: "giaotiep",
    topicName: "Giao tiếp · Động từ",
    word: "clarify",
    phonetic: "/ˈklær.ə.faɪ/",
    meaning: "làm rõ",
    en: "Could you clarify what you mean?",
    vi: "Bạn có thể làm rõ ý của mình không?"
  }
];

let currentIndex = 0;

// 4. HIỂN THỊ THẺ TỪ VỰNG
function showWord() {
  const item = wordList[currentIndex];
  document.getElementById("wordTopic").textContent = item.topicName;
  document.getElementById("wordCounter").textContent = "1 / 1";
  document.getElementById("wordTitle").textContent = item.word;
  document.getElementById("wordPhonetic").textContent = item.phonetic;
  document.getElementById("wordMeaning").textContent = item.meaning;
  document.getElementById("exampleEn").textContent = item.en;
  document.getElementById("exampleVi").textContent = item.vi;

  // Cập nhật chữ trên nút
  const isLearned = data.learnedList.includes(item.id);
  const isMemorized = data.memorizedList.includes(item.id);
}

// 5. CẬP NHẬT BẢNG TIẾN ĐỘ
function updateProgress(highlightBoxId) {
  document.getElementById("totalLearned").textContent = data.learnedList.length;
  document.getElementById("totalMemorized").textContent = data.memorizedList.length;
  document.getElementById("totalStreak").textContent = data.streak + " ngày";
  document.getElementById("navStreak").textContent = data.streak + " ngày";
  document.getElementById("bannerStreak").textContent = data.streak + " ngày học liên tiếp";

  // Mục tiêu hôm nay (10 từ)
  const percent = Math.min(100, Math.round((data.todayCount / 10) * 100));
  document.getElementById("todayCount").textContent = data.todayCount;
  document.getElementById("todayPercent").textContent = percent + "%";
  document.getElementById("todayBar").style.width = percent + "%";

  // Tiến độ từng chủ đề
  const totals = { giaotiep: 120, cntt: 150, dulich: 110 };
  for (let key in totals) {
    const count = data.topics[key] || 0;
    const topicPercent = Math.min(100, Math.round((count / totals[key]) * 100));
    document.getElementById("text-" + key).textContent = count + " / " + totals[key] + " từ";
    document.getElementById("bar-" + key).style.width = topicPercent + "%";
  }

  // Thời gian cập nhật
  const updateTime = new Date();
  document.getElementById("lastUpdate").textContent = "Cập nhật lúc: " + updateTime.toLocaleTimeString("vi-VN");

  // Hiệu ứng sáng viền ô vừa tăng điểm
  if (highlightBoxId) {
    const box = document.getElementById(highlightBoxId);
    box.classList.add("highlight");
    setTimeout(function () {
      box.classList.remove("highlight");
    }, 600);
  }
}

// 6. CÁC HÀM XỬ LÝ NÚT BẤM
function markLearned() {
  const item = wordList[currentIndex];
  if (!data.learnedList.includes(item.id)) {
    data.learnedList.push(item.id);
    data.todayCount += 1;
    data.topics[item.topic] += 1;
    saveData();
    updateProgress("boxLearned");
  }
  showWord();
}

function markMemorized() {
  const item = wordList[currentIndex];
  if (!data.learnedList.includes(item.id)) {
    data.learnedList.push(item.id);
    data.todayCount += 1;
    data.topics[item.topic] += 1;
  }
  if (!data.memorizedList.includes(item.id)) {
    data.memorizedList.push(item.id);
    saveData();
    updateProgress("boxMemorized");
  }
  showWord();
}

function nextWord() {
  // Giữ nguyên từ clarify, không chuyển sang từ khác
  showWord();
}

function chooseTopic(topicName) {
  // Chuyển sang trang luyện tập khi bấm chọn chủ đề
  window.location.href = "Luyentap.html";
}

function scrollToCard() {
  document.getElementById("flashcardBox").scrollIntoView({ behavior: "smooth" });
}

function toggleMenu() {
  document.getElementById("userDropdown").classList.toggle("hide");
}

function resetProgress() {
  data = getDefaultData();
  saveData();
  updateProgress();
  showWord();
}

function logout() {
  localStorage.removeItem("hoccungtoi_user");
  window.location.href = "Dangky.html";
}

// Chạy lần đầu khi mở trang
updateProgress();
showWord();