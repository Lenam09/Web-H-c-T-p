// 1. DỮ LIỆU TỪ VỰNG (ĐỦ 5 CHỦ ĐỀ, MỖI CHỦ ĐỀ 10 TỪ)
const wordData = {
  giaotiep: {
    name: "Giao tiếp",
    list: [
      { word: "clarify", phonetic: "/ˈklær.ə.faɪ/", type: "Động từ", meaning: "làm rõ", en: "Could you clarify what you mean?", vi: "Bạn có thể làm rõ ý của mình không?" },
      { word: "confirm", phonetic: "/kənˈfɜːrm/", type: "Động từ", meaning: "xác nhận", en: "Please confirm your schedule.", vi: "Vui lòng xác nhận lịch trình của bạn." },
      { word: "agree", phonetic: "/əˈɡriː/", type: "Động từ", meaning: "đồng ý", en: "I agree with your idea.", vi: "Tôi đồng ý với ý kiến của bạn." },
      { word: "mention", phonetic: "/ˈmen.ʃən/", type: "Động từ", meaning: "đề cập", en: "She did not mention that.", vi: "Cô ấy đã không đề cập đến điều đó." },
      { word: "explain", phonetic: "/ɪkˈspleɪn/", type: "Động từ", meaning: "giải thích", en: "Let me explain this step.", vi: "Để tôi giải thích bước này." },
      { word: "apologize", phonetic: "/əˈpɒl.ə.dʒaɪz/", type: "Động từ", meaning: "xin lỗi", en: "I apologize for being late.", vi: "Tôi xin lỗi vì đã đến muộn." },
      { word: "suggest", phonetic: "/səˈdʒest/", type: "Động từ", meaning: "gợi ý", en: "What do you suggest we do?", vi: "Bạn gợi ý chúng ta nên làm gì?" },
      { word: "discuss", phonetic: "/dɪˈskʌs/", type: "Động từ", meaning: "thảo luận", en: "Let's discuss this tomorrow.", vi: "Hãy thảo luận việc này vào ngày mai." },
      { word: "polite", phonetic: "/pəˈlaɪt/", type: "Tính từ", meaning: "lịch sự", en: "He is always very polite.", vi: "Anh ấy luôn rất lịch sự." },
      { word: "respond", phonetic: "/rɪˈspɒnd/", type: "Động từ", meaning: "phản hồi", en: "She will respond to your email soon.", vi: "Cô ấy sẽ sớm phản hồi email của bạn." }
    ]
  },
  cntt: {
    name: "Công nghệ thông tin",
    list: [
      { word: "database", phonetic: "/ˈdeɪ.tə.beɪs/", type: "Danh từ", meaning: "cơ sở dữ liệu", en: "We store users in a database.", vi: "Chúng tôi lưu người dùng trong cơ sở dữ liệu." },
      { word: "algorithm", phonetic: "/ˈæl.ɡə.rɪ.ðəm/", type: "Danh từ", meaning: "thuật toán", en: "Quick Sort is a fast algorithm.", vi: "Quick Sort là một thuật toán nhanh." },
      { word: "debug", phonetic: "/ˌdiːˈbʌɡ/", type: "Động từ", meaning: "sửa lỗi", en: "I need to debug this code.", vi: "Tôi cần sửa lỗi đoạn code này." },
      { word: "server", phonetic: "/ˈsɜːr.vər/", type: "Danh từ", meaning: "máy chủ", en: "The server is down right now.", vi: "Máy chủ hiện đang ngừng hoạt động." },
      { word: "backup", phonetic: "/ˈbæk.ʌp/", type: "Danh từ", meaning: "sao lưu", en: "Always keep a backup of your files.", vi: "Luôn giữ một bản sao lưu các tệp của bạn." },
      { word: "network", phonetic: "/ˈnet.wɜːrk/", type: "Danh từ", meaning: "mạng", en: "The network connection is slow.", vi: "Kết nối mạng đang bị chậm." },
      { word: "security", phonetic: "/sɪˈkjʊə.rə.ti/", type: "Danh từ", meaning: "bảo mật", en: "Password security is very important.", vi: "Bảo mật mật khẩu rất quan trọng." },
      { word: "software", phonetic: "/ˈsɒft.weər/", type: "Danh từ", meaning: "phần mềm", en: "Please update the software.", vi: "Vui lòng cập nhật phần mềm." },
      { word: "browser", phonetic: "/ˈbraʊ.zər/", type: "Danh từ", meaning: "trình duyệt", en: "Open this link in your browser.", vi: "Mở đường dẫn này trong trình duyệt của bạn." },
      { word: "deploy", phonetic: "/dɪˈplɔɪ/", type: "Động từ", meaning: "triển khai", en: "We will deploy the app today.", vi: "Chúng tôi sẽ triển khai ứng dụng hôm nay." }
    ]
  },
  dulich: {
    name: "Du lịch",
    list: [
      { word: "passport", phonetic: "/ˈpɑːs.pɔːrt/", type: "Danh từ", meaning: "hộ chiếu", en: "Show your passport here.", vi: "Hãy xuất trình hộ chiếu của bạn ở đây." },
      { word: "itinerary", phonetic: "/aɪˈtɪn.ər.ər.i/", type: "Danh từ", meaning: "lịch trình", en: "Here is our travel itinerary.", vi: "Đây là lịch trình chuyến đi của chúng tôi." },
      { word: "luggage", phonetic: "/ˈlʌɡ.ɪdʒ/", type: "Danh từ", meaning: "hành lý", en: "Keep your luggage safe.", vi: "Hãy giữ hành lý của bạn an toàn." },
      { word: "ticket", phonetic: "/ˈtɪk.ɪt/", type: "Danh từ", meaning: "vé", en: "Don't forget your plane ticket.", vi: "Đừng quên vé máy bay của bạn." },
      { word: "hotel", phonetic: "/həʊˈtel/", type: "Danh từ", meaning: "khách sạn", en: "Our hotel is near the beach.", vi: "Khách sạn của chúng tôi ở gần bãi biển." },
      { word: "souvenir", phonetic: "/ˌsuː.vəˈnɪər/", type: "Danh từ", meaning: "quà lưu niệm", en: "I bought a souvenir for you.", vi: "Tôi đã mua một món quà lưu niệm cho bạn." },
      { word: "airport", phonetic: "/ˈeə.pɔːrt/", type: "Danh từ", meaning: "sân bay", en: "We arrived at the airport early.", vi: "Chúng tôi đã đến sân bay sớm." },
      { word: "map", phonetic: "/mæp/", type: "Danh từ", meaning: "bản đồ", en: "Let's check the map.", vi: "Hãy kiểm tra bản đồ." },
      { word: "guide", phonetic: "/ɡaɪd/", type: "Danh từ", meaning: "hướng dẫn viên", en: "Our tour guide is friendly.", vi: "Hướng dẫn viên du lịch của chúng tôi rất thân thiện." },
      { word: "book", phonetic: "/bʊk/", type: "Động từ", meaning: "đặt trước", en: "I want to book a room.", vi: "Tôi muốn đặt một phòng." }
    ]
  },
  doan: {
    name: "Đồ ăn",
    list: [
      { word: "delicious", phonetic: "/dɪˈlɪʃ.əs/", type: "Tính từ", meaning: "ngon", en: "This soup is delicious.", vi: "Món súp này rất ngon." },
      { word: "menu", phonetic: "/ˈmen.juː/", type: "Danh từ", meaning: "thực đơn", en: "Can I see the menu?", vi: "Cho tôi xem thực đơn được không?" },
      { word: "recipe", phonetic: "/ˈres.ə.pi/", type: "Danh từ", meaning: "công thức nấu ăn", en: "She shared a great recipe.", vi: "Cô ấy đã chia sẻ một công thức tuyệt vời." },
      { word: "fresh", phonetic: "/freʃ/", type: "Tính từ", meaning: "tươi ngon", en: "These vegetables are very fresh.", vi: "Mấy loại rau này rất tươi." },
      { word: "spicy", phonetic: "/ˈspaɪ.si/", type: "Tính từ", meaning: "cay", en: "I like spicy food.", vi: "Tôi thích đồ ăn cay." },
      { word: "breakfast", phonetic: "/ˈbrek.fəst/", type: "Danh từ", meaning: "bữa sáng", en: "I eat bread for breakfast.", vi: "Tôi ăn bánh mì vào bữa sáng." },
      { word: "dessert", phonetic: "/dɪˈzɜːrt/", type: "Danh từ", meaning: "món tráng miệng", en: "Would you like some dessert?", vi: "Bạn có muốn ăn tráng miệng không?" },
      { word: "ingredient", phonetic: "/ɪnˈɡriː.di.ənt/", type: "Danh từ", meaning: "nguyên liệu", en: "Mix all the ingredients together.", vi: "Trộn tất cả các nguyên liệu lại với nhau." },
      { word: "order", phonetic: "/ˈɔːr.dər/", type: "Động từ", meaning: "gọi món", en: "Are you ready to order?", vi: "Bạn đã sẵn sàng gọi món chưa?" },
      { word: "healthy", phonetic: "/ˈhel.θi/", type: "Tính từ", meaning: "lành mạnh", en: "Salad is a healthy meal.", vi: "Salad là một bữa ăn lành mạnh." }
    ]
  },
  congviec: {
    name: "Công việc",
    list: [
      { word: "deadline", phonetic: "/ˈded.laɪn/", type: "Danh từ", meaning: "hạn chót", en: "The deadline is tomorrow.", vi: "Hạn chót là ngày mai." },
      { word: "meeting", phonetic: "/ˈmiː.tɪŋ/", type: "Danh từ", meaning: "cuộc họp", en: "We have a meeting at 9 AM.", vi: "Chúng tôi có cuộc họp lúc 9 giờ sáng." },
      { word: "salary", phonetic: "/ˈsæl.ər.i/", type: "Danh từ", meaning: "lương", en: "He got a higher salary.", vi: "Anh ấy nhận được mức lương cao hơn." },
      { word: "colleague", phonetic: "/ˈkɒl.iːɡ/", type: "Danh từ", meaning: "đồng nghiệp", en: "My colleague helped me finish it.", vi: "Đồng nghiệp đã giúp tôi hoàn thành việc đó." },
      { word: "project", phonetic: "/ˈprɒdʒ.ekt/", type: "Danh từ", meaning: "dự án", en: "This project is almost done.", vi: "Dự án này sắp hoàn thành rồi." },
      { word: "interview", phonetic: "/ˈɪn.tə.vjuː/", type: "Danh từ", meaning: "phỏng vấn", en: "Good luck with your interview!", vi: "Chúc bạn may mắn với buổi phỏng vấn!" },
      { word: "manager", phonetic: "/ˈmæn.ɪ.dʒər/", type: "Danh từ", meaning: "quản lý", en: "Talk to the manager first.", vi: "Hãy nói chuyện với quản lý trước." },
      { word: "report", phonetic: "/rɪˈpɔːrt/", type: "Danh từ", meaning: "báo cáo", en: "Send me the weekly report.", vi: "Gửi cho tôi báo cáo hàng tuần nhé." },
      { word: "task", phonetic: "/tɑːsk/", type: "Danh từ", meaning: "nhiệm vụ", en: "Finish this task before noon.", vi: "Hoàn thành nhiệm vụ này trước buổi trưa." },
      { word: "experience", phonetic: "/ɪkˈspɪə.ri.əns/", type: "Danh từ", meaning: "kinh nghiệm", en: "She has two years of experience.", vi: "Cô ấy có hai năm kinh nghiệm." }
    ]
  }
};

