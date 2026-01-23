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
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const splide = new Splide("#image-carousel", {
    type: "loop",
    perPage: 1,
    // height: "500px",
    arrows: true,
    pagination: false,
    // breakpoints: {
    //   640: {
    //     height: "500px",
    //   },
    // },
    // drag: true, // дозволяємо свайпи
    // swipeThreshold: 10, // мінімум px для свайпу
    preventClick: false,
  });

  splide.mount();

  const box = document.querySelector(".animated-sun-box-chapters");
  const noteEl = box.querySelector(".note");
  const titleEl = box.querySelector("h3");

  function renderChapter(index) {
    const chapter = CHAPTERS_Mobile[index];
    if (!chapter) return;

    // fade out
    box.classList.remove("is-visible");

    setTimeout(() => {
      noteEl.textContent = chapter.note;
      titleEl.textContent = chapter.title;

      // fade in
      box.classList.add("is-visible");
    }, 150);
  }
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
    const chapter = CHAPTERS_DESKTOP[currentChapter];
    if (!chapter) return;

    const box = document.querySelector(".animated-sun-box-chapters");
    box.classList.remove("is-visible");

    setTimeout(() => {
      box.querySelector(".note").textContent = chapter.note;
      box.querySelector("h3").textContent = chapter.title;
      box.classList.add("is-visible");
    }, 150);

    onChapterChange(currentChapter);
  }
  renderChapter();

  splide.on("moved", function (newIndex) {
    // currentChapter = newIndex;
    // renderChapter(currentChapter);
  });

  //   console.log(document.getElementById("image-carousel").innerHTML);
});
