//animation for the sun at the intro section

const mm = gsap.matchMedia();
gsap.from(".animated-sun-box-full", {
  y: -300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".intro-section",
    start: "top 70%",
    end: "top 40%",
    scrub: true,
  },
});

ScrollTrigger.create({
  trigger: ".animated-sun-box-full",
  start: "top 40%",
  end: "bottom bottom",
  onEnter: () => {
    document.querySelector(".animated-sun-box-full .sun-box").classList.add("animate-before");
  },
  onLeaveBack: () => {
    document.querySelector(".animated-sun-box-full .sun-box").classList.remove("animate-before");
  },
});

const lines = document.querySelectorAll(".sun-rays line");

lines.forEach((line) => {
  const length = line.getTotalLength();
  line.style.strokeDasharray = length;
  line.style.strokeDashoffset = length;
});

gsap.to(lines, {
  strokeDashoffset: 0,
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".intro-section svg",
    start: "top 50%",
    end: "top 20%",
    scrub: true,
  },
});

//text animation (intro section)
gsap.from(".intro-section .h1-left", {
  x: -300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".intro-section .h1-left",
    start: "top 90%",
    end: "top 50%",
    scrub: true,
  },
});

gsap.from(".intro-section .h1-right", {
  x: 300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".intro-section .h1-right",
    start: "top 90%",
    end: "top 50%",
    scrub: true,
  },
});

//text and image animation  (section three)
gsap.fromTo(
  ".section .img-right",
  {
    y: 100,
    opacity: 0,
  },
  {
    y: -30,
    opacity: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".section .img-right",
      start: "top 90%",
      end: "top 15%",
      scrub: true,
    },
  },
);

mm.add("(max-width: 768px)", () => {
  gsap.fromTo(
    ".section .img-left",
    {
      y: 80,
      opacity: 0,
    },
    {
      y: -20,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".section .img-left",
        start: "top 95%",
        end: "top 65%",
        scrub: true,
      },
    },
  );
});

mm.add("(min-width: 769px)", () => {
  gsap.fromTo(
    ".section .img-left",
    {
      y: 80,
      opacity: 0,
    },
    {
      y: -20,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".section .img-left",
        start: "top 95%",
        end: "top 55%",
        scrub: true,
      },
    },
  );
});

mm.add("(max-width: 768px)", () => {
  gsap.fromTo(
    ".section .text-right",
    {
      y: 80,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".section .text-right",
        start: "top 85%",
        end: "top 65%",
        scrub: true,
      },
    },
  );
});

mm.add("(min-width: 769px)", () => {
  gsap.fromTo(
    ".section .text-right",
    {
      y: 80,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".section .text-right",
        start: "top 85%",
        end: "top 55%",
        scrub: true,
      },
    },
  );
});

gsap.fromTo(
  ".section .text-left",
  {
    y: 80,
    opacity: 0,
  },
  {
    y: 0,
    opacity: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".section .text-left",
      start: "top 85%",
      end: "top 55%",
      scrub: true,
    },
  },
);

//title reading animation (section three)
gsap.utils.toArray(".reading-text h3").forEach((line) => {
  const chars = line.textContent.split("");

  line.innerHTML = chars.map((char) => (char === " " ? "&nbsp;" : `<span>${char}</span>`)).join("");

  gsap.fromTo(
    line.querySelectorAll("span"),
    {
      opacity: 0.2,
    },
    {
      opacity: 1,
      stagger: 0.05,
      scrollTrigger: {
        trigger: line,
        start: "top 80%",
        end: "bottom 60%",
        scrub: true,
      },
    },
  );
});

//text and images at about section
gsap.from(".about-section h1", {
  y: -300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".about-section h1",
    start: "top 50%",
    end: "top 20%",
    scrub: true,
  },
});

gsap.from(".about-section .img-right", {
  x: 300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".about-section .img-right",
    start: "top 90%",
    end: "top 50%",
    scrub: true,
  },
});

gsap.from(".about-section .img-left", {
  x: -200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".about-section .img-left",
    start: "top 90%",
    end: "top 50%",
    scrub: true,
  },
});

gsap.from(".about-section .text-left", {
  x: -200,
  opacity: 0,
  scrollTrigger: {
    trigger: ".about-section .text-left",
    start: "top 90%",
    end: "top 50%",
    scrub: true,
  },
});

gsap.from(".about-section .text-right", {
  x: 300,
  opacity: 0,
  scrollTrigger: {
    trigger: ".about-section .text-right",
    start: "top 90%",
    end: "top 50%",
    scrub: true,
  },
});

mm.add("(max-width: 480px)", () => {
  gsap.from(".about-section .text-right li", {
    x: 160,
    opacity: 0,
    stagger: 0.05,
    scrollTrigger: {
      trigger: ".about-section .text-right",
      start: "top 99%",
      end: "top 50%",
      scrub: true,
    },
  });
});
mm.add("(max-width: 768px)", () => {
  gsap.from(".about-section .text-right li", {
    x: 160,
    opacity: 0,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".about-section .text-right",
      start: "top 90%",
      end: "top 70%",
      scrub: true,
    },
  });
});

mm.add("(min-width: 769px)", () => {
  gsap.from(".about-section .text-right li", {
    x: 200,
    opacity: 0,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".about-section .text-right",
      start: "top 90%",
      end: "top 50%", // ⬅️ для десктопу
      scrub: true,
    },
  });
});

//starts animation

function initHairStars() {
  const hair = document.getElementById("hair-stars");
  if (!hair) return;

  const starCount = 30;
  hair.innerHTML = "";

  for (let i = 0; i < starCount; i++) {
    const el = document.createElement("div");
    el.className = "star";
    el.textContent = "✦";

    el.style.left = Math.random() * hair.offsetWidth + "px";
    el.style.top = Math.random() * hair.offsetHeight + "px";

    const size = gsap.utils.random(6, 12);
    el.style.fontSize = size + "px";

    hair.appendChild(el);

    // Sparkle animation
    function sparkle() {
      gsap
        .timeline()
        .set(el, {
          opacity: 0,
          scale: 0.2,
        })
        .to(el, {
          opacity: gsap.utils.random(0.6, 1),
          scale: gsap.utils.random(1.2, 1.8),
          duration: gsap.utils.random(0.25, 0.45),
          ease: "power2.out",
        })
        .to(el, {
          opacity: 0,
          scale: 0.1,
          duration: gsap.utils.random(0.4, 0.7),
          ease: "power1.inOut",
          delay: gsap.utils.random(0.2, 0.6),
          onComplete: sparkle,
        });
    }

    gsap.delayedCall(Math.random() * 3, sparkle);
  }
}

document.addEventListener("DOMContentLoaded", initHairStars);

(function () {
  const footer = document.querySelector("footer");
  if (!footer) return;

  function checkScroll() {
    const scrollBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;

    if (scrollBottom) {
      footer.classList.add("is-visible");
      window.removeEventListener("scroll", checkScroll);
    }
  }

  window.addEventListener("scroll", checkScroll);
})();

// **********

// ScrollTrigger.create({
//   trigger: ".book-section",
//   start: "top 10%",
//   end: "bottom bottom",
//   onEnter: () => {
//     document.querySelector(".book-section .animated-sun-box-chapters").classList.add("animate-before");
//   },
//   onLeaveBack: () => {
//     document.querySelector(".book-section .animated-sun-box-chapters").classList.remove("animate-before");
//   },
// });
