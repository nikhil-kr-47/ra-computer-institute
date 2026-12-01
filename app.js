/* ==========================================================================
   R.A. Computer Institute — Interactive Controls & Media Handlers
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Nav Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Bilingual EN / HI Hero Toggle
  const langBtns = document.querySelectorAll(".lang-btn");
  const translatableEls = document.querySelectorAll("[data-en][data-hi]");
  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      langBtns.forEach((b) => b.classList.toggle("active", b === btn));
      translatableEls.forEach((el) => {
        el.innerHTML = el.getAttribute(`data-${lang}`);
      });
    });
  });

  // 3. Featured Video Stage Play Handler (#featuredVideoStage)
  const featuredVideo = document.getElementById("featuredVideo");
  const featuredOverlay = document.getElementById("featuredVideoOverlay");
  if (featuredVideo && featuredOverlay) {
    featuredOverlay.addEventListener("click", () => {
      pauseAllOtherVideos(featuredVideo);
      featuredOverlay.style.display = "none";
      featuredVideo.setAttribute("controls", "controls");
      featuredVideo.play().catch(() => {});
    });
    featuredVideo.addEventListener("ended", () => {
      featuredOverlay.style.display = "flex";
      featuredVideo.removeAttribute("controls");
    });
  }

  // 4. All 6 Video Story Cards Play Handlers
  const videoCards = document.querySelectorAll("[data-video-card]");
  function pauseAllOtherVideos(activeVideo) {
    document.querySelectorAll("video").forEach((v) => {
      if (v !== activeVideo && !v.paused) {
        v.pause();
      }
    });
  }

  videoCards.forEach((card) => {
    const video = card.querySelector("video");
    const playBtn = card.querySelector(".video-card-play");
    const storyEl = card.closest(".ih-story");
    if (!video || !playBtn) return;

    const startPlayback = () => {
      pauseAllOtherVideos(video);
      video.setAttribute("controls", "controls");
      storyEl?.classList.add("is-playing");
      video.play().catch(() => {});
    };

    playBtn.addEventListener("click", startPlayback);
    video.addEventListener("play", () => {
      pauseAllOtherVideos(video);
      video.setAttribute("controls", "controls");
      storyEl?.classList.add("is-playing");
    });
  });

  // 5. Course Fee Filter Tabs
  const feeBtns = document.querySelectorAll(".fee-filter-btn");
  const feeRows = document.querySelectorAll(".fee-row");
  feeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      feeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      feeRows.forEach((row) => {
        const match = filter === "all" || row.dataset.type === filter;
        row.classList.toggle("hidden", !match);
      });
    });
  });

  // 6. Gallery Filter Tabs
  const galBtns = document.querySelectorAll(".gal-btn");
  const galCards = document.querySelectorAll(".gal-card");
  galBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.gal;
      galBtns.forEach((b) => b.classList.toggle("active", b === btn));
      galCards.forEach((card) => {
        const match = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 7. Image Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = trigger.getAttribute("data-lightbox");
      lightboxImg.alt = trigger.getAttribute("data-caption") || "";
      lightboxCaption.textContent = trigger.getAttribute("data-caption") || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 8. Demo Enquiry Form -> WhatsApp
  const demoForm = document.getElementById("demoForm");
  const formNote = document.getElementById("formNote");
  demoForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const course = document.getElementById("courseSelect").value;
    const msg = encodeURIComponent(
      `Hello R.A. Computer Institute, I want to book a Free Demo Class.\nName: ${name}\nMobile: ${phone}\nCourse: ${course}`
    );
    window.open(`https://wa.me/919756497874?text=${msg}`, "_blank", "noopener");
    if (formNote) {
      formNote.textContent = "Opening WhatsApp to send your Free Demo enquiry to 9756497874!";
    }
  });

  // 9. Scroll-to-Top Floating Button
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle("visible", window.scrollY > 450);
  });
  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
