"use strict";

/*
  CENTRAL CONFIGURATION
  Update this object to change the WhatsApp number or catalogue destinations.
  Keep an unavailable category as null; its button will request the latest
  catalogue through WhatsApp instead of opening a fabricated link.
*/
const CONFIG = {
  whatsappNumber: "628112340951",
  catalogues: {
    general: {
      label: "Christmas Catalogue",
      url: "https://drive.google.com/drive/folders/1VM7Fjpm_-Q8R0I4zUT91P7_mW1ZiOiAh?usp=sharing"
    },
    giftSet: { label: "Gift Set Catalogue", url: null },
    hampersBox: { label: "Hampers Box Catalogue", url: null },
    hampersTinggi: { label: "Tall Hampers Details", url: null },
    collaborations: { label: "Collaboration Details", url: null }
  }
};

const QUESTIONS = [
  {
    id: "recipient",
    title: "Who Will Receive Your Gift?",
    helper: "Pilih orang atau kelompok yang ingin Anda beri perhatian.",
    options: [
      ["loved-ones", "Keluarga & orang terdekat"],
      ["friends", "Sahabat & orang terkasih"],
      ["clients", "Klien & mitra bisnis"],
      ["employees", "Karyawan & tim"]
    ]
  },
  {
    id: "occasion",
    title: "What Are You Celebrating?",
    helper: "Pilih momen yang ingin Anda rayakan melalui sebuah hadiah.",
    options: [
      ["christmas", "Natal & akhir tahun"],
      ["client-appreciation", "Apresiasi klien"],
      ["employee-appreciation", "Apresiasi tim"],
      ["personal", "Perayaan personal"],
      ["other", "Momen lainnya"]
    ]
  },
  {
    id: "quantity",
    title: "How Many Gifts Do You Need?",
    helper: "Perkiraan jumlah penerima membantu kami memahami kebutuhan hadiah Anda.",
    options: [
      ["1-5", "1–5 penerima"],
      ["6-20", "6–20 penerima"],
      ["21-50", "21–50 penerima"],
      ["50-plus", "Lebih dari 50 penerima"]
    ]
  },
  {
    id: "style",
    title: "What Feeling Would You Like to Share?",
    helper: "Pilih karakter hadiah yang paling dekat dengan kesan yang ingin Anda sampaikan.",
    options: [
      ["simple", "Hangat & penuh perhatian"],
      ["elegant", "Elegan & berkesan"],
      ["premium", "Premium & istimewa"],
      ["customized", "Personal dengan sentuhan khusus"],
      ["open", "Terbuka untuk rekomendasi"]
    ]
  },
  {
    id: "packaging",
    title: "Which Packaging Would You Prefer?",
    helper: "Pilih kemasan yang Anda inginkan, atau lihat opsinya bersama tim kami.",
    options: [
      ["logo", "Logo perusahaan"],
      ["custom-size", "Ukuran atau kemasan khusus"],
      ["ready-made", "Pilihan kemasan siap pakai"],
      ["explore", "Ingin melihat pilihan dahulu"]
    ]
  }
];

