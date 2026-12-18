// 1. KIỂM TRA ĐĂNG NHẬP
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));

if (!user) {
  window.location.href = "Dangky.html";
}

// 2. ĐỌC TIẾN ĐỘ & THÔNG TIN DÙNG CHUNG TỪ LOCALSTORAGE
const storageKey = "hoccungtoi_progress_" + (user ? user.email : "guest");
const profileKey = "hoccungtoi_profile_" + (user ? user.email : "guest");
const avatarKey = "hoccungtoi_avatar_" + (user ? user.email : "guest");
const today = new Date().toLocaleDateString("en-CA");

let progress = JSON.parse(localStorage.getItem(storageKey)) || {
  streak: 1,
  date: today,
  learnedList: [],
  memorizedList: [],
  todayCount: 0
};

let extraInfo = JSON.parse(localStorage.getItem(profileKey)) || {
  phone: "0912 345 678",
  birthday: "15/03/2007",
  role: "Công nghệ thông tin - Năm 2",
  goal: "10 từ mỗi ngày",
  remind: true,
  sound: true,
  emailWeekly: false
};

// 3. HIỂN THỊ THÔNG TIN, AVATAR & TIẾN ĐỘ LÊN TRANG
function showAvatar() {
  const savedAvatar = localStorage.getItem(avatarKey);
  const bigAvatar = document.getElementById("bigAvatar");
  const navAvatar = document.getElementById("navAvatar");

  if (savedAvatar) {
    bigAvatar.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" />';
    navAvatar.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />';
  }
}

function loadAccount() {
  const fullName = user.name || "Học viên";
  const email = user.email || "";

  // Tạo chữ viết tắt cho avatar (dùng khi chưa đổi ảnh)
  const parts = fullName.trim().split(" ");
  let shortName = fullName.slice(0, 2).toUpperCase();
  if (parts.length >= 2) {
    shortName = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Header & Profile
  document.getElementById("navAvatar").textContent = shortName;
  document.getElementById("bigAvatar").textContent = shortName;
  document.getElementById("dropName").textContent = fullName;
  document.getElementById("dropEmail").textContent = email;
  document.getElementById("profileName").textContent = fullName;
  document.getElementById("profileEmail").textContent = email;
  document.getElementById("profileRole").textContent = extraInfo.role;

  // Chuỗi ngày & số từ
  const streak = progress.streak || 1;
  const learnedCount = progress.learnedList ? progress.learnedList.length : 0;
  const memorizedCount = progress.memorizedList ? progress.memorizedList.length : 0;

  document.getElementById("navStreak").textContent = streak + " ngày";
  document.getElementById("statLearned").textContent = learnedCount;
  document.getElementById("statStreak").textContent = streak;
  document.getElementById("statMemorized").textContent = memorizedCount;

  // Tiến độ hôm nay
  const todayCount = progress.todayCount || 0;
  const percent = Math.min(100, Math.round((todayCount / 10) * 100));
  document.getElementById("todayText").textContent = todayCount + " / 10 từ";
  document.getElementById("todayPercent").textContent = percent + "%";
  document.getElementById("todayBar").style.width = percent + "%";

  // Điền vào ô nhập thông tin cá nhân
  document.getElementById("inputName").value = fullName;
  document.getElementById("inputEmail").value = email;
  document.getElementById("inputPhone").value = extraInfo.phone;
  document.getElementById("inputBirthday").value = extraInfo.birthday;
  document.getElementById("inputRole").value = extraInfo.role;
  document.getElementById("inputGoal").value = extraInfo.goal;

  // Cài đặt công tắc
  document.getElementById("setRemind").checked = extraInfo.remind;
  document.getElementById("setSound").checked = extraInfo.sound;
  document.getElementById("setEmail").checked = extraInfo.emailWeekly;

  // Hiển thị danh sách từ đã học & ảnh đại diện đã lưu
  showLearnedWords();
  showAvatar();
}

function showLearnedWords() {
  const list = progress.learnedList || [];
  const grid = document.getElementById("learnedGrid");
  document.getElementById("learnedSummary").textContent = list.length + " từ đã được đánh dấu nhớ";
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = '<p class="empty-text">Bạn chưa học từ nào. Hãy vào trang Chủ đề để bắt đầu học nhé!</p>';
    return;
  }

  // Hiện tối đa 6 từ mới nhất
  const recent = list.slice(-6).reverse();
  for (let i = 0; i < recent.length; i++) {
    const item = document.createElement("div");
    item.className = "word-item";
    item.innerHTML = "<strong>" + recent[i] + "</strong><span>✓ Đã học</span>";
    grid.appendChild(item);
  }
}

// 4. ĐỔI ẢNH ĐẠI DIỆN TỪ MÁY TÍNH
function changeAvatar(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    localStorage.setItem(avatarKey, e.target.result);
    showAvatar();
  };
  reader.readAsDataURL(file);
}

// 5. CHỈNH SỬA & LƯU THÔNG TIN
let isEditing = false;

function toggleEdit() {
  const btn = document.getElementById("btnEdit");
  const fields = ["inputName", "inputPhone", "inputBirthday", "inputRole", "inputGoal"];

  if (!isEditing) {
    isEditing = true;
    for (let i = 0; i < fields.length; i++) {
      document.getElementById(fields[i]).disabled = false;
    }
    btn.textContent = "Lưu thông tin";
  } else {
    isEditing = false;
    user.name = document.getElementById("inputName").value.trim() || user.name;
    extraInfo.phone = document.getElementById("inputPhone").value.trim();
    extraInfo.birthday = document.getElementById("inputBirthday").value.trim();
    extraInfo.role = document.getElementById("inputRole").value.trim();
    extraInfo.goal = document.getElementById("inputGoal").value.trim();

    localStorage.setItem("hoccungtoi_user", JSON.stringify(user));
    localStorage.setItem(profileKey, JSON.stringify(extraInfo));

    for (let i = 0; i < fields.length; i++) {
      document.getElementById(fields[i]).disabled = true;
    }
    btn.textContent = "Chỉnh sửa thông tin";
    loadAccount();
  }
}

function saveSettings() {
  extraInfo.remind = document.getElementById("setRemind").checked;
  extraInfo.sound = document.getElementById("setSound").checked;
  extraInfo.emailWeekly = document.getElementById("setEmail").checked;
  localStorage.setItem(profileKey, JSON.stringify(extraInfo));
}

// 6. MENU THẢ XUỐNG & ĐĂNG XUẤT
function toggleMenu() {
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
loadAccount();