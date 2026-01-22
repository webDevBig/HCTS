const { gsap, ScrollTrigger } = window;

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

const PAGES = [...document.querySelectorAll(".book__page")];
const BOOK = document.querySelector(".book");

const noteEl = document.querySelector(".animated-sun-box-chapters .note");
const titleEl = document.querySelector(".animated-sun-box-chapters h3");

const scrollPerPage = 25;
const totalScroll = (PAGES.length - 1) * scrollPerPage;

const CHAPTERS_DESKTOP = [
  { note: "Chapter 1", title: "HARLEM" },
  { note: "Chapter 2", title: "HOLLYWOOD" },
  { note: "Chapter 3", title: "HARVARD" },
  { note: "Chapter 4", title: "HAIRIETTE" },
  { note: "Chapter 5", title: "ENTER YOUR MAGIC NATION" },
  { note: "Chapter 6", title: "BUILD YOUR WORLD" },
];

const CHAPTERS_MOBILE = [
  { note: "Chapter 1", title: "HARLEM" },
  { note: "Chapter 2", title: "HOLLYWOOD" },
  { note: "Chapter 3", title: "HARVARD" },
  { note: "Chapter 4", title: "HAIRIETTE" },
  { note: "Chapter 5", title: "ENTER YOUR MAGIC NATION" },
  { note: "Chapter 5", title: "ENTER YOUR MAGIC NATION" },
  { note: "Chapter 6", title: "BUILD YOUR WORLD" },
];
let CHAPTERS_CURRENT = [];
let currentChapter = -1;

function updateChapter(index) {
  if (index === currentChapter || !CHAPTERS_CURRENT[index]) return;
  currentChapter = index;

  gsap
    .timeline()
    .to([noteEl, titleEl], {
      opacity: 0,
      y: -10,
      duration: 0.25,
      ease: "power2.in",
    })
    .add(() => {
      noteEl.textContent = CHAPTERS_CURRENT[index].note;
      titleEl.textContent = CHAPTERS_CURRENT[index].title;
    })
    .to([noteEl, titleEl], {
      opacity: 1,
      y: 0,
      duration: 0.35,
      ease: "power2.out",
    });
}
mm.add("(min-width: 769px)", () => {
  CHAPTERS_CURRENT = CHAPTERS_DESKTOP;
});

mm.add("(max-width: 768px)", () => {
  CHAPTERS_CURRENT = CHAPTERS_MOBILE;
});

gsap.set(BOOK, {
  opacity: 0,
  visibility: "hidden",
});

PAGES.forEach((page, index) => {
  gsap.set(page, {
    rotateY: 0,
    zIndex: PAGES.length - index,
    transformStyle: "preserve-3d",
  });
});

gsap.set([noteEl, titleEl], {
  opacity: 0,
  y: 10,
});

const SLIDER_DATA = [
  {
    slides: [
      {
        title: "Culture",
        image: "./assets/imgs/chapter1-img1.png",
      },
      {
        title: "Galaxy",
        image: "./assets/imgs/chapter1-img2.png",
      },
      {
        title: "Magic Nation",
        image: "./assets/imgs/chapter1-img3.png",
      },
    ],
    videos: ["./assets/videos/Culture.mov", "./assets/videos/Galaxy.mov", "./assets/videos/MagicNation.mov"],
  },
  {
    slides: [
      {
        title: "CHARLIE AND BARBARA",
        image: "./assets/imgs/chapter2-img1.png",
      },
      {
        title: "Reading and Mental Health",
        image: "./assets/imgs/chapter2-img2.png",
      },
      {
        title: "Artificial Intelligence",
        image: "./assets/imgs/chapter2-img3.png",
      },
      {
        title: "Chapter Book",
        image: "./assets/imgs/chapter2-img4.png",
      },
      {
        title: "Esperanza and Eduardo",
        image: "./assets/imgs/chapter2-img5.png",
      },
    ],
    videos: [
      "./assets/videos/CharlieandBarbara.mov",
      "./assets/videos/ReadingandMentalHealth.mov",
      "./assets/videos/ArtificialIntelligence.mov",
      "./assets/videos/ChapterBook.mov",
      "./assets/videos/EsperanzaandEduardo.mov",
    ],
  },
  {
    slides: [
      {
        title: "Justice",
        image: "./assets/imgs/chapter3-img1.png",
      },
      {
        title: "Audacy",
        image: "./assets/imgs/chapter3-img2.png",
      },
      {
        title: "Financial literacy",
        image: "./assets/imgs/chapter3-img3.png",
      },
      {
        title: "Miss ping",
        image: "./assets/imgs/chapter3-img4.png",
      },
    ],
    videos: ["./assets/videos/Justice.mov", "./assets/videos/Audacity.mov", "./assets/videos/FinancialLiteracy.mov", "./assets/videos/MissPing.mov"],
  },
  {
    slides: [
      {
        title: "Nana Grace",
        image: "./assets/imgs/chapter4-img1.png",
      },
      {
        title: "Macarena",
        image: "./assets/imgs/chapter4-img2.png",
      },
      {
        title: "Mom and Dad",
        image: "./assets/imgs/chapter4-img3.png",
      },
    ],
    videos: ["./assets/videos/NanaGrace.mov", "./assets/videos/Macarena.mov", "./assets/videos/MomandDad.mov"],
  },
];
const sliderWrapper = document.querySelector(".sticky-carousel");
const carousel = document.querySelector(".carousel");