const RECOMMENDATIONS = {
  giftSet: {
    key: "giftSet",
    title: "Gift Set",
    mood: "Thoughtful & Personal",
    catalogueKey: "giftSet",
    image: "assets/images/recommendation-gift-set-seruni-arunika-blue.webp",
    imageAlt: "Opus One Seruni Arunika Blue gift set with blue floral ceramic tableware and packaging",
    imageFit: "cover",
    productFit: false,
    description: "Gift Set menghadirkan pilihan tableware terkurasi untuk keluarga, sahabat, atau orang terdekat.",
    packaging: ["Box kardus coklat", "Box printed motif"],
  },
  hampersBox: {
    key: "hampersBox",
    title: "Hampers Box",
    mood: "Elegant & Generous",
    catalogueKey: "hampersBox",
    image: "assets/images/recommendation-hampers-box-clear-acrylic.webp",
    imageAlt: "Opus One tableware hampers arranged in a clear acrylic box with a wooden base",
    imageFit: "cover",
    productFit: false,
    description: "Hampers Box menyatukan pilihan tableware dan home living dalam kemasan yang lebih istimewa—sesuai untuk keluarga, klien, mitra bisnis, maupun tim.",
    packaging: ["Box akrilik", "Box kayu kaca", "Box kayu tertutup"],
  },
  hampersTinggi: {
    key: "hampersTinggi",
    title: "Hampers Tinggi",
    mood: "Statement & Premium",
    catalogueKey: "hampersTinggi",
    image: "assets/images/recommendation-hampers-tinggi-woven-basket.webp",
    imageAlt: "Opus One tall tableware hamper arranged in a woven basket with a yellow ribbon",
    imageFit: "cover",
    productFit: false,
    description: "Hampers Tinggi menghadirkan presentasi yang lebih menonjol untuk momen apresiasi dan perayaan istimewa.",
    packaging: ["Kemasan tinggi dengan tampilan premium", "Format akhir dikonfirmasi bersama Opus One"],
  },
  corporate: {
    key: "corporate",
    title: "Corporate Gifting",
    mood: "Made Distinctly Yours",
    catalogueKey: "general",
    image: "assets/images/recommendation-special-collaboration-sucre.webp",
    imageAlt: "Opus One and Sucre Pâtissier Christmas collaboration gift box",
    imageFit: "cover",
    productFit: false,
    description: "Untuk kebutuhan perusahaan, pilihan hadiah dapat dibicarakan bersama tim Opus One—mulai dari jumlah, kemasan, hingga identitas brand.",
    packaging: ["Box khusus", "Ukuran khusus", "Logo perusahaan"],
  }
};

const state = {
  quizStep: 0,
  answers: {},
  rankedKeys: [],
  currentRecommendationKey: null,
  toastTimer: null
};

const quizDialog = document.getElementById("quizDialog");
const quizTitle = document.getElementById("quizTitle");
const quizHelper = document.getElementById("quizHelper");
const quizOptions = document.getElementById("quizOptions");
const quizStepLabel = document.getElementById("quizStepLabel");
const quizPercent = document.getElementById("quizPercent");
const quizProgressBar = document.getElementById("quizProgressBar");
const quizBack = document.getElementById("quizBack");
const quizContinue = document.getElementById("quizContinue");
const quizQuestionWrap = document.getElementById("quizQuestionWrap");
const resultSection = document.getElementById("result");
const recommendationOutput = document.getElementById("recommendationOutput");
const resultGreeting = document.getElementById("resultGreeting");
const toast = document.getElementById("toast");
const audio = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

function optionLabel(questionId, value) {
  const question = QUESTIONS.find((item) => item.id === questionId);
  const option = question?.options.find((item) => item[0] === value);
  return option ? option[1] : value;
}

function resetQuiz() {
  state.quizStep = 0;
  state.answers = {};
  state.rankedKeys = [];
  state.currentRecommendationKey = null;
}

function openQuiz({ reset = true } = {}) {
  if (reset) resetQuiz();
  renderQuestion();
  if (typeof quizDialog.showModal === "function") {
    quizDialog.showModal();
  } else {
    quizDialog.setAttribute("open", "");
  }
  document.body.classList.add("quiz-open");
}

function closeQuiz() {
  if (quizDialog.open && typeof quizDialog.close === "function") {
    quizDialog.close();
  } else {
    quizDialog.removeAttribute("open");
  }
  document.body.classList.remove("quiz-open");
}

function renderQuestion() {
  const question = QUESTIONS[state.quizStep];
  const selected = state.answers[question.id];
  const progress = Math.round(((state.quizStep + 1) / QUESTIONS.length) * 100);

  quizTitle.textContent = question.title;
  quizHelper.textContent = question.helper;
  quizStepLabel.textContent = `Step ${state.quizStep + 1} of ${QUESTIONS.length}`;
  quizPercent.textContent = `${progress}%`;
  quizProgressBar.style.width = `${progress}%`;
  quizBack.disabled = state.quizStep === 0;
  quizContinue.disabled = !selected;
  quizContinue.textContent = state.quizStep === QUESTIONS.length - 1 ? "See My Recommendations" : "Continue";

  quizOptions.innerHTML = question.options.map(([value, label], index) => `
    <button
      class="quiz-option"
      type="button"
      role="radio"
      aria-checked="${selected === value}"
      tabindex="${selected ? (selected === value ? "0" : "-1") : (index === 0 ? "0" : "-1")}" 
      data-value="${value}">
      <span>${label}</span>
    </button>
  `).join("");

  quizQuestionWrap.classList.remove("is-changing");
  requestAnimationFrame(() => quizTitle.focus({ preventScroll: true }));
}

