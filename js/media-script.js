const btn = document.getElementById("startMedia");
const video = document.getElementById("heroVideo");
const audio = document.getElementById("heroAudio");
const turnSection = document.getElementById("turn-video-section");

// Дані для аудіо — тепер btn це клас
const chaptersAudioMedia = [
  {
    btnClass: "play-chapter1",
    audios: ["audio-chapter1"],
  },
  {
    btnClass: "play-chapter2",
    audios: ["audio-chapter2-1", "audio-chapter2-2"],
  },
  {
    btnClass: "play-chapter3",
    audios: ["audio-chapter3"],
  },
  {
    btnClass: "play-chapter4",
    audios: ["audio-chapter4"],
  },
];

btn.addEventListener("click", async () => {
  try {
    video.currentTime = 0;
    audio.currentTime = 0;

    await video.play();
    await audio.play();
    turnSection.classList.add("hide");
  } catch (err) {
    console.error("Media playback failed:", err);
  }
});

let currentAudio = null;
let currentBtn = null;

chaptersAudioMedia.forEach(({ btnClass, audios }) => {
  // беремо всі кнопки з цим класом
  const buttons = document.querySelectorAll(`.${btnClass}`);
  const audioEls = audios.map((id) => document.getElementById(id));

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        // якщо ця кнопка вже грає
        if (currentBtn === button) {
          if (Array.isArray(currentAudio)) {
            currentAudio.forEach((a) => a.pause());
          } else {
            currentAudio.pause();
          }
          button.classList.remove("pause");
          currentAudio = null;
          currentBtn = null;
          return;
        }

        // якщо грає інша кнопка
        if (currentAudio) {
          if (Array.isArray(currentAudio)) {
            currentAudio.forEach((a) => a.pause());
          } else {
            currentAudio.pause();
          }
          if (currentBtn) currentBtn.classList.remove("pause");
        }

        currentBtn = button;

        if (audioEls.length === 1) {
          currentAudio = audioEls[0];
          currentAudio.currentTime = 0;
          await currentAudio.play();
        } else {
          currentAudio = audioEls;
          button.classList.add("pause");
          for (let a of audioEls) {
            a.currentTime = 0;
            await a.play();
            await new Promise((resolve) => (a.onended = resolve));
          }
          button.classList.remove("pause");
          currentAudio = null;
          currentBtn = null;
          return;
        }

        button.classList.add("pause");
        currentAudio.onended = () => {
          button.classList.remove("pause");
          currentAudio = null;
          currentBtn = null;
        };
      } catch (err) {
        console.error("Media playback failed:", err);
      }
    });
  });

  // слухач для зупинки всіх аудіо при події
  document.addEventListener("stopAllAudio", () => {
    if (currentAudio) {
      if (Array.isArray(currentAudio)) {
        currentAudio.forEach((a) => a.pause());
      } else {
        currentAudio.pause();
      }
      if (currentBtn) currentBtn.classList.remove("pause");
      currentAudio = null;
      currentBtn = null;
    }
  });
});
