// 1. HIỂN THỊ THÔNG TIN NGƯỜI DÙNG & TIẾN ĐỘ TỪ LOCALSTORAGE
function loadUserInfo() {
  const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));

  if (user) {
    const fullName = user.name || "Học viên";
    const words = fullName.trim().split(" ");
    let shortName = fullName.slice(0, 2).toUpperCase();

    if (words.length >= 2) {
      shortName = (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
    document.getElementById("userAvatar").textContent = shortName;
    document.getElementById("dropdownName").textContent = fullName;
    document.getElementById("dropdownEmail").textContent = user.email || "";

    // Lấy dữ liệu tiến độ dùng chung với index.js
    const storageKey = "hoccungtoi_progress_" + user.email;
    const progress = JSON.parse(localStorage.getItem(storageKey)) || {};

    if (progress.streak) {
      document.getElementById("streakText").textContent = progress.streak + " ngày";
    }

    // Cập nhật thanh tiến độ cho cả 5 chủ đề
    const totals = {
      giaotiep: 120,
      cntt: 150,
      dulich: 110,
      doan: 90,
      congviec: 130
    };
    const englishNames = {
      giaotiep: "Communication",
      cntt: "IT",
      dulich: "Travel",
      doan: "Food",
      congviec: "Work"
    };

    for (let key in totals) {
      const learned = (progress.topics && progress.topics[key]) ? progress.topics[key] : 0;
      const percent = Math.min(100, Math.round((learned / totals[key]) * 100));

      const metaEl = document.getElementById("meta-" + key);
      const barEl = document.getElementById("bar-" + key);

      if (metaEl) {
        metaEl.textContent = "Đã học " + learned + " / " + totals[key] + " từ " + englishNames[key];
      }
      if (barEl) {
        barEl.style.width = percent + "%";
      }
    }
  }
}

// 2. TÌM KIẾM & LỌC CHỦ ĐỀ
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll("#topicsGrid .card");
const countText = document.getElementById("countText");

let currentLevel = "all";

function updateTopicsList() {
  const keyword = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const level = card.getAttribute("data-level");
    const name = card.getAttribute("data-name");

    const matchLevel = (currentLevel === "all") || (level === currentLevel);
    const matchSearch = name.includes(keyword);

    if (matchLevel && matchSearch) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  }

  countText.textContent = "Hiển thị " + visibleCount + " chủ đề";
}

function filterLevel(level, clickedBtn) {
  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].classList.remove("active");
  }
  clickedBtn.classList.add("active");

  currentLevel = level;
  updateTopicsList();
}

searchInput.addEventListener("input", updateTopicsList);

// 3. CHUYỂN TRANG KHI BẤM "BẮT ĐẦU HỌC"
function startTopic(topicKey, topicTitle) {
  // Lưu chủ đề vừa chọn vào bộ nhớ
  localStorage.setItem("selected_topic", topicKey);

  // Chuyển thẳng sang trang Học từ vựng
  window.location.href = "Hoctuvung.html";
}

// 4. MENU THẢ XUỐNG (DROPDOWN) & ĐĂNG XUẤT
function toggleDropdown() {
  document.getElementById("userDropdown").classList.toggle("hide");
}

// Bấm ra ngoài thì tự đóng menu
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
loadUserInfo();

// ĐẶT Ở CUỐI CÙNG CỦA FILE Js/Chude.js
const currentUser = JSON.parse(localStorage.getItem("hoccungtoi_user"));
const savedAvatar = localStorage.getItem("hoccungtoi_avatar_" + (currentUser ? currentUser.email : "guest"));
const avatarBtn = document.querySelector(".avatar");

if (savedAvatar && avatarBtn) {
  avatarBtn.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />';
}