function moveQuestion(direction) {
  quizQuestionWrap.classList.add("is-changing");
  window.setTimeout(() => {
    state.quizStep += direction;
    renderQuestion();
  }, 130);
}

function scoreRecommendations(answers) {
  const score = { giftSet: 0, hampersBox: 0, hampersTinggi: 0, corporate: 0 };
  const add = (key, points) => { score[key] += points; };

  const recipientRules = {
    "loved-ones": { giftSet: 5, hampersBox: 2, hampersTinggi: 1 },
    friends: { giftSet: 4, hampersBox: 2, hampersTinggi: 1 },
    clients: { corporate: 5, hampersBox: 4, hampersTinggi: 2 },
    employees: { corporate: 5, hampersBox: 4, giftSet: 1 }
  };
  const occasionRules = {
    christmas: { hampersBox: 2, giftSet: 2, hampersTinggi: 1, corporate: 1 },
    "client-appreciation": { corporate: 5, hampersBox: 3, hampersTinggi: 2 },
    "employee-appreciation": { corporate: 5, hampersBox: 3, giftSet: 1 },
    personal: { giftSet: 4, hampersBox: 1, hampersTinggi: 1 },
    other: { giftSet: 2, hampersBox: 2, hampersTinggi: 1 }
  };
  const quantityRules = {
    "1-5": { giftSet: 4, hampersTinggi: 2, hampersBox: 1 },
    "6-20": { hampersBox: 4, corporate: 2, giftSet: 1 },
    "21-50": { corporate: 5, hampersBox: 4 },
    "50-plus": { corporate: 7, hampersBox: 3 }
  };
  const styleRules = {
    simple: { giftSet: 6 },
    elegant: { hampersBox: 6, giftSet: 1 },
    premium: { hampersTinggi: 7, hampersBox: 2 },
    customized: { corporate: 7, hampersBox: 1 },
    open: { giftSet: 1, hampersBox: 2, hampersTinggi: 1, corporate: 1 }
  };
  const packagingRules = {
    logo: { corporate: 8 },
    "custom-size": { corporate: 8, hampersTinggi: 1 },
    "ready-made": { giftSet: 4, hampersBox: 3 },
    explore: { giftSet: 1, hampersBox: 1, hampersTinggi: 1, corporate: 1 }
  };

  [
    recipientRules[answers.recipient],
    occasionRules[answers.occasion],
    quantityRules[answers.quantity],
    styleRules[answers.style],
    packagingRules[answers.packaging]
  ].forEach((rules) => {
    Object.entries(rules || {}).forEach(([key, points]) => add(key, points));
  });

  const stableOrder = ["giftSet", "hampersBox", "hampersTinggi", "corporate"];
  return stableOrder.sort((a, b) => score[b] - score[a]);
}

function recommendationReason(recommendation) {
  const recipient = optionLabel("recipient", state.answers.recipient).toLowerCase();
  const quantity = optionLabel("quantity", state.answers.quantity).toLowerCase();
  const style = optionLabel("style", state.answers.style).toLowerCase();
  const packaging = optionLabel("packaging", state.answers.packaging).toLowerCase();

  return `${recommendation.description} Kami mempertimbangkan bahwa hadiah ini ditujukan kepada ${recipient}, dengan perkiraan jumlah ${quantity} dan karakter ${style}. Untuk preferensi kemasan (${packaging}), tim Opus One akan membantu meninjau pilihan yang tersedia. Detail produk dan ketersediaannya akan dikonfirmasi sebelum pemesanan.`;
}

