const vocabList = [
  { word: "resilient", phonetic: "/rɪˈzɪliənt/ · adj", meaning: "kiên cường, mau phục hồi", example: "She stayed resilient after the setback." },
  { word: "serendipity", phonetic: "/ˌserənˈdɪpəti/ · noun", meaning: "sự tình cờ may mắn", example: "Finding that book was pure serendipity." },
  { word: "eloquent", phonetic: "/ˈeləkwənt/ · adj", meaning: "hùng hồn, có sức thuyết phục", example: "He gave an eloquent speech at the conference." }
];

let currentCardIndex = 0;
const flashcardBox = document.getElementById("flashcardBox");
const cardWord = document.getElementById("cardWord");
const cardPhonetic = document.getElementById("cardPhonetic");
const cardMeaning = document.getElementById("cardMeaning");
const cardExample = document.getElementById("cardExample");
const dots = document.querySelectorAll(".dot-indicator");
const speakBtn = document.getElementById("speakBtn");

flashcardBox.addEventListener("click", (e) => {
  if (e.target.closest("#speakBtn")) return;
  currentCardIndex = (currentCardIndex + 1) % vocabList.length;
  const item = vocabList[currentCardIndex];
  cardWord.textContent = item.word;
  cardPhonetic.textContent = item.phonetic;
  cardMeaning.textContent = item.meaning;
  cardExample.textContent = item.example;
  dots.forEach((dot, idx) => {
    dot.classList.toggle("bg-[#2563eb]", idx === currentCardIndex);
    dot.classList.toggle("bg-slate-200", idx !== currentCardIndex);
  });
});

speakBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(vocabList[currentCardIndex].word);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
});

// Ẩn / Hiện mật khẩu
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const eyeOpen = document.getElementById("eyeOpen");
const eyeClosed = document.getElementById("eyeClosed");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  eyeOpen.classList.toggle("hidden", !isPassword);
  eyeClosed.classList.toggle("hidden", isPassword);
});

// Chuyển đổi Đăng nhập / Đăng ký
let isRegisterMode = false;
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const nameFieldWrapper = document.getElementById("nameFieldWrapper");
const loginOptions = document.getElementById("loginOptions");
const submitBtn = document.getElementById("submitBtn");
const switchPrompt = document.getElementById("switchPrompt");
const switchModeBtn = document.getElementById("switchModeBtn");
const formMessage = document.getElementById("formMessage");

switchModeBtn.addEventListener("click", () => {
  isRegisterMode = !isRegisterMode;
  formMessage.classList.add("hidden");
  if (isRegisterMode) {
    formTitle.textContent = "Tạo tài khoản mới";
    formSubtitle.textContent = "Bắt đầu hành trình chinh phục từ vựng tiếng Anh.";
    nameFieldWrapper.classList.remove("hidden");
    loginOptions.classList.add("hidden");
    submitBtn.textContent = "Đăng ký";
    switchPrompt.textContent = "Đã có tài khoản?";
    switchModeBtn.textContent = "Đăng nhập";
  } else {
    formTitle.textContent = "Chào mừng trở lại";
    formSubtitle.textContent = "Đăng nhập để tiếp tục học từ vựng của bạn.";
    nameFieldWrapper.classList.add("hidden");
    loginOptions.classList.remove("hidden");
    submitBtn.textContent = "Đăng nhập";
    switchPrompt.textContent = "Chưa có tài khoản?";
    switchModeBtn.textContent = "Đăng ký ngay";
  }
});

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.classList.remove("hidden", "text-red-600", "text-emerald-700");
  formMessage.classList.add(type === "error" ? "text-red-600" : "text-emerald-700");
}

function redirectToIndex(displayName, email) {
  localStorage.setItem("hoccungtoi_user", JSON.stringify({
    name: displayName,
    email: email
  }));
  setTimeout(() => {
    window.location.href = "index.html";
  }, 500);
}

// Submit Form
document.getElementById("authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = passwordInput.value;
  const fullName = document.getElementById("fullName").value.trim();

  if (isRegisterMode && !fullName) {
    showMessage("Vui lòng nhập họ và tên của bạn.", "error");
    return;
  }
  if (!email || !email.includes("@")) {
    showMessage("Vui lòng nhập địa chỉ email hợp lệ.", "error");
    return;
  }
  if (password.length < 6) {
    showMessage("Mật khẩu phải có ít nhất 6 ký tự.", "error");
    return;
  }

  const displayName = isRegisterMode ? fullName : email.split("@")[0];
  showMessage("Đăng nhập thành công! Đang chuyển sang Trang chủ...", "success");
  redirectToIndex(displayName, email);
});

// Nút Google / Facebook
document.getElementById("googleBtn").addEventListener("click", () => {
  showMessage("Đang kết nối với tài khoản Google...", "success");
  redirectToIndex("Hoàng Nam", "hoangnam@gmail.com");
});

document.getElementById("facebookBtn").addEventListener("click", () => {
  showMessage("Đang kết nối với tài khoản Facebook...", "success");
  redirectToIndex("Hoàng Nam", "hoangnam@facebook.com");
});

// Modal Quên mật khẩu
const forgotModal = document.getElementById("forgotModal");
document.getElementById("forgotBtn").addEventListener("click", () => {
  forgotModal.classList.remove("hidden");
  forgotModal.classList.add("flex");
});
document.getElementById("closeModalBtn").addEventListener("click", () => {
  forgotModal.classList.add("hidden");
  forgotModal.classList.remove("flex");
});
document.getElementById("sendResetBtn").addEventListener("click", () => {
  const resetEmail = document.getElementById("resetEmail").value.trim();
  if (!resetEmail || !resetEmail.includes("@")) {
    alert("Vui lòng nhập email hợp lệ.");
    return;
  }
  forgotModal.classList.add("hidden");
  forgotModal.classList.remove("flex");
  showMessage(`Liên kết đặt lại mật khẩu đã được gửi tới ${resetEmail}.`, "success");
});