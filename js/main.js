/**
 * Lightweight UI behavior: nav highlighting while scrolling and optional video duration hint.
 */
(function () {
  "use strict";

  const navLinks = Array.from(document.querySelectorAll("[data-nav-section]"));
  if (!navLinks.length) {
    return;
  }

  const sectionIdToLink = new Map();
  for (const link of navLinks) {
    const id = link.getAttribute("data-nav-section");
    if (!id) continue;
    sectionIdToLink.set(id, link);
  }

  const observedSections = Array.from(sectionIdToLink.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!observedSections.length) {
    return;
  }

  const clearActive = () => {
    for (const link of sectionIdToLink.values()) {
      link.classList.remove("active");
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible || !visible.target.id) return;
      const link = sectionIdToLink.get(visible.target.id);
      if (!link) return;
      clearActive();
      link.classList.add("active");
    },
    {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: [0.01, 0.25, 0.5, 0.75, 1],
    }
  );

  for (const section of observedSections) {
    observer.observe(section);
  }

  const video = document.querySelector("[data-site-video]");
  const durationTarget = document.querySelector("[data-video-duration]");
  if (video && durationTarget && typeof video.addEventListener === "function") {
    const writeDuration = () => {
      if (!video.duration || !Number.isFinite(video.duration)) return;
      const total = Math.round(video.duration);
      const m = Math.floor(total / 60);
      const s = total % 60;
      durationTarget.textContent = `Approx. duration: ${m}:${String(s).padStart(2, "0")}`;
    };
    video.addEventListener("loadedmetadata", writeDuration, { once: true });
  }
})();