function renderRecommendation(primaryKey, alternativeKeys) {
  const primary = RECOMMENDATIONS[primaryKey];
  const alternates = alternativeKeys.map((key) => RECOMMENDATIONS[key]);
  const isTopMatch = !state.rankedKeys.length || state.rankedKeys[0] === primaryKey;
  state.currentRecommendationKey = primaryKey;

  resultGreeting.textContent = isTopMatch
    ? `${primary.title} menjadi pilihan yang paling selaras dengan kebutuhan hadiah Anda. Tim Opus One siap membantu memastikan detail produk, kemasan, dan ketersediaannya.`
    : `${primary.title} menjadi pilihan yang ingin Anda pertimbangkan. Tim Opus One siap membantu membahas detail produk, kemasan, dan ketersediaannya.`;

  const packagingItems = primary.packaging.map((item) => `<li>${item}</li>`).join("");
  const alternatives = alternates.map((item) => `
    <button class="alternative-card" type="button" data-alternative="${item.key}" data-category="${item.key}">
      <img src="${item.image}" alt="" loading="lazy">
      <span><strong>${item.title}</strong><span>${item.mood}. Lihat sebagai alternatif untuk momen Anda.</span></span>
    </button>
  `).join("");

  recommendationOutput.innerHTML = `
    <article class="recommendation-card recommendation-card--${primary.key}">
      <div class="recommendation-visual ${primary.productFit ? "product-fit" : ""} ${primary.imageFit === "contain" ? "image-contain" : ""}" data-recommendation="${primary.key}">
        <img src="${primary.image}" alt="${primary.imageAlt}">
        <span class="recommendation-badge">${isTopMatch ? "OUR RECOMMENDATION" : "YOUR SELECTION"}</span>
      </div>
      <div class="recommendation-copy">
        <p class="recommendation-subtitle">${primary.mood}</p>
        <h3>${primary.title}</h3>
        <p class="recommendation-reason">${recommendationReason(primary)}</p>
        <div class="detail-group">
          <strong>Packaging Options</strong>
          <ul>${packagingItems}</ul>
        </div>
        <div class="result-actions">
          <button class="button button-navy" type="button" data-result-whatsapp>Ask via WhatsApp</button>
          <button class="button button-outline" type="button" data-result-catalogue="${primary.catalogueKey}">View Catalogue</button>
          <button class="button button-quiet" type="button" data-retake>Retake Quiz</button>
        </div>
      </div>
    </article>
    <div class="alternatives">
      <h3>More Ways to Make It Special</h3>
      <div class="alternative-grid">${alternatives}</div>
    </div>
  `;
}

