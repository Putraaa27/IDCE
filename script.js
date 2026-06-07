document.addEventListener("DOMContentLoaded", () => {
  const introScreen = document.getElementById("introScreen");
  const enterBtn = document.getElementById("enterBtn");
  const introMapBtn = document.getElementById("introMapBtn");
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  setTimeout(() => {
    if (introScreen) {
      introScreen.classList.add("ready");
    }
  }, 3600);

  if (enterBtn && introScreen) {
    enterBtn.addEventListener("click", () => {
      introScreen.classList.add("hide");

      setTimeout(() => {
        document.getElementById("home").scrollIntoView({
          behavior: "smooth"
        });
      }, 350);
    });
  }

  if (introMapBtn && introScreen) {
    introMapBtn.addEventListener("click", () => {
      introScreen.classList.add("hide");
      markMission("m9");
    });
  }

  window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu) {
        navMenu.classList.remove("active");
      }
    });
  });

  const revealItems = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const featureData = {
    virtual: {
      title: "Virtual Campus",
      text: "Pengunjung dapat melihat suasana kampus ITSB secara digital dengan tampilan modern, visual gedung utama, dan alur eksplorasi yang mudah dipahami.",
      status: "Campus Mapping Active"
    },
    guide: {
      title: "AI Campus Guide",
      text: "Asisten digital membantu menjawab pertanyaan calon mahasiswa tentang kampus, program studi, fasilitas, lokasi, dan alur pendaftaran.",
      status: "AI Assistant Online"
    },
    student: {
      title: "Student Life Preview",
      text: "Menampilkan gambaran kehidupan mahasiswa, kegiatan kampus, suasana belajar, komunitas, dan aktivitas akademik secara lebih dekat.",
      status: "Student Journey Preview"
    },
    game: {
      title: "Gamification Journey",
      text: "Eksplorasi kampus dibuat seperti misi digital agar calon mahasiswa lebih aktif menjelajah, membuka fitur, dan terdorong untuk registrasi.",
      status: "Mission Mode Ready"
    }
  };

  const tabButtons = document.querySelectorAll(".tab-btn");
  const featureTitle = document.getElementById("featureTitle");
  const featureText = document.getElementById("featureText");
  const featureStatus = document.getElementById("featureStatus");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const data = featureData[button.dataset.tab];

      tabButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      featureTitle.textContent = data.title;
      featureText.textContent = data.text;
      featureStatus.textContent = data.status;

      if (button.dataset.tab === "game") {
        markMission("m1");
      }
    });
  });

  const hotspotData = {
    main: {
      label: "Hotspot Active",
      title: "Gedung Utama ITSB",
      text: "Pusat identitas kampus yang menjadi gerbang utama pengalaman akademik, informasi, dan eksplorasi digital ITSB.",
      list: [
        "Area utama pengenalan kampus",
        "Visual landmark kampus",
        "Titik awal eksplorasi IDCE"
      ]
    },
    classroom: {
      label: "Classroom Preview",
      title: "Ruang Kelas dan Area Akademik",
      text: "Menampilkan gambaran suasana pembelajaran, diskusi, dan aktivitas akademik yang bisa dirasakan calon mahasiswa.",
      list: [
        "Simulasi kelas interaktif",
        "Preview kegiatan belajar",
        "Pengalaman akademik lebih nyata"
      ]
    },
    lab: {
      label: "Academic Facility",
      title: "Lab dan Area Praktik",
      text: "Area yang menggambarkan pembelajaran berbasis praktik, teknologi, data, eksperimen, dan pengembangan skill.",
      list: [
        "Praktik teknologi dan data",
        "Project-based learning",
        "Ruang eksplorasi kemampuan teknis"
      ]
    },
    student: {
      label: "Student Life Area",
      title: "Area Mahasiswa",
      text: "Bagian yang memperlihatkan kegiatan mahasiswa, komunitas, organisasi, diskusi, dan interaksi sosial di kampus.",
      list: [
        "Kegiatan mahasiswa",
        "Komunitas dan organisasi",
        "Suasana kampus yang aktif"
      ]
    },
    admission: {
      label: "Registration Point",
      title: "Admisi dan Pendaftaran",
      text: "Titik yang menghubungkan calon mahasiswa ke proses informasi, konsultasi PMB, dan registrasi minat.",
      list: [
        "Informasi pendaftaran",
        "Konsultasi PMB",
        "Arah menuju registration funnel"
      ]
    }
  };

  const hotspotPoints = document.querySelectorAll(".point");
  const hotspotLabel = document.getElementById("hotspotLabel");
  const hotspotTitle = document.getElementById("hotspotTitle");
  const hotspotText = document.getElementById("hotspotText");
  const hotspotList = document.getElementById("hotspotList");

  hotspotPoints.forEach((point) => {
    point.addEventListener("click", () => {
      const data = hotspotData[point.dataset.hotspot];

      hotspotPoints.forEach((item) => item.classList.remove("active"));
      point.classList.add("active");

      hotspotLabel.textContent = data.label;
      hotspotTitle.textContent = data.title;
      hotspotText.textContent = data.text;

      hotspotList.innerHTML = "";

      data.list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        hotspotList.appendChild(li);
      });

      markMission("m2");
    });
  });

  const aiAnswer = document.getElementById("aiAnswer");
  const questionButtons = document.querySelectorAll(".quick-question button");

  function typeText(target, text) {
    target.textContent = "";

    let index = 0;

    const typing = setInterval(() => {
      target.textContent += text.charAt(index);
      index++;

      if (index >= text.length) {
        clearInterval(typing);
      }
    }, 16);
  }

  questionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      typeText(aiAnswer, button.dataset.answer);
      markMission("m7");
    });
  });

  const missionChecks = document.querySelectorAll(".mission-check");
  const missionBar = document.getElementById("missionBar");
  const missionCounter = document.getElementById("missionCounter");
  const missionTitle = document.getElementById("missionTitle");
  const missionText = document.getElementById("missionText");

  function markMission(id) {
    const mission = document.getElementById(id);

    if (mission) {
      mission.checked = true;
      updateMissionProgress();
    }
  }

  function updateMissionProgress() {
    const total = missionChecks.length;
    const completed = Array.from(missionChecks).filter((item) => item.checked).length;
    const percent = total === 0 ? 0 : (completed / total) * 100;

    if (missionBar) {
      missionBar.style.width = `${percent}%`;
    }

    if (missionCounter) {
      missionCounter.textContent = `${completed}/${total} Completed`;
    }

    if (!missionTitle || !missionText) return;

    if (completed === total) {
      missionTitle.textContent = "Campus Explorer Completed";
      missionText.textContent =
        "Semua misi selesai. Pengunjung sudah melewati alur eksplorasi kampus digital dari awal sampai registration funnel.";
    } else if (completed >= 9) {
      missionTitle.textContent = "Ready to Register";
      missionText.textContent =
        "Pengunjung sudah memahami sebagian besar pengalaman digital kampus dan siap diarahkan ke PMB.";
    } else if (completed >= 5) {
      missionTitle.textContent = "Great Progress";
      missionText.textContent =
        "Pengunjung sudah mulai aktif mengeksplorasi fitur utama IDCE.";
    } else {
      missionTitle.textContent = "Campus Explorer in Progress";
      missionText.textContent =
        "Selesaikan misi untuk melihat status eksplorasi kampus kamu.";
    }
  }

  missionChecks.forEach((check) => {
    check.addEventListener("change", updateMissionProgress);
  });

  const missionSections = [
    { section: document.getElementById("experience"), mission: "m1" },
    { section: document.getElementById("simulation"), mission: "m3" },
    { section: document.getElementById("stories"), mission: "m4" },
    { section: document.getElementById("activity"), mission: "m5" },
    { section: document.getElementById("dashboard"), mission: "m6" },
    { section: document.getElementById("innovation"), mission: "m11" },
    { section: document.getElementById("location"), mission: "m9" }
  ];

  const missionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const match = missionSections.find((item) => item.section === entry.target);

        if (match) {
          markMission(match.mission);
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  missionSections.forEach((item) => {
    if (item.section) {
      missionObserver.observe(item.section);
    }
  });

  const igItsbBtn = document.getElementById("igItsbBtn");
  const igPmbBtn = document.getElementById("igPmbBtn");
  const mapsBtn = document.getElementById("mapsBtn");
  const pmbNavBtn = document.getElementById("pmbNavBtn");
  const pmbLocationBtn = document.getElementById("pmbLocationBtn");

  [igItsbBtn, igPmbBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => markMission("m8"));
    }
  });

  if (mapsBtn) {
    mapsBtn.addEventListener("click", () => markMission("m9"));
  }

  [pmbNavBtn, pmbLocationBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", () => markMission("m10"));
    }
  });

  let countersStarted = false;
  const counters = document.querySelectorAll(".counter");

  function startCounters() {
    if (countersStarted) return;

    const impact = document.getElementById("impact");

    if (!impact) return;

    if (impact.getBoundingClientRect().top < window.innerHeight - 120) {
      countersStarted = true;

      counters.forEach((counter) => {
        const target = Number(counter.dataset.target);
        let current = 0;

        function update() {
          current += Math.ceil(target / 60);

          if (current >= target) {
            counter.textContent = target;
          } else {
            counter.textContent = current;
            setTimeout(update, 24);
          }
        }

        update();
      });
    }
  }

  window.addEventListener("scroll", startCounters);
  startCounters();

  const form = document.querySelector(".register-form");

  if (form) {
    form.addEventListener("submit", () => {
      markMission("m12");

      const button = form.querySelector(".submit-btn");
      button.textContent = "Mengirim Data...";
      button.style.opacity = "0.75";
    });
  }

  const tiltCards = document.querySelectorAll(
    ".main-preview-card, .feature-card, .experience-preview, .hotspot-map, .hotspot-info, .simulation-card, .story-card, .activity-card, .mission-list, .mission-status, .chat-box, .impact-card, .register-form, .location-card, .chart-card"
  );

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 80;
      const rotateY = (centerX - x) / 80;

      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });

  updateMissionProgress();
});