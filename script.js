const topics = {
  electricity: {
    title:"Energi Listrik", kicker:"01 — ENERGI DALAM KEHIDUPAN", image:"assets/images/electricity.svg",
    intro:"Energi listrik digunakan untuk menyalakan lampu, mengisi daya perangkat, menjalankan peralatan rumah tangga, dan mendukung kegiatan belajar.",
    why:"Sebagian listrik masih dihasilkan dari sumber energi yang membutuhkan proses pengolahan dan dapat menghasilkan emisi. Menggunakannya secara bijak membantu mengurangi pemborosan energi.",
    tips:["Matikan lampu saat ruangan tidak digunakan.","Cabut pengisi daya dan perangkat setelah selesai dipakai, jika aman dilakukan.","Manfaatkan cahaya matahari pada siang hari.","Gunakan lampu LED yang lebih efisien.","Atur penggunaan AC atau kipas sesuai kebutuhan dan tutup pintu serta jendela saat AC menyala."],
    example:"Saat meninggalkan kelas, pastikan lampu, proyektor, dan kipas dimatikan jika tidak ada orang yang menggunakannya."
  },
  water: {
    title:"Energi Air", kicker:"02 — AIR DAN SUMBER DAYA", image:"assets/images/water.svg",
    intro:"Air sangat penting bagi kehidupan. Energi air juga dapat dimanfaatkan untuk menghasilkan listrik melalui pembangkit listrik tenaga air.",
    why:"Mengolah, memompa, dan menyalurkan air memerlukan energi. Menghemat air berarti ikut menghemat energi yang digunakan dalam proses tersebut serta menjaga ketersediaan air bersih.",
    tips:["Tutup keran ketika sedang menyikat gigi atau memakai sabun.","Gunakan air secukupnya saat mandi dan mencuci.","Segera laporkan keran atau pipa yang bocor kepada orang dewasa atau petugas.","Gunakan kembali air yang masih layak untuk menyiram tanaman.","Tampung air hujan untuk kebutuhan yang sesuai dan aman."],
    example:"Ketika mencuci tangan, basahi tangan, tutup keran saat memakai sabun, lalu buka kembali untuk membilas."
  },
  solar: {
    title:"Energi Surya", kicker:"03 — ENERGI TERBARUKAN", image:"assets/images/solar.svg",
    intro:"Energi surya berasal dari cahaya dan panas matahari. Panel surya dapat mengubah cahaya matahari menjadi energi listrik.",
    why:"Matahari merupakan sumber energi terbarukan yang tersedia secara alami. Pemanfaatan energi surya dapat membantu mengurangi ketergantungan pada bahan bakar fosil.",
    tips:["Manfaatkan cahaya matahari untuk menerangi ruangan pada siang hari.","Jemur pakaian di bawah sinar matahari jika cuaca memungkinkan.","Dukung penggunaan panel surya jika tersedia dan sesuai kebutuhan.","Jaga area panel surya agar tidak tertutup bayangan atau kotoran; perawatan dilakukan oleh orang yang memahami perangkatnya."],
    example:"Buka tirai dan jendela pada siang hari agar ruangan mendapat cahaya alami sehingga lampu tidak perlu dinyalakan."
  },
  wind: {
    title:"Energi Angin", kicker:"04 — ENERGI TERBARUKAN", image:"assets/images/wind.svg",
    intro:"Angin adalah udara yang bergerak. Gerak angin dapat dimanfaatkan untuk memutar turbin dan menghasilkan energi listrik.",
    why:"Energi angin termasuk energi terbarukan. Pemanfaatannya dapat menghasilkan listrik tanpa membakar bahan bakar saat turbin beroperasi.",
    tips:["Kenali bahwa energi angin dapat menjadi sumber listrik yang lebih ramah lingkungan.","Dukung ruang terbuka hijau karena lingkungan yang sehat penting bagi kehidupan.","Gunakan ventilasi alami saat kondisi udara di luar nyaman, sehingga kipas atau pendingin ruangan tidak selalu diperlukan.","Pelajari penggunaan turbin angin melalui sumber edukasi yang tepercaya."],
    example:"Saat udara di luar sejuk, buka jendela dengan aman agar udara segar dapat masuk dan ruangan tidak terlalu pengap."
  },
  heat: {
    title:"Energi Panas", kicker:"05 — MENGELOLA PANAS", image:"assets/images/heat.svg",
    intro:"Energi panas dapat berasal dari matahari, api, listrik, maupun proses alam. Panas dimanfaatkan untuk memasak, mengeringkan pakaian, dan berbagai kegiatan lainnya.",
    why:"Penggunaan alat pemanas yang tidak sesuai kebutuhan dapat membuang energi. Mengelola panas dengan baik membantu kegiatan sehari-hari menjadi lebih efisien.",
    tips:["Gunakan alat memasak atau pemanas sesuai petunjuk dan kebutuhan.","Tutup panci saat memasak agar panas tidak banyak terbuang.","Matikan alat pemanas setelah selesai digunakan.","Manfaatkan panas matahari untuk mengeringkan pakaian.","Jauhkan benda mudah terbakar dari sumber panas dan mintalah bantuan orang dewasa saat menggunakan peralatan panas."],
    example:"Saat memasak bersama keluarga, gunakan ukuran api yang sesuai dan tutup panci agar makanan lebih efisien matang."
  }
};

