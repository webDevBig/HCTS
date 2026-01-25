const CHAPTERS_Mobile = [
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
    note: "Chapter 5",
    title: "ENTER YOUR MAGIC NATION",
  },
  {
    note: "Chapter 6",
    title: "BUILD YOUR WORLD",
    subtitle: "JOIN THE POSSIBILITY CLUB",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const splide = new Splide("#image-carousel", {
    type: "slide",
    perPage: 1,
    drag: false,
    wheel: false,
    arrows: true,
    pagination: true,
    breakpoints: {
      600: {
        height: "450px",
      },
      400: {
        height: "470px",
      },
    },
    preventClick: false,
  });

  splide.mount();

  function onChapterChange(chapterIndex) {
    const isSliderChapter = chapterIndex >= 0 && chapterIndex < 4;
    if (!isSliderChapter) {
      hideSlider();
      return;
    }
    if (currentSliderChapter !== chapterIndex) {
      currentSliderChapter = chapterIndex;
      renderSlider(chapterIndex);
    }
    showSlider();
  }
  let currentChapter = 0;

  function renderChapter() {
    const chapter = CHAPTERS_Mobile[currentChapter];
    if (!chapter) return;

    const box = document.querySelector(".animated-sun-box-chapters");
    box.style.opacity = 0;

    setTimeout(() => {
      box.querySelector(".note").textContent = chapter.note;
      box.querySelector("h3").textContent = chapter.title;
      box.querySelector("span").textContent = chapter.subtitle;
      box.style.opacity = 1;
    }, 150);

    onChapterChange(currentChapter);
  }
  renderChapter();

  splide.on("moved", function (newIndex) {
    currentChapter = newIndex;
    renderChapter(currentChapter);
  });
});
