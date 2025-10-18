// ==========================================
// SMOOTH NAVIGATION SCROLLING
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const targetElement = document.querySelector(this.getAttribute("href"));
    if (targetElement) {
      const headerHeight = 85;
      const targetPosition = targetElement.offsetTop;
      const scrollPosition = targetPosition - headerHeight;

      window.scrollTo({
        top: scrollPosition,
        behavior: "smooth",
      });

      // Close mobile navigation if active
      const navigation = document.getElementById("navigation");
      const menuToggle = document.getElementById("menuToggle");
      if (navigation.classList.contains("active")) {
        navigation.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    }
  });
});

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navigation.classList.toggle("active");
});

// Close navigation when clicking outside
document.addEventListener("click", (event) => {
  if (
    !menuToggle.contains(event.target) &&
    !navigation.contains(event.target)
  ) {
    menuToggle.classList.remove("active");
    navigation.classList.remove("active");
  }
});

// ==========================================
// INTERSECTION OBSERVER - SCROLL ANIMATIONS
// ==========================================
const observerSettings = {
  threshold: 0.12,
  rootMargin: "0px 0px -60px 0px",
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate culture progress bars when visible
      if (entry.target.classList.contains("culture-item")) {
        const progressTrack = entry.target.querySelector(".progress-track");
        if (progressTrack) {
          const progressValue = progressTrack.getAttribute("data-progress");
          progressTrack.style.setProperty(
            "--progress-width",
            progressValue + "%"
          );
          progressTrack.classList.add("animated");
          setTimeout(() => {
            progressTrack.style.width = progressValue + "%";
          }, 150);
        }
      }
    }
  });
}, observerSettings);

// Observe all slide-up elements
document.querySelectorAll(".slide-up").forEach((element) => {
  scrollObserver.observe(element);
});

// ==========================================
// HERO PARALLAX SCROLLING EFFECT
// ==========================================
const heroOverlay = document.getElementById("heroOverlay");
let isScrolling = false;

function applyParallax() {
  const scrollPosition = window.scrollY;
  const parallaxFactor = 0.45;

  if (heroOverlay) {
    heroOverlay.style.transform = `translateY(${
      scrollPosition * parallaxFactor
    }px)`;
  }

  isScrolling = false;
}

function scheduleParallax() {
  if (!isScrolling) {
    requestAnimationFrame(applyParallax);
    isScrolling = true;
  }
}

window.addEventListener("scroll", scheduleParallax, { passive: true });

// ==========================================
// HEADER BACKGROUND ON SCROLL
// ==========================================
const mainHeader = document.getElementById("mainHeader");
let previousScroll = 0;

window.addEventListener(
  "scroll",
  () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 120) {
      mainHeader.style.background = "rgba(10, 25, 41, 0.98)";
      mainHeader.style.boxShadow = "0 3px 12px rgba(30, 136, 229, 0.15)";
    } else {
      mainHeader.style.background = "rgba(10, 25, 41, 0.96)";
      mainHeader.style.boxShadow = "none";
    }

    previousScroll = currentScroll;
  },
  { passive: true }
);

// ==========================================
// CARD HOVER EFFECTS
// ==========================================
const hoverCards = document.querySelectorAll(
  ".culinary-card, .culture-card, .timeline-body"
);

hoverCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-6px)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)";
  });
});

// ==========================================
// LAZY LOAD IMAGES OPTIMIZATION
// ==========================================
if ("loading" in HTMLImageElement.prototype) {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  lazyImages.forEach((img) => {
    img.src = img.src;
  });
} else {
  // Fallback for older browsers
  const lazyScript = document.createElement("script");
  lazyScript.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(lazyScript);
}

// ==========================================
// CONSOLE WELCOME MESSAGE
// ==========================================
console.log(
  "%c🏛️ KOTA SOLO 🏛️",
  "color: #1e88e5; font-size: 26px; font-weight: bold; text-shadow: 0 0 12px #1e88e5;"
);
console.log(
  "%cSelamat datang di website Kota Budaya!",
  "color: #64b5f6; font-size: 15px;"
);
console.log(
  "%c🌟 Jelajahi keindahan Solo: Kota dengan warisan sejarah yang megah",
  "color: #1e88e5; font-size: 13px;"
);

// ==========================================
// PAGE INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Smooth page reveal on load
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 120);

  // Initialize parallax effect
  applyParallax();

  console.log("✨ Website Kota Solo berhasil dimuat!");
});

// ==========================================
// SMOOTH SCROLL TO TOP BUTTON (Optional)
// ==========================================
let scrollTopButton = document.createElement("button");
scrollTopButton.innerHTML = "↑";
scrollTopButton.className = "scroll-to-top";
scrollTopButton.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: var(--primary-blue);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 999;
  box-shadow: 0 4px 12px rgba(30, 136, 229, 0.4);
`;

document.body.appendChild(scrollTopButton);

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollTopButton.style.opacity = "1";
    scrollTopButton.style.visibility = "visible";
  } else {
    scrollTopButton.style.opacity = "0";
    scrollTopButton.style.visibility = "hidden";
  }
});

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

scrollTopButton.addEventListener("mouseenter", function () {
  this.style.transform = "scale(1.1)";
  this.style.boxShadow = "0 6px 20px rgba(30, 136, 229, 0.6)";
});

scrollTopButton.addEventListener("mouseleave", function () {
  this.style.transform = "scale(1)";
  this.style.boxShadow = "0 4px 12px rgba(30, 136, 229, 0.4)";
});
