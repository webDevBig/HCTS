const CHAPTERS_DESKTOP = [
  {
    note: "Chapter 1",
    title: "HARLEM",
  },
  {
    note: "Chapter 2",
    title: "HOLLYWOOD",
  },
  {
    note: "Chapter 3",
    title: "HARVARD",
  },
  {
    note: "Chapter 4",
    title: "HAIRIETTE",
  },
  {
    note: "Chapter 5",
    title: "ENTER YOUR MAGIC NATION",
  },
  {
    note: "Chapter 6",
    title: "BUILD YOUR WORLD",
  },
];

let pageFlip;

function initBook() {
  const width = window.innerWidth;
  // const height = window.innerHeight;
  // Знищити попередній інстанс
  if (pageFlip) {
    pageFlip.destroy();
  }

  let bookWidth, bookHeight, portrait;

  if (width < 768) {
    // Мобільні
    bookWidth = width * 0.85;
    bookHeight = bookWidth * 1.8;
    portrait = true;
  } else if (width < 1024) {
    // Планшети
    bookWidth = 300;
    bookHeight = bookWidth * 2.2;
    portrait = false;
  } else if (width < 1281) {
    // Планшети
    bookWidth = 350;
    bookHeight = bookWidth * 1.4;
    portrait = false;
  } else {
    // Десктоп
    bookWidth = 600;
    bookHeight = 600;
    portrait = false;
  }

  pageFlip = new St.PageFlip(document.getElementById("demoBookExample"), {
    width: bookWidth,
    height: bookHeight,
    size: "fixed",
    usePortrait: portrait,
    showCover: false,
    startPage: 0,
    // mobileScrollSupport: portrait,
    mobileScrollSupport: false,
    drawShadow: true,
    flippingTime: 600,
    swipeDistance: 999999,
    startZIndex: 0,
  });

  pageFlip.loadFromHTML(document.querySelectorAll(".page"));

  const cover = document.querySelector("#book-cover");

  const totalWidth = portrait ? bookWidth : bookWidth * 2;
  const containerWidth = totalWidth * 1.05;

  cover.style.width = `${containerWidth * 1.05}px`;
  cover.style.height = `${bookHeight * 1.02}px`;
}

initBook();

// Resize з debounce
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(initBook, 300);
});

const bookElement = document.getElementById("demoBookExample");

// Блокуємо touchmove для свайпу
bookElement.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
    e.stopPropagation();
  },
  {
    passive: false,
  },
);

// Залишаємо тільки touchstart/touchend для кліків
// bookElement.addEventListener("touchstart", (e) => {
//   hideSlider();
//   console.log("touchstart - hide slider");
//   // Клік спрацює автоматично
// });

function updateChapter(pageIndex) {
  const chapterIndex = Math.floor(pageIndex / 2);
  if (chapterIndex >= CHAPTERS_DESKTOP.length) return;

  const { note, title } = CHAPTERS_DESKTOP[chapterIndex];
  const box = document.querySelector(".animated-sun-box-chapters");

  box.style.opacity = 0;
  setTimeout(() => {
    box.querySelector(".note").textContent = note;
    box.querySelector("h3").textContent = title;
    box.style.opacity = 1;
  }, 200);
}

let sliderVisible = false;
let currentSliderChapter = -1;

const sliderWrapper = document.querySelector(".sticky-carousel");
const carousel = document.querySelector(".carousel");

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
    opacity: 1,
    zIndex: 1,
    duration: 0.3,
    ease: "power2.out",
  });
}

function hideSlider() {
  if (!sliderVisible) return;
  sliderVisible = false;

  gsap.to(sliderWrapper, {
    // autoAlpha: 0,
    zIndex: -1,
    opacity: 0,
    // y: 0,
    duration: 0.2,
    ease: "power2.in",
  });
}

// Обробник зміни сторінки
function handlePageChange(currentPage) {
  // Визначаємо індекс розгортки (пара сторінок)
  const spreadIndex = Math.floor(currentPage / 2);

  // Показувати слайдер тільки на перших 4 розгортках (індекси 0-3)
  const isSliderChapter = spreadIndex < 4;

  if (isSliderChapter) {
    if (currentSliderChapter !== spreadIndex) {
      currentSliderChapter = spreadIndex;
      renderSlider(spreadIndex);
    }
    showSlider();
  } else {
    hideSlider();
  }
}

// const bookElement = document.getElementById("demoBookExample");

bookElement.addEventListener("mousedown", () => {
  hideSlider();
});

// bookElement.addEventListener("touchstart", () => {
//   hideSlider();
// });

pageFlip.on("flip", (e) => {
  handlePageChange(e.data);
  updateChapter(e.data);
  handlePageChange(e.data);

  // Фікс z-index після перегортання
  setTimeout(() => {
    const pages = document.querySelectorAll(".page");
    pages.forEach((page, index) => {
      page.style.zIndex = pages.length - index;
    });
  }, 100);
});

// Показати слайдер при початку
renderSlider(0);
showSlider();
updateChapter(0);

document.getElementById("next-btn").addEventListener("click", () => {
  pageFlip.flipNext();
});
document.getElementById("prev-btn").addEventListener("click", () => {
  pageFlip.flipPrev();
});