function completeQuiz() {
  state.rankedKeys = scoreRecommendations(state.answers);
  renderRecommendation(state.rankedKeys[0], state.rankedKeys.slice(1, 3));
  closeQuiz();
  resultSection.hidden = false;
  window.setTimeout(() => {
    resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
}

function buildQuizWhatsAppMessage() {
  const recommendation = RECOMMENDATIONS[state.currentRecommendationKey];
  const lines = [
    "Halo tim Opus One, saya telah mencoba Gift Finder dan ingin berkonsultasi mengenai rekomendasi hadiah.",
    "",
    `Rekomendasi: ${recommendation.title}`,
    `Penerima: ${optionLabel("recipient", state.answers.recipient)}`,
    `Momen: ${optionLabel("occasion", state.answers.occasion)}`,
    `Perkiraan jumlah: ${optionLabel("quantity", state.answers.quantity)}`,
    `Karakter hadiah: ${optionLabel("style", state.answers.style)}`,
    `Preferensi kemasan: ${optionLabel("packaging", state.answers.packaging)}`,
    "",
    "Boleh dibantu dengan informasi koleksi, detail, dan ketersediaan yang sesuai? Terima kasih."
  ];
  return lines.join("\n");
}

function openWhatsApp(message) {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openCatalogue(key) {
  const destination = CONFIG.catalogues[key];
  if (!destination) return;

  if (destination.url) {
    window.open(destination.url, "_blank", "noopener,noreferrer");
    return;
  }

  openWhatsApp(`Halo tim Opus One, saya ingin memperoleh ${destination.label} terbaru. Boleh dibantu dengan tautan katalog dan informasi koleksinya? Terima kasih.`);
}

function showToast(message) {
  window.clearTimeout(state.toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function initializeCatalogueButtons() {
  document.querySelectorAll("[data-catalogue]").forEach((button) => {
    const destination = CONFIG.catalogues[button.dataset.catalogue];
    if (!destination?.url && button.dataset.catalogue !== "general") {
      button.dataset.catalogueUnavailable = "true";
      button.setAttribute("title", "Request the latest catalogue through WhatsApp");
    }
  });
}

function selectCatalogueTab(tab) {
  const tabName = tab.dataset.tab;
  document.querySelectorAll("[role='tab'][data-tab]").forEach((item) => {
    const isSelected = item === tab;
    item.setAttribute("aria-selected", String(isSelected));
    item.tabIndex = isSelected ? 0 : -1;
  });
  document.querySelectorAll("[data-panel]").forEach((panel) => {
    const isSelected = panel.dataset.panel === tabName;
    panel.hidden = !isSelected;
    panel.classList.toggle("is-active", isSelected);
  });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

function initializeMusic() {
  audio.volume = 0.18;
  audio.addEventListener("error", () => {
    musicToggle.disabled = true;
    musicLabel.textContent = "Music Unavailable";
    musicToggle.setAttribute("aria-label", "Background music unavailable");
  });

  musicToggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicToggle.setAttribute("aria-pressed", "true");
        musicLabel.textContent = "Music On";
        showToast("Musik Natal sedang diputar. Tekan tombol Music untuk menghentikannya.");
      } catch (error) {
        showToast("Browser tidak dapat memutar musik latar.");
      }
    } else {
      audio.pause();
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Music Off";
    }
  });
}

document.querySelectorAll("[data-start-quiz]").forEach((button) => {
  button.addEventListener("click", () => openQuiz({ reset: true }));
});

document.getElementById("quizClose").addEventListener("click", closeQuiz);
quizDialog.addEventListener("close", () => document.body.classList.remove("quiz-open"));
quizDialog.addEventListener("cancel", () => document.body.classList.remove("quiz-open"));

quizOptions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-value]");
  if (!option) return;
  const question = QUESTIONS[state.quizStep];
  state.answers[question.id] = option.dataset.value;
  quizOptions.querySelectorAll("[role='radio']").forEach((item) => {
    const selected = item === option;
    item.setAttribute("aria-checked", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  quizContinue.disabled = false;
});

quizOptions.addEventListener("keydown", (event) => {
  const options = [...quizOptions.querySelectorAll("[role='radio']")];
  const currentIndex = options.indexOf(document.activeElement);
  if (currentIndex < 0 || !["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) return;
  event.preventDefault();
  const direction = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1;
  const nextIndex = (currentIndex + direction + options.length) % options.length;
  options[nextIndex].focus();
  options[nextIndex].click();
});

quizBack.addEventListener("click", () => {
  if (state.quizStep > 0) moveQuestion(-1);
});

quizContinue.addEventListener("click", () => {
  if (!state.answers[QUESTIONS[state.quizStep].id]) return;
  if (state.quizStep === QUESTIONS.length - 1) completeQuiz();
  else moveQuestion(1);
});

recommendationOutput.addEventListener("click", (event) => {
  const alternative = event.target.closest("[data-alternative]");
  if (alternative) {
    const newPrimary = alternative.dataset.alternative;
    const remaining = state.rankedKeys.filter((key) => key !== newPrimary).slice(0, 2);
    renderRecommendation(newPrimary, remaining);
    document.getElementById("resultTitle").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(`${RECOMMENDATIONS[newPrimary].title} kini menjadi pilihan rekomendasi Anda.`);
    return;
  }
  if (event.target.closest("[data-result-whatsapp]")) {
    openWhatsApp(buildQuizWhatsAppMessage());
    return;
  }
  const catalogueButton = event.target.closest("[data-result-catalogue]");
  if (catalogueButton) {
    openCatalogue(catalogueButton.dataset.resultCatalogue);
    return;
  }
  if (event.target.closest("[data-retake]")) openQuiz({ reset: true });
});

document.addEventListener("click", (event) => {
  const catalogueButton = event.target.closest("[data-catalogue]");
  if (catalogueButton) {
    openCatalogue(catalogueButton.dataset.catalogue);
    return;
  }
  const whatsappButton = event.target.closest("[data-whatsapp-context]");
  if (whatsappButton) {
    const context = whatsappButton.dataset.whatsappContext;
    const message = context === "corporate"
      ? "Halo tim Opus One, saya ingin berkonsultasi mengenai corporate gifting, termasuk kebutuhan jumlah, kemasan, ukuran, dan custom branding. Boleh dibantu dengan informasi serta katalog terbaru? Terima kasih."
      : "Halo tim Opus One, saya ingin mengetahui lebih lanjut mengenai koleksi Christmas gifting dan katalog terbaru. Boleh dibantu dengan informasinya? Terima kasih.";
    openWhatsApp(message);
  }
});

document.querySelectorAll("[role='tab'][data-tab]").forEach((tab) => {
  tab.addEventListener("click", () => selectCatalogueTab(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...document.querySelectorAll("[role='tab'][data-tab]")];
    const index = tabs.indexOf(tab);
    let nextIndex = index;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    tabs[nextIndex].focus();
    selectCatalogueTab(tabs[nextIndex]);
  });
});

function initializeSnow() {
  const snowLayer = document.getElementById("snowLayer");
  if (!snowLayer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const isMobile = window.matchMedia("(max-width: 820px)").matches;
  const flakeCount = isMobile ? 28 : 72;
  const snowSymbols = ["❄", "❅", "❆", "❄", "✧"];
  const snowflakes = [];

  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement("span");
    const sizeCurve = Math.pow(Math.random(), 1.25);
    flake.className = "snowflake";
    flake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
    flake.setAttribute("aria-hidden", "true");
    flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
    flake.style.setProperty("--snow-size", `${(isMobile ? 8 : 9) + sizeCurve * (isMobile ? 13 : 18)}px`);
    flake.style.setProperty("--snow-duration", `${13 + Math.random() * 15}s`);
    flake.style.setProperty("--snow-delay", `${Math.random() * -28}s`);
    flake.style.setProperty("--snow-drift", `${-88 + Math.random() * 176}px`);
    const rotation = 180 + Math.random() * 360;
    flake.style.setProperty("--snow-rotation", `${rotation}deg`);
    flake.style.setProperty("--snow-mid-rotation", `${rotation * 0.42}deg`);
    flake.style.setProperty("--snow-opacity", `${0.34 + Math.random() * 0.54}`);
    snowLayer.appendChild(flake);
    snowflakes.push(flake);
  }

  // A gentle cursor breeze makes nearby flakes glide away from the pointer.
  let pointerFrame = 0;
  let latestPointerX = 0;
  let latestPointerY = 0;
  const clearSnowBreeze = () => {
    snowflakes.forEach((flake) => {
      flake.style.setProperty("--snow-push-x", "0px");
      flake.style.setProperty("--snow-push-y", "0px");
    });
  };

  if (!isMobile && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      latestPointerX = event.clientX;
      latestPointerY = event.clientY;
      if (pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        const pointerX = latestPointerX;
        const pointerY = latestPointerY;
        const radius = 170;
        snowflakes.forEach((flake) => {
          const rect = flake.getBoundingClientRect();
          const dx = rect.left + rect.width / 2 - pointerX;
          const dy = rect.top + rect.height / 2 - pointerY;
          const distance = Math.hypot(dx, dy);
          if (distance < radius && distance > 0) {
            const influence = 1 - distance / radius;
            const strength = influence * influence * 23;
            flake.style.setProperty("--snow-push-x", `${(dx / distance) * strength}px`);
            flake.style.setProperty("--snow-push-y", `${(dy / distance) * strength * 0.72}px`);
          } else {
            flake.style.setProperty("--snow-push-x", "0px");
            flake.style.setProperty("--snow-push-y", "0px");
          }
        });
        pointerFrame = 0;
      });
    }, { passive: true });

    window.addEventListener("blur", clearSnowBreeze);
    document.addEventListener("pointerleave", clearSnowBreeze);
  }

  // Small, short-lived snow sparkles appear where visitors tap or click.
  let lastBurstAt = 0;
  document.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    const now = Date.now();
    if (now - lastBurstAt < 180) return;
    lastBurstAt = now;

    const burstCount = isMobile ? 5 : 8;
    for (let index = 0; index < burstCount; index += 1) {
      const particle = document.createElement("span");
      const angle = (Math.PI * 2 * index / burstCount) + (Math.random() - 0.5) * 0.45;
      const distance = 34 + Math.random() * 62;
      particle.className = "snow-burst-flake";
      particle.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
      particle.setAttribute("aria-hidden", "true");
      particle.style.setProperty("--burst-left", `${event.clientX}px`);
      particle.style.setProperty("--burst-top", `${event.clientY}px`);
      particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
      particle.style.setProperty("--burst-size", `${9 + Math.random() * 10}px`);
      particle.style.setProperty("--burst-rotation", `${120 + Math.random() * 360}deg`);
      snowLayer.appendChild(particle);
      window.setTimeout(() => particle.remove(), 1050);
    }
  }, { passive: true });
}

initializeCatalogueButtons();
initializeMusic();
setupRevealAnimations();
initializeSnow();
