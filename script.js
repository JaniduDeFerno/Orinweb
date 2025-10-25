// ORIN Shopify-Style Dynamic Site Script
// Features: Hero Slider, Parallax, Quick View, Favorites, Scroll Animations, Ambient Glow

document.addEventListener("DOMContentLoaded", () => {
  /* ========== NAVBAR SCROLL EFFECT ========== */
  const nav = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  });

  /* ========== MOBILE MENU ========== */
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    const toggleMenu = () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.querySelector("i").classList.toggle("fa-times", isOpen);
    };
    menuToggle.addEventListener("click", toggleMenu);
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.querySelector("i").classList.remove("fa-times");
      });
    });
  }

  /* ========== HERO SLIDER ========== */
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.querySelector(".dots");
  let current = 0;
  let interval;

  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    if (i === 0) {
      dot.classList.add("active");
      dot.setAttribute("aria-selected", "true");
      dot.tabIndex = 0;
    } else {
      dot.setAttribute("aria-selected", "false");
      dot.tabIndex = -1;
    }
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dotsContainer.appendChild(dot);
    dot.addEventListener("click", () => showSlide(i));
    dot.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showSlide(i);
      }
    });
  });
  const dots = document.querySelectorAll(".dots div");

  function showSlide(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    dots[current].setAttribute("aria-selected", "false");
    dots[current].tabIndex = -1;
    slides[index].classList.add("active");
    dots[index].classList.add("active");
    dots[index].setAttribute("aria-selected", "true");
    dots[index].tabIndex = 0;
    current = index;
  }
  function nextSlide() {
    let next = (current + 1) % slides.length;
    showSlide(next);
  }
  function prevSlide() {
    let prev = (current - 1 + slides.length) % slides.length;
    showSlide(prev);
  }
  document.querySelector(".next").addEventListener("click", nextSlide);
  document.querySelector(".prev").addEventListener("click", prevSlide);

  function startSlide() {
    interval = setInterval(nextSlide, 6000);
  }
  function stopSlide() {
    clearInterval(interval);
  }
  document.querySelector(".hero-slider").addEventListener("mouseenter", stopSlide);
  document.querySelector(".hero-slider").addEventListener("mouseleave", startSlide);
  startSlide();

  /* ========== PARALLAX EFFECT ========== */
  window.addEventListener("scroll", () => {
    const hero = document.querySelector(".hero-slider");
    const offset = window.pageYOffset;
    hero.style.backgroundPositionY = offset * 0.5 + "px";
  });

  /* ========== FAVORITES TOGGLE ========== */
  document.querySelectorAll(".fav").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isActive = btn.classList.toggle("active");
      const icon = btn.querySelector("i");
      icon.classList.toggle("fa-solid");
      icon.classList.toggle("fa-regular");
      btn.setAttribute("aria-pressed", isActive);
    });
  });

  /* ========== QUICK VIEW MODAL ========== */
  const modal = document.getElementById("productModal");
  const closeModal = modal.querySelector(".close-modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  let lastFocusedElement = null;

  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastFocusedElement = document.activeElement;
      const card = btn.closest(".product-card");
      const cardImage = card.querySelector("img");
      modalImg.src = cardImage.src;
      modalImg.alt = cardImage.alt || "Product preview";
      modalTitle.textContent = card.querySelector("h3").textContent;
      modalDesc.textContent = card.querySelector("p").textContent;
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeModal.focus();
    });
  });
  closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocusedElement) lastFocusedElement.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocusedElement) lastFocusedElement.focus();
    }
  });

  /* ========== FADE-IN ON SCROLL ========== */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

  /* ========== CONTACT FORM ========== */
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button");
      btn.textContent = "Sending...";
      btn.disabled = true;

      setTimeout(() => {
        showToast("✅ Thank you! Your message has been sent.");
        btn.textContent = "Send Message";
        btn.disabled = false;
        form.reset();
      }, 1500);
    });
  }

  /* ========== TOAST NOTIFICATION ========== */
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 100);
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }

  /* ========== 3D TILT EFFECT FOR CARDS ========== */
  const tiltCards = document.querySelectorAll("[data-tilt]");
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = (x / rect.width - 0.5) * 10;
      const rotateX = (y / rect.height - 0.5) * -10;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* ========== AMBIENT LIGHT MOVEMENT ========== */
  const glows = document.querySelectorAll(".glow");
  window.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    glows.forEach((g, i) => {
      g.style.transform = `translate(${x * 50 * (i + 1)}px, ${y * 30 * (i + 1)}px)`;
    });
  });

  /* ========== BACK TO TOP BUTTON ========== */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) backToTop.classList.add("visible");
      else backToTop.classList.remove("visible");
    });
  }
});

/* ========== TOAST STYLE ========== */
const style = document.createElement("style");
style.textContent = `
.toast {
  position: fixed;
  bottom: 40px;
  right: 20px;
  background: rgba(20,20,20,0.9);
  border: 1px solid var(--primary);
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.5s ease;
  z-index: 2000;
}
.toast.show {
  opacity: 1;
  transform: translateY(0);
}
`;
document.head.appendChild(style);
