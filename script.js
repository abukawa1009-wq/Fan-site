"use strict";
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 画面内に入った時
        entry.target.classList.add("is-visible");
      } else {
        // 画面外に出た時
        entry.target.classList.remove("is-visible");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

const targets = document.querySelectorAll(".timeline-item");
targets.forEach((target) => observer.observe(target));
