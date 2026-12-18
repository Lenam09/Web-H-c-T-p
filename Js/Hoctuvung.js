// 1. DỮ LIỆU TỪ VỰNG (ĐỦ 5 CHỦ ĐỀ, MỖI CHỦ ĐỀ 20 TỪ = 100 TỪ)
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
      { word: "respond", phonetic: "/rɪˈspɒnd/", type: "Động từ", meaning: "phản hồi", en: "She will respond to your email soon.", vi: "Cô ấy sẽ sớm phản hồi email của bạn." },
      { word: "introduce", phonetic: "/ˌɪn.trəˈdjuːs/", type: "Động từ", meaning: "giới thiệu", en: "Let me introduce my friend.", vi: "Để tôi giới thiệu bạn của tôi." },
      { word: "listen", phonetic: "/ˈlɪs.ən/", type: "Động từ", meaning: "lắng nghe", en: "Please listen carefully.", vi: "Vui lòng lắng nghe cẩn thận." },
      { word: "repeat", phonetic: "/rɪˈpiːt/", type: "Động từ", meaning: "lặp lại", en: "Could you repeat that?", vi: "Bạn có thể lặp lại điều đó không?" },
      { word: "share", phonetic: "/ʃeər/", type: "Động từ", meaning: "chia sẻ", en: "Feel free to share your thoughts.", vi: "Hãy thoải mái chia sẻ suy nghĩ của bạn." },
      { word: "understand", phonetic: "/ˌʌn.dəˈstænd/", type: "Động từ", meaning: "hiểu", en: "I understand your point.", vi: "Tôi hiểu ý của bạn." },
      { word: "invite", phonetic: "/ɪnˈvaɪt/", type: "Động từ", meaning: "mời", en: "I want to invite you to the party.", vi: "Tôi muốn mời bạn đến bữa tiệc." },
      { word: "promise", phonetic: "/ˈprɒm.ɪs/", type: "Động từ", meaning: "hứa", en: "I promise to call you back.", vi: "Tôi hứa sẽ gọi lại cho bạn." },
      { word: "thank", phonetic: "/θæŋk/", type: "Động từ", meaning: "cảm ơn", en: "Thank you for your help.", vi: "Cảm ơn bạn đã giúp đỡ." },
      { word: "welcome", phonetic: "/ˈwel.kəm/", type: "Động từ", meaning: "chào đón", en: "You are always welcome here.", vi: "Bạn luôn được chào đón ở đây." },
      { word: "advice", phonetic: "/ədˈvaɪs/", type: "Danh từ", meaning: "lời khuyên", en: "Thanks for your good advice.", vi: "Cảm ơn lời khuyên hữu ích của bạn." }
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
      { word: "deploy", phonetic: "/dɪˈplɔɪ/", type: "Động từ", meaning: "triển khai", en: "We will deploy the app today.", vi: "Chúng tôi sẽ triển khai ứng dụng hôm nay." },
      { word: "hardware", phonetic: "/ˈhɑːrd.weər/", type: "Danh từ", meaning: "phần cứng", en: "The hardware needs an upgrade.", vi: "Phần cứng cần được nâng cấp." },
      { word: "website", phonetic: "/ˈweb.saɪt/", type: "Danh từ", meaning: "trang web", en: "Our website loads very fast.", vi: "Trang web của chúng tôi tải rất nhanh." },
      { word: "password", phonetic: "/ˈpɑːs.wɜːrd/", type: "Danh từ", meaning: "mật khẩu", en: "Use a strong password.", vi: "Hãy sử dụng một mật khẩu mạnh." },
      { word: "update", phonetic: "/ʌpˈdeɪt/", type: "Động từ", meaning: "cập nhật", en: "Don't forget to update the app.", vi: "Đừng quên cập nhật ứng dụng." },
      { word: "keyboard", phonetic: "/ˈkiː.bɔːrd/", type: "Danh từ", meaning: "bàn phím", en: "My keyboard is wireless.", vi: "Bàn phím của tôi không dây." },
      { word: "download", phonetic: "/ˌdaʊnˈləʊd/", type: "Động từ", meaning: "tải xuống", en: "You can download the file here.", vi: "Bạn có thể tải tệp xuống tại đây." },
      { word: "upload", phonetic: "/ʌpˈləʊd/", type: "Động từ", meaning: "tải lên", en: "Upload your photo now.", vi: "Hãy tải ảnh của bạn lên ngay." },
      { word: "screen", phonetic: "/skriːn/", type: "Danh từ", meaning: "màn hình", en: "Look at the screen.", vi: "Hãy nhìn vào màn hình." },
      { word: "folder", phonetic: "/ˈfəʊl.dər/", type: "Danh từ", meaning: "thư mục", en: "Put all images in one folder.", vi: "Đặt tất cả hình ảnh vào một thư mục." },
      { word: "virus", phonetic: "/ˈvaɪ.rəs/", type: "Danh từ", meaning: "vi-rút máy tính", en: "This software protects from viruses.", vi: "Phần mềm này bảo vệ khỏi vi-rút." }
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
      { word: "book", phonetic: "/bʊk/", type: "Động từ", meaning: "đặt trước", en: "I want to book a room.", vi: "Tôi muốn đặt một phòng." },
      { word: "flight", phonetic: "/flaɪt/", type: "Danh từ", meaning: "chuyến bay", en: "My flight leaves at 8 AM.", vi: "Chuyến bay của tôi khởi hành lúc 8 giờ sáng." },
      { word: "beach", phonetic: "/biːtʃ/", type: "Danh từ", meaning: "bãi biển", en: "Let's walk on the beach.", vi: "Hãy đi dạo trên bãi biển." },
      { word: "mountain", phonetic: "/ˈmaʊn.tɪn/", type: "Danh từ", meaning: "ngọn núi", en: "The mountain view is amazing.", vi: "Khung cảnh ngọn núi thật tuyệt vời." },
      { word: "museum", phonetic: "/mjuːˈziː.əm/", type: "Danh từ", meaning: "bảo tàng", en: "We visited the city museum.", vi: "Chúng tôi đã tham quan bảo tàng thành phố." },
      { word: "taxi", phonetic: "/ˈtæk.si/", type: "Danh từ", meaning: "xe taxi", en: "Let's take a taxi to the station.", vi: "Hãy bắt taxi đến nhà ga." },
      { word: "station", phonetic: "/ˈsteɪ.ʃən/", type: "Danh từ", meaning: "nhà ga", en: "The train station is nearby.", vi: "Nhà ga xe lửa ở ngay gần đây." },
      { word: "camera", phonetic: "/ˈkæm.rə/", type: "Danh từ", meaning: "máy ảnh", en: "Bring your camera for photos.", vi: "Hãy mang máy ảnh để chụp hình nhé." },
      { word: "suitcase", phonetic: "/ˈsuːt.keɪs/", type: "Danh từ", meaning: "vali", en: "My suitcase is too heavy.", vi: "Vali của tôi nặng quá." },
      { word: "tourist", phonetic: "/ˈtʊə.rɪst/", type: "Danh từ", meaning: "khách du lịch", en: "Many tourists visit this town.", vi: "Nhiều khách du lịch đến thăm thị trấn này." },
      { word: "holiday", phonetic: "/ˈhɒl.ɪ.deɪ/", type: "Danh từ", meaning: "kỳ nghỉ", en: "Enjoy your summer holiday!", vi: "Chúc bạn có kỳ nghỉ hè vui vẻ!" }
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
      { word: "healthy", phonetic: "/ˈhel.θi/", type: "Tính từ", meaning: "lành mạnh", en: "Salad is a healthy meal.", vi: "Salad là một bữa ăn lành mạnh." },
      { word: "lunch", phonetic: "/lʌntʃ/", type: "Danh từ", meaning: "bữa trưa", en: "Let's have lunch together.", vi: "Hãy ăn trưa cùng nhau nhé." },
      { word: "dinner", phonetic: "/ˈdɪn.ər/", type: "Danh từ", meaning: "bữa tối", en: "Dinner is ready on the table.", vi: "Bữa tối đã sẵn sàng trên bàn rồi." },
      { word: "sweet", phonetic: "/swiːt/", type: "Tính từ", meaning: "ngọt", en: "This cake is very sweet.", vi: "Cái bánh này rất ngọt." },
      { word: "salty", phonetic: "/ˈsɒl.ti/", type: "Tính từ", meaning: "mặn", en: "The broth is a bit salty.", vi: "Nước dùng hơi mặn một chút." },
      { word: "bitter", phonetic: "/ˈbɪt.ər/", type: "Tính từ", meaning: "đắng", en: "Black coffee tastes bitter.", vi: "Cà phê đen có vị đắng." },
      { word: "sour", phonetic: "/saʊər/", type: "Tính từ", meaning: "chua", en: "Lemons are very sour.", vi: "Quả chanh rất chua." },
      { word: "restaurant", phonetic: "/ˈres.tər.ɒnt/", type: "Danh từ", meaning: "nhà hàng", en: "This is my favorite restaurant.", vi: "Đây là nhà hàng yêu thích của tôi." },
      { word: "chef", phonetic: "/ʃef/", type: "Danh từ", meaning: "đầu bếp", en: "The chef cooks amazing food.", vi: "Người đầu bếp nấu món ăn thật tuyệt." },
      { word: "vegetable", phonetic: "/ˈvedʒ.tə.bəl/", type: "Danh từ", meaning: "rau củ", en: "Eat more green vegetables.", vi: "Hãy ăn nhiều rau xanh hơn." },
      { word: "fruit", phonetic: "/fruːt/", type: "Danh từ", meaning: "trái cây", en: "Fresh fruit is good for you.", vi: "Trái cây tươi rất tốt cho bạn." }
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
      { word: "experience", phonetic: "/ɪkˈspɪə.ri.əns/", type: "Danh từ", meaning: "kinh nghiệm", en: "She has two years of experience.", vi: "Cô ấy có hai năm kinh nghiệm." },
      { word: "office", phonetic: "/ˈɒf.ɪs/", type: "Danh từ", meaning: "văn phòng", en: "I work in a modern office.", vi: "Tôi làm việc trong một văn phòng hiện đại." },
      { word: "client", phonetic: "/ˈklaɪ.ənt/", type: "Danh từ", meaning: "khách hàng", en: "We have a new client today.", vi: "Hôm nay chúng tôi có một khách hàng mới." },
      { word: "teamwork", phonetic: "/ˈtiːm.wɜːrk/", type: "Danh từ", meaning: "làm việc nhóm", en: "Good teamwork brings success.", vi: "Làm việc nhóm tốt mang lại thành công." },
      { word: "schedule", phonetic: "/ˈʃed.juːl/", type: "Danh từ", meaning: "lịch làm việc", en: "Check your schedule first.", vi: "Hãy kiểm tra lịch làm việc của bạn trước." },
      { word: "contract", phonetic: "/ˈkɒn.trækt/", type: "Danh từ", meaning: "hợp đồng", en: "Please sign the contract.", vi: "Vui lòng ký vào hợp đồng." },
      { word: "career", phonetic: "/kəˈrɪər/", type: "Danh từ", meaning: "sự nghiệp", en: "She has a bright career ahead.", vi: "Cô ấy có một sự nghiệp tươi sáng phía trước." },
      { word: "skill", phonetic: "/skɪl/", type: "Danh từ", meaning: "kỹ năng", en: "Coding is a useful skill.", vi: "Lập trình là một kỹ năng hữu ích." },
      { word: "leader", phonetic: "/ˈliː.dər/", type: "Danh từ", meaning: "trưởng nhóm", en: "He is a great team leader.", vi: "Anh ấy là một trưởng nhóm tuyệt vời." },
      { word: "bonus", phonetic: "/ˈbəʊ.nəs/", type: "Danh từ", meaning: "tiền thưởng", en: "Everyone got a year-end bonus.", vi: "Mọi người đều nhận được tiền thưởng cuối năm." },
      { word: "resume", phonetic: "/ˈrez.juː.meɪ/", type: "Danh từ", meaning: "hồ sơ xin việc", en: "Update your resume before applying.", vi: "Cập nhật hồ sơ xin việc trước khi ứng tuyển." }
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