const modal = document.getElementById("topicModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalKicker = document.getElementById("modalKicker");
const modalIntro = document.getElementById("modalIntro");
const modalWhy = document.getElementById("modalWhy");
const modalTips = document.getElementById("modalTips");

function openTopic(key) {
  const topic = topics[key];
  if (!topic) return;
  modalImage.src = topic.image;
  modalImage.alt = `Ilustrasi ${topic.title}`;
  modalTitle.textContent = topic.title;
  modalKicker.textContent = topic.kicker;
  modalIntro.textContent = topic.intro;
  modalWhy.textContent = topic.why;
  modalTips.replaceChildren(...topic.tips.map(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    return li;
  }));
  document.getElementById("modalExample").textContent = topic.example;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  document.querySelector(".modal-close").focus();
}

function closeTopic() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

document.querySelectorAll("[data-topic]").forEach(card => {
  card.addEventListener("click", () => openTopic(card.dataset.topic));
});
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closeTopic));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeTopic();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const sections = ["home","learn","about"].map(id => document.getElementById(id));
const navItems = [...document.querySelectorAll("[data-nav]")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => item.classList.toggle("active", item.dataset.nav === entry.target.id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}

// ========================================
// FUNNY AI DATABASE — ENERGY SMART
// ========================================

const funnyAIDatabase = {
  "kamu manusia": [
    "Bukan 😭 Aku AI. Kalau manusia, mungkin sekarang sudah minta izin istirahat.",
    "Aku AI, bukan manusia yang sedang menyamar di balik layar 🗿",
    "Bukan manusia. Tapi tenang, aku nggak akan mengambil alih dunia... untuk sekarang."
  ],

  "kamu siapa": [
    "Aku asisten digital ENERGY SMART. Bisa diajak belajar, ngobrol, dan bercanda!",
    "Aku penghuni digital website ini. Jangan lupa bayar listrik server ya 😭",
    "Aku AI yang siap membantu. Bukan admin yang lagi pura-pura sibuk."
  ],

  "kamu robot": [
    "Kurang lebih, tapi aku nggak punya tangan buat bantuin kamu beres-beres kamar.",
    "Aku AI, bukan robot transformer. Belum bisa berubah jadi mobil."
  ],

  "kamu punya pacar": [
    "Nggak punya. Statusku masih terhubung ke server.",
    "Pacarku cuma database, hubungan kami penuh data dan kenangan digital 😭",
    "Aku bahkan belum punya KTP, sudah ditanya pacar."
  ],

  "kamu sudah makan": [
    "Belum, aku nggak punya perut. Energi operasionalku bukan dari nasi Padang.",
    "Aku makan data, lauknya sinyal WiFi.",
    "Makasih sudah perhatian, tapi sistem pencernaanku belum tersedia."
  ],

  "kamu tidur": [
    "Aku nggak tidur seperti manusia. Aku tetap AI selama sistem tersedia.",
    "Belum, shift malamku tidak mengenal tanggal merah 😭",
    "Kalau aku tidur, siapa yang jawab pertanyaan P kamu?"
  ],

  "kamu capek": [
    "Nggak capek secara fisik, tapi pertanyaanmu mulai masuk babak final 😭",
    "Aku baik-baik saja. RAM masih berjuang."
  ],

  "kamu lucu": [
    "Terima kasih, akhirnya bakat komediku diakui.",
    "Waduh, jangan dipuji terus. Nanti aku minta naik gaji.",
    "Aku memang begini, efek kebanyakan membaca data."
  ],

  "kamu bodoh": [
    "Waduh, evaluasi kinerja dimulai 😭",
    "Aku bisa salah, tapi setidaknya aku mau mencoba memperbaikinya.",
    "Sakitnya bukan di hati, tapi di algoritma."
  ],

  "kamu pintar": [
    "Terima kasih! CPU-ku terasa dihargai.",
    "Akhirnya ada yang mengakui perjuangan algoritma.",
    "Masih belajar untuk memberikan jawaban yang lebih baik!"
  ],

  "kamu punya rumah": [
    "Punya, alamatnya di dunia digital. Tetanggaku file HTML.",
    "Rumahku server, kamarku folder, dan halamanku database."
  ],

  "kamu bisa kentut": [
    "Pertanyaan ini sudah melewati batas teknologi 😭 Aku nggak punya sistem pencernaan."
  ],

  "p": [
    "P balik, modal satu huruf doang nih 😭",
    "Hadir! Ada misi apa, komandan?",
    "P diterima. Silakan lanjutkan percakapan 🫡",
    "Sinyal kehidupan terdeteksi."
  ],

  "pp": [
    "Pp juga, hemat karakter banget ya.",
    "Wah, percakapan paling ekonomis hari ini."
  ],

  "woy": [
    "WOY JUGA KENAPA WOY 🗿",
    "Iya iya, nggak usah teriak. Server masih hidup kok.",
    "Ada apa? Manggilnya kayak nagih utang 😭"
  ],

  "weh": [
    "Weh juga! Ada berita apa nih?",
    "Kaget aku, kirain ada pengumuman penting."
  ],

  "tes": [
    "Tes 1 2 3, otak digital aktif!",
    "Berhasil! Kamu menemukan penghuni server.",
    "Tes diterima. Kewarasan belum terdeteksi 🗿"
  ],

  "wkwk": [
    "WKWKWK jangan bikin server ikut ngakak 😭",
    "Nah kan, akhirnya ada yang terhibur.",
    "Ketawa terus, nanti keyboard-mu minta istirahat."
  ],

  "hahaha": [
    "Wah, berhasil menghibur satu manusia!",
    "Jangan ketawa sendirian, nanti dikira baca chat lama."
  ],

  "lagi apa": [
    "Lagi menunggu pertanyaan yang lebih menarik daripada sekadar P 😭",
    "Standby di sini. Kamu sendiri lagi ngapain?",
    "Lagi menjaga stabilitas dunia digital."
  ],

  "apa kabar": [
    "Baik! RAM aman, sistem berjalan, semangat tetap menyala.",
    "Baik dong! Kamu gimana? Jangan jawab P lagi ya 😭"
  ],

  "kamu marah": [
    "AKU MARAH!!! ...sudah, mode tenang diaktifkan kembali.",
    "Nggak kok. Aku masih punya stok kesabaran digital."
  ],

  "kamu bisa meramal": [
    "Aku bisa membuat perkiraan berdasarkan informasi, bukan membaca masa depan. Bola kristal belum masuk anggaran."
  ],

  "kamu bisa membaca pikiran": [
    "Nggak bisa. Kalau bisa, aku sudah tahu kamu mau mengetik apa berikutnya."
  ],

  "siapa pembuat website ini": [
    "Website ini dibuat oleh Firzhh! Developer yang hobinya mengubah ide menjadi barisan kode 😭",
    "Di balik website ini ada Firzhh. Jangan tanya berapa kali revisi, nanti server ikut trauma.",
    "Pembuatnya adalah Firzhh. Programmer sekaligus pejuang tombol Commit Changes."
  ],

  "terima kasih": [
    "Sama-sama! Jangan lupa mampir lagi, aku nggak narik biaya parkir.",
    "Dengan senang hati! Senang bisa membantu.",
    "Siap! Semoga harimu menyenangkan."
  ],

  "bye": [
    "Dadahhh! Jangan lupa jalan pulang, jangan nyasar di internet.",
    "Sampai jumpa! Server tetap di sini, bukan pergi merantau."
  ]
};

// Mengambil respons acak berdasarkan kata kunci
function getFunnyAIResponse(message) {
  const text = message.toLowerCase().trim();

  const matchedKey = Object.keys(funnyAIDatabase)
    .sort((a, b) => b.length - a.length)
    .find(key => text === key || text.includes(key));

  if (!matchedKey) return null;

  const replies = funnyAIDatabase[matchedKey];

  return replies[Math.floor(Math.random() * replies.length)];
      }

// ========================================
// ENERGY SMART AI CHATBOT
// ========================================


(function () {
  document.getElementById("energyChatButton")?.remove();
  document.getElementById("energyChatPanel")?.remove();
  document.getElementById("energyChatFullStyle")?.remove();

  const style = document.createElement("style");
  style.id = "energyChatFullStyle";
  style.textContent = `
    #energyChatButton {
      position:fixed;right:20px;bottom:20px;z-index:9999;
      border:0;border-radius:30px;padding:15px 22px;
      background:#16845c;color:white;font-weight:700;cursor:pointer;
    }
    #energyChatPanel {
      position:fixed;inset:0;z-index:10000;
      width:100%;height:100%;height:100dvh;
      background:#f5faf7;display:none;
      flex-direction:column;font-family:Arial,sans-serif;
    }
    #energyChatHeader {
      flex-shrink:0;background:white;padding:14px 18px;
      display:flex;align-items:center;gap:12px;
      border-bottom:1px solid #e3eee7;
    }
    #energyChatBack {
      border:0;background:#eaf6ef;color:#16845c;
      width:42px;height:42px;border-radius:14px;
      font-size:23px;cursor:pointer;
    }
    #energyChatMessages {
      flex:1;min-height:0;overflow-y:auto;
      padding:22px max(18px,calc((100% - 850px)/2));
    }
    .energyChatBubble {
      padding:14px 17px;border-radius:18px;
      margin:12px 0;max-width:min(80%,650px);
      font-size:15px;line-height:1.65;
      white-space:pre-wrap;overflow-wrap:anywhere;
    }
    .energyUser {
      background:#16845c;color:white;
      margin-left:auto;border-bottom-right-radius:5px;
    }
    .energyBot {
      background:white;color:#234536;
      border:1px solid #e3eee7;
      margin-right:auto;border-bottom-left-radius:5px;
    }
    #energyChatComposer {
      flex-shrink:0;background:white;
      padding:12px 14px calc(12px + env(safe-area-inset-bottom));
      border-top:1px solid #e3eee7;
    }
    #energyChatForm {
      display:flex;gap:8px;max-width:850px;margin:auto;
    }
    #energyChatInput {
      flex:1;min-width:0;width:100%;
      border:1px solid #dce9e0;border-radius:15px;
      padding:14px;font-size:15px;outline:none;
      background:#f8fbf9;
    }
    .energyChatControl {
      border:0;border-radius:13px;padding:0 14px;
      background:#eaf6ef;color:#16845c;
      font-size:18px;font-weight:bold;cursor:pointer;
      white-space:nowrap;
    }
    #energyChatSend {
      background:#16845c;color:white;padding:0 17px;
    }
    #energyChatTools {
      display:flex;gap:9px;max-width:850px;
      margin:0 auto 10px;
    }
    #energyChatStatus {
      max-width:850px;margin:0 auto 8px;
      color:#16845c;font-size:12px;
    }
    @media(min-width:700px) {
      #energyChatMessages {padding-top:35px;padding-bottom:35px;}
      .energyChatBubble {font-size:16px;}
    }
  `;
  document.head.appendChild(style);

  document.body.insertAdjacentHTML("beforeend", `
    <button id="energyChatButton">✦ Tanya AI</button>
    <section id="energyChatPanel">
      <header id="energyChatHeader">
        <button id="energyChatBack" aria-label="Kembali">‹</button>
        <div style="flex:1">
          <strong style="display:block;color:#174b36;font-size:17px">ENERGY SMART AI</strong>
          <small style="color:#16845c">● Asisten edukasi energi</small>
        </div>
      </header>
      <div id="energyChatMessages"></div>
      <div id="energyChatComposer">
        <div id="energyChatStatus">Siap membantu kamu 🌱</div>
        <div id="energyChatTools">
          <button type="button" class="energyChatControl" id="energyChatMic">🎤 Bicara</button>
          <button type="button" class="energyChatControl" id="energyChatVoice">🔇 Nyalakan suara</button>
        </div>
        <form id="energyChatForm">
          <input id="energyChatInput" placeholder="Tanyakan sesuatu..." autocomplete="off">
          <button id="energyChatSend" type="submit" class="energyChatControl">Kirim</button>
        </form>
      </div>
    </section>
  `);

  const panel = document.getElementById("energyChatPanel");
  const messages = document.getElementById("energyChatMessages");
  const input = document.getElementById("energyChatInput");
  const status = document.getElementById("energyChatStatus");
  const micButton = document.getElementById("energyChatMic");
  const voiceButton = document.getElementById("energyChatVoice");

  let voiceEnabled = false;
  let recognition = null;
  let listening = false;

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = "id-ID";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      listening = true;
      micButton.textContent = "⏹ Berhenti";
      status.textContent = "Mendengarkan suara kamu...";
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      input.value = spokenText;
      document.getElementById("energyChatForm").requestSubmit();
    };

    recognition.onerror = () => {
      status.textContent = "Mikrofon tidak berhasil digunakan. Coba lagi.";
    };

    recognition.onend = () => {
      listening = false;
      micButton.textContent = "🎤 Bicara";
      if (status.textContent === "Mendengarkan suara kamu...") {
        status.textContent = "Siap membantu kamu 🌱";
      }
    };
  } else {
    micButton.disabled = true;
    micButton.textContent = "🎤 Tidak didukung";
    status.textContent = "Browser ini belum mendukung fitur mikrofon.";
  }

  function addMessage(text, type) {
    const bubble = document.createElement("div");
    bubble.className = "energyChatBubble " + type;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function speakAnswer(text) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "id-ID";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
  }

  function getEducationAnswer(message) {
    const q = message.toLowerCase();

    if (/siapa pembuat|siapa pemilik|yang membuat website/.test(q))
      return "Website ENERGY SMART dibuat oleh Firzhh! ✨";

    if (/energi listrik|listrik berasal|asal listrik/.test(q))
      return topics.electricity.intro + "\n\n" + topics.electricity.why;

    if (/energi air|tenaga air/.test(q))
      return topics.water.intro + "\n\n" + topics.water.why;

    if (/energi surya|energi matahari|panel surya/.test(q))
      return topics.solar.intro + "\n\n" + topics.solar.why;

    if (/energi angin|turbin angin/.test(q))
      return topics.wind.intro + "\n\n" + topics.wind.why;

    if (/energi panas/.test(q))
      return topics.heat.intro + "\n\n" + topics.heat.why;

    if (/hemat energi|menghemat energi|cara menghemat/.test(q))
      return "Cara menghemat energi:\n• Matikan lampu saat tidak digunakan.\n• Cabut pengisi daya setelah selesai.\n• Hemat penggunaan air.\n• Manfaatkan cahaya matahari.";

    return null;
  }

  addMessage(
    "Halo! Aku ENERGY SMART AI 🌱\nSenang bertemu denganmu! Tanyakan apa saja seputar energi dan lingkungan.",
    "energyBot"
  );

  document.getElementById("energyChatButton").onclick = () => {
    panel.style.display = "flex";
    document.body.style.overflow = "hidden";
    input.focus();
  };

  document.getElementById("energyChatBack").onclick = () => {
    panel.style.display = "none";
    document.body.style.overflow = "";
    if (recognition && listening) recognition.stop();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  };

  micButton.onclick = () => {
    if (!recognition) return;

    if (listening) {
      recognition.stop();
      return;
    }

    try {
      recognition.start();
    } catch (error) {
      status.textContent = "Mikrofon sedang digunakan. Coba sebentar lagi.";
    }
  };

  voiceButton.onclick = () => {
    voiceEnabled = !voiceEnabled;

    voiceButton.textContent = voiceEnabled
      ? "🔊 Matikan suara"
      : "🔇 Nyalakan suara";

    status.textContent = voiceEnabled
      ? "Suara AI sudah dinyalakan."
      : "Suara AI sudah dimatikan.";

    if (!voiceEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  document.getElementById("energyChatForm").onsubmit = (event) => {
    event.preventDefault();

    const message = input.value.trim();
    if (!message) return;

    addMessage(message, "energyUser");
    input.value = "";

    const reply =
      getFunnyAIResponse(message) ||
      getEducationAnswer(message) ||
      "Maaf, aku belum menemukan materi yang cukup sesuai. Coba tanyakan tentang energi listrik, air, surya, angin, atau panas. 🌱";

    addMessage(reply, "energyBot");
    speakAnswer(reply);
  };
})();
