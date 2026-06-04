// Mobile menu
const mobileToggle = document.querySelector(".mobile-toggle");
const mobileNav = document.querySelector(".mobile-nav");

if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileNav.hidden = !isOpen;
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      mobileNav.hidden = true;
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Hero background video rotation (matches aimsight.io: 12s interval, 2s fade)
const heroVideos = Array.from(document.querySelectorAll(".hero-video"));
let currentVideoIndex = 0;
const VIDEO_INTERVAL = 12000;
const FADE_DURATION = 2000;

function playHeroVideo(index) {
  heroVideos.forEach((video, i) => {
    if (i === index) {
      video.classList.add("active");
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.classList.remove("active");
      video.pause();
    }
  });
}

if (heroVideos.length) {
  playHeroVideo(0);

  setInterval(() => {
    currentVideoIndex = (currentVideoIndex + 1) % heroVideos.length;
    playHeroVideo(currentVideoIndex);
  }, VIDEO_INTERVAL);
}

// Stat counter animation (ease-out cubic, 2s — matches original)
const statValues = document.querySelectorAll(".stat-value[data-target]");

function animateStat(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || "";
  const duration = 2000;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateStat(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4, rootMargin: "-100px" }
);

statValues.forEach((el) => statObserver.observe(el));

// Demo form
const demoForm = document.getElementById("demo-form");
const formSuccess = document.getElementById("form-success");
const formReset = document.getElementById("form-reset");

if (demoForm && formSuccess) {
  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    demoForm.hidden = true;
    formSuccess.hidden = false;
  });
}

if (formReset && demoForm && formSuccess) {
  formReset.addEventListener("click", () => {
    demoForm.reset();
    demoForm.hidden = false;
    formSuccess.hidden = true;
  });
}