// 2. ĐỌC THÔNG TIN USER & TIẾN ĐỘ TỪ LOCALSTORAGE (DÙNG CHUNG VỚI INDEX.JS)
const user = JSON.parse(localStorage.getItem("hoccungtoi_user"));
const storageKey = "hoccungtoi_progress_" + (user ? user.email : "guest");

const today = new Date().toLocaleDateString("en-CA");

let progress = JSON.parse(localStorage.getItem(storageKey)) || {
  streak: 1,
  date: today,
  learnedList: [],
  memorizedList: [],
  todayCount: 0,
  topics: { giaotiep: 0, cntt: 0, dulich: 0, doan: 0, congviec: 0 }
};

if (progress.date !== today) {
  progress.date = today;
  progress.todayCount = 0;
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

// 3. LƯU & GIỮ NGUYÊN 10 TỪ ĐANG HỌC DỞ (CHƯA XONG THÌ KHÔNG ĐỔI)
const currentTopic = wordData[topicKey];
const sessionKey = "hoccungtoi_session_" + topicKey + "_" + (user ? user.email : "guest");

let savedSession = JSON.parse(localStorage.getItem(sessionKey));
let words = [];

// Kiểm tra xem bộ 10 từ đang lưu còn từ nào CHƯA học không
if (savedSession && savedSession.length > 0) {
  const hasUnlearned = savedSession.some(function (word) {
    return !progress.learnedList.includes(word);
  });

  if (hasUnlearned) {
    // Chưa học xong cả 10 từ -> GIỮ NGUYÊN bộ 10 từ đó
    words = currentTopic.list.filter(function (item) {
      return savedSession.includes(item.word);
    });
  }
}

// Nếu chưa có bộ từ cũ HOẶC đã học xong cả 10 từ -> Bốc 10 từ MỚI
if (words.length === 0) {
  const unlearnedWords = currentTopic.list.filter(function (item) {
    return !progress.learnedList.includes(item.word);
  });

  if (unlearnedWords.length >= 10) {
    words = shuffleWords(unlearnedWords).slice(0, 10);
  } else if (unlearnedWords.length > 0) {
    words = shuffleWords(unlearnedWords);
  } else {
    words = shuffleWords(currentTopic.list).slice(0, 10);
  }

  const sessionWordNames = words.map(function (item) {
    return item.word;
  });
  localStorage.setItem(sessionKey, JSON.stringify(sessionWordNames));
}

let currentIndex = 0;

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

// 4. HIỂN THỊ TỪ VỰNG & DANH SÁCH SỐ
function showWord() {
  const item = words[currentIndex];
  document.getElementById("wordType").textContent = item.type;
  document.getElementById("wordText").textContent = item.word;
  document.getElementById("wordPhonetic").textContent = item.phonetic;
  document.getElementById("wordMeaning").textContent = item.meaning;
  document.getElementById("exampleEn").textContent = item.en;
  document.getElementById("exampleVi").textContent = item.vi;

  document.getElementById("frontSide").classList.remove("hide");
  document.getElementById("backSide").classList.add("hide");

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
  const currentToday = new Date().toLocaleDateString("en-CA");

  if (progress.date !== currentToday) {
    progress.date = currentToday;
    progress.todayCount = 0;
  }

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

// 5. MENU THẢ XUỐNG (DROPDOWN) & ĐĂNG XUẤT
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
// HIỂN THỊ ẢNH ĐẠI DIỆN ĐỒNG BỘ TỪ TRANG TÀI KHOẢN
const currentUser = JSON.parse(localStorage.getItem("hoccungtoi_user"));
const savedAvatar = localStorage.getItem("hoccungtoi_avatar_" + (currentUser ? currentUser.email : "guest"));
const navAvatar = document.getElementById("userAvatar") || document.getElementById("userShortName");
if (savedAvatar && navAvatar) {
  navAvatar.innerHTML = '<img src="' + savedAvatar + '" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />';
}