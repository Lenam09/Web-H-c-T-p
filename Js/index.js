// 1. KIỂM TRA ĐĂNG NHẬP
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));

if (!user) {
  window.location.href = "Dangky.html";
} else {
  const fullName = user.name || "Học viên";
  document.getElementById("userName").textContent = fullName;
  document.getElementById("userEmail").textContent = user.email || "";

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
      dulich: 0,
      doan: 0,
      congviec: 0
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
}

// 5. CẬP NHẬT BẢNG TIẾN ĐỘ (DÙNG ID TRỰC TIẾP)
function updateProgress(highlightBoxId) {
  document.getElementById("totalLearned").textContent = data.learnedList.length;
  document.getElementById("totalMemorized").textContent = data.memorizedList.length;
  document.getElementById("totalStreak").textContent = data.streak + " ngày";
  document.getElementById("navStreak").textContent = data.streak + " ngày";


  // Mục tiêu hôm nay (10 từ)
  const todayCount = data.todayCount || data.learnedList.length || 0;
  const percent = Math.min(100, Math.round((todayCount / 10) * 100));
  document.getElementById("todayCount").textContent = todayCount;
  document.getElementById("todayPercent").textContent = percent + "%";
  document.getElementById("todayBar").style.width = percent + "%";

  // Trạng thái mục tiêu hôm nay
  const statusEl = document.getElementById("todayStatus");
  if (todayCount === 0) {
    statusEl.textContent = "Chưa bắt đầu hôm nay";
    statusEl.style.color = "#64748b";
  } else if (todayCount < 10) {
    statusEl.textContent = "Đang học · Còn " + (10 - todayCount) + " từ nữa";
    statusEl.style.color = "#2563eb";
  } else {
    statusEl.textContent = "✓ Đã hoàn thành mục tiêu!";
    statusEl.style.color = "#059669";
  }

  // Tiến độ từng chủ đề
  const totals = { giaotiep: 120, cntt: 150, dulich: 110 };
  for (let key in totals) {
    const count = (data.topics && data.topics[key]) ? data.topics[key] : 0;
    const topicPercent = Math.min(100, Math.round((count / totals[key]) * 100));
    document.getElementById("text-" + key).textContent = count + " / " + totals[key] + " từ";
    document.getElementById("bar-" + key).style.width = topicPercent + "%";
  }

  const updateTime = new Date();
  document.getElementById("lastUpdate").textContent = "Cập nhật lúc: " + updateTime.toLocaleTimeString("vi-VN");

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
    data.todayCount = (data.todayCount || 0) + 1;
    data.topics = data.topics || {};
    data.topics[item.topic] = (data.topics[item.topic] || 0) + 1;
    saveData();
    updateProgress("boxLearned");
  }
  showWord();
}

function markMemorized() {
  const item = wordList[currentIndex];
  if (!data.learnedList.includes(item.id)) {
    data.learnedList.push(item.id);
    data.todayCount = (data.todayCount || 0) + 1;
    data.topics = data.topics || {};
    data.topics[item.topic] = (data.topics[item.topic] || 0) + 1;
  }
  if (!data.memorizedList.includes(item.id)) {
    data.memorizedList.push(item.id);
    saveData();
    updateProgress("boxMemorized");
  }
  showWord();
}

function nextWord() {
  showWord();
}

function chooseTopic(topicName) {
  window.location.href = "Chude.html";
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

// HIỂN THỊ ẢNH ĐẠI DIỆN ĐỒNG BỘ TỪ TRANG TÀI KHOẢN
const savedAvatar = localStorage.getItem("hoccungtoi_avatar_" + (user ? user.email : "guest"));
const navAvatar = document.getElementById("userShortName");
if (savedAvatar && navAvatar) {
  navAvatar.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />';
}
// Chạy lần đầu khi mở trang
updateProgress();
showWord();