let sliderVisible = false;
let currentSliderChapter = -1;

function renderSlider(chapterIndex) {
  if (!SLIDER_DATA[chapterIndex]) return;

  carousel.innerHTML = "";

  SLIDER_DATA[chapterIndex].slides.forEach((slide, slideIndex) => {
    const el = document.createElement("div");
    el.className = "carousel-item";
    el.dataset.chapter = chapterIndex;
    el.dataset.index = slideIndex;

    el.style.backgroundImage = `url(${slide.image})`;
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";

    el.innerHTML = `<i></i><h2 class="h2">${slide.title}</h2>`;

    el.addEventListener("click", () => {
      openVideoPopup(chapterIndex, slideIndex);
    });

    carousel.appendChild(el);
  });

  const instance = M.Carousel.getInstance(carousel);
  if (instance) instance.destroy();
  M.Carousel.init(carousel);
}

function showSlider() {
  if (sliderVisible) return;
  sliderVisible = true;

  gsap.to(sliderWrapper, {
    autoAlpha: 1,
    zIndex: 1,
    y: 0,
    duration: 0.4,
    ease: "power2.out",
  });
}

function hideSlider() {
  if (!sliderVisible) return;
  sliderVisible = false;

  gsap.to(sliderWrapper, {
    autoAlpha: 0,
    zIndex: 0,
    y: 0,
    duration: 0.3,
    ease: "power2.in",
  });
}

PAGES.forEach((page, index) => {
  if (index === PAGES.length - 1) return;

  ScrollTrigger.create({
    trigger: ".book-section",
    scrub: true,
    start: () => `top+=${index * scrollPerPage}% 20%`,
    end: () => `top+=${(index + 1) * scrollPerPage}% 20%`,

    onUpdate(self) {
      const progress = self.progress;
      const rotation = -180 * self.progress;
      page.style.transform = `rotateY(${rotation}deg)`;

      const isSliderChapter = index < 4;

      if (progress > 0.2 && progress < 0.9) {
        hideSlider();
      }
      if (progress >= 0.9) {
        updateChapter(index);

        if (isSliderChapter) {
          if (currentSliderChapter !== index) {
            currentSliderChapter = index;
            renderSlider(index);
          }
          showSlider();
        } else {
          hideSlider();
        }
      }
      if (progress < 0.2) {
        updateChapter(index - 1);

        if (index - 1 < 4 && index > 0) {
          if (currentSliderChapter !== index - 1) {
            currentSliderChapter = index - 1;
            renderSlider(index - 1);
          }
          showSlider();
        } else {
          hideSlider();
        }
      }

      if (self.progress >= 0.5) {
        updateChapter(index);
        page.style.zIndex = index;
        page.style.pointerEvents = "none";
      } else {
        updateChapter(index - 1);
        page.style.zIndex = PAGES.length - index;
        page.style.pointerEvents = "auto";
      }
    },
  });
});

ScrollTrigger.create({
  trigger: ".book-section",
  start: "top 60%",
  once: true,
  onEnter() {
    gsap.to(BOOK, {
      opacity: 1,
      visibility: "visible",
      duration: 0.6,
      ease: "power2.out",
    });
    updateChapter(0);
  },
});

ScrollTrigger.create({
  trigger: ".book-section",
  start: "top 10%",
  end: "bottom bottom",
  onEnter: () => {
    document.querySelector(".book-section .sun-box").classList.add("animate-before");
  },
  onLeaveBack: () => {
    document.querySelector(".book-section .sun-box").classList.remove("animate-before");
  },
});

ScrollTrigger.create({
  trigger: ".book-section",
  start: "top 2%",
  end: `+=${totalScroll}%`,
  pin: true,
  scrub: 1,
  // anticipatePin: 1,
});