// HÀM ĐẢO NGẪU NHIÊN DANH SÁCH TỪ
function shuffleWords(array) {
  const newList = array.slice();
  for (let i = newList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = newList[i];
    newList[i] = newList[j];
    newList[j] = temp;
  }
  return newList;
}

// Lấy chủ đề đang chọn (mặc định là Giao tiếp)
let topicKey = localStorage.getItem("selected_topic") || "giaotiep";
if (!wordData[topicKey]) {
  topicKey = "giaotiep";
}

const currentTopic = wordData[topicKey];
// Tự động đảo thứ tự từ mỗi lần mở trang / đăng nhập
const words = shuffleWords(currentTopic.list);
let currentIndex = 0;

// 2. ĐỌC THÔNG TIN USER & TIẾN ĐỘ TỪ LOCALSTORAGE
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));
const storageKey = "hoccungtoi_progress_" + (user ? user.email : "guest");
let progress = JSON.parse(localStorage.getItem(storageKey)) || {
  streak: 1,
  learnedList: [],
  memorizedList: [],
  todayCount: 0,
  topics: { giaotiep: 0, cntt: 0, dulich: 0, doan: 0, congviec: 0 }
};

function loadUserInfo() {
  if (user) {
    const fullName = user.name || "Học viên";
    const parts = fullName.trim().split(" ");
    let shortName = fullName.slice(0, 2).toUpperCase();
    if (parts.length >= 2) {
      shortName = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    document.getElementById("userAvatar").textContent = shortName;
    document.getElementById("dropdownName").textContent = fullName;
    document.getElementById("dropdownEmail").textContent = user.email || "";
  }
  document.getElementById("streakText").textContent = (progress.streak || 1) + " ngày";
  document.getElementById("breadcrumbTopic").textContent = currentTopic.name;
  document.getElementById("pageTitle").textContent = "Học Từ Vựng: " + currentTopic.name;
}

// 3. HIỂN THỊ TỪ VỰNG & DANH SÁCH SỐ
function showWord() {
  const item = words[currentIndex];
  document.getElementById("wordType").textContent = item.type;
  document.getElementById("wordText").textContent = item.word;
  document.getElementById("wordPhonetic").textContent = item.phonetic;
  document.getElementById("wordMeaning").textContent = item.meaning;
  document.getElementById("exampleEn").textContent = item.en;
  document.getElementById("exampleVi").textContent = item.vi;

  // Luôn quay về mặt trước khi đổi từ
  document.getElementById("frontSide").classList.remove("hide");
  document.getElementById("backSide").classList.add("hide");

  // Cập nhật thanh tiến độ
  const total = words.length;
  const percent = Math.round(((currentIndex + 1) / total) * 100);
  document.getElementById("currentText").textContent = "Từ " + (currentIndex + 1) + " / " + total;
  document.getElementById("progressBar").style.width = percent + "%";

  updateNumbers();
}

function flipCard() {
  document.getElementById("frontSide").classList.toggle("hide");
  document.getElementById("backSide").classList.toggle("hide");
}

function prevWord() {
  if (currentIndex > 0) {
    currentIndex--;
    showWord();
  }
}

function nextWord() {
  if (currentIndex < words.length - 1) {
    currentIndex++;
    showWord();
  }
}

function markLearned() {
  const word = words[currentIndex].word;
  if (!progress.learnedList.includes(word)) {
    progress.learnedList.push(word);
    progress.todayCount = (progress.todayCount || 0) + 1;
    progress.topics = progress.topics || {};
    progress.topics[topicKey] = (progress.topics[topicKey] || 0) + 1;
    localStorage.setItem(storageKey, JSON.stringify(progress));
  }
  updateNumbers();
}

function updateNumbers() {
  const grid = document.getElementById("numberGrid");
  grid.innerHTML = "";
  let done = 0;

  for (let i = 0; i < words.length; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = i + 1;
    btn.className = "num-btn";

    if (i === currentIndex) btn.classList.add("active");
    if (progress.learnedList.includes(words[i].word)) {
      btn.classList.add("done");
      done++;
    }

    btn.onclick = function () {
      currentIndex = i;
      showWord();
    };
    grid.appendChild(btn);
  }

  document.getElementById("learnedCount").textContent = done;
  document.getElementById("leftCount").textContent = words.length - done;
  document.getElementById("totalCount").textContent = words.length + " từ";

  // Cập nhật dấu tích cho nút "Đã nhớ từ này"
  const btnLearned = document.getElementById("btnLearned");
  if (btnLearned) {
    const currentWord = words[currentIndex].word;
    if (progress.learnedList.includes(currentWord)) {
      btnLearned.textContent = "✓ Đã nhớ từ này";
      btnLearned.style.backgroundColor = "#10b981";
    } else {
      btnLearned.textContent = "Đã nhớ từ này";
      btnLearned.style.backgroundColor = "#059669";
    }
  }
}

// 4. MENU THẢ XUỐNG (DROPDOWN) & ĐĂNG XUẤT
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
loadUserInfo();
showWord();