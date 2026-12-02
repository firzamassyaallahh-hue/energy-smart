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
