(function () {
  "use strict";

  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (toggle && menu) {
    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", event => {
      if (!toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener("focusin", event => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
    window.matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));
    menu.classList.add("enhanced");
  }

  // The links still open the original files if dialogs are unavailable.
  const viewer = document.querySelector("[data-viewer]");
  if (viewer && viewer.showModal) {
    const shots = Array.from(document.querySelectorAll("[data-screenshot]"));
    const image = viewer.querySelector("img");
    const video = viewer.querySelector("video");
    const nav = viewer.querySelector(".viewer-nav");
    const caption = nav?.querySelector("p");
    let current = 0;

    function showShot(index) {
      current = (index + shots.length) % shots.length;
      image.src = shots[current].href;
      image.alt = shots[current].querySelector("img").alt;
      caption.textContent = (current + 1) + " / " + shots.length + " · " + image.alt;
    }

    document.querySelectorAll("[data-screenshot], [data-trailer]").forEach(link => {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        const isTrailer = link.hasAttribute("data-trailer");
        video.hidden = !isTrailer;
        if (nav) nav.hidden = image.hidden = isTrailer;
        viewer.setAttribute("aria-label", isTrailer ? "Gameplay trailer" : "Gameplay screenshots");
        if (isTrailer) {
          const track = document.createElement("track");
          track.kind = "captions";
          track.label = "English";
          track.srclang = "en";
          track.src = link.href.replace(/\.mp4$/, ".en.vtt");
          video.replaceChildren(track);
          video.src = link.href;
        } else {
          showShot(shots.indexOf(link));
        }
        viewer.showModal();
        if (isTrailer) video.play().catch(() => { /* Native controls remain available. */ });
      });
    });
    nav?.querySelector(".prev").addEventListener("click", () => showShot(current - 1));
    nav?.querySelector(".next").addEventListener("click", () => showShot(current + 1));
    viewer.addEventListener("keydown", event => {
      if (!image || image.hidden) return;
      if (event.key === "ArrowLeft") showShot(current - 1);
      if (event.key === "ArrowRight") showShot(current + 1);
    });
    viewer.querySelector(".close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", () => {
      if (!video.hidden) {
        video.pause();
        video.removeAttribute("src");
        video.replaceChildren();
        video.load();
      }
      image?.removeAttribute("src");
    });
  }

  const email = window.S3A_CONFIG?.contactEmail?.trim();
  if (!email || !/^[^@\s]+@[^@\s]+$/.test(email)) return;
  document.querySelectorAll("[data-contact-email]").forEach(link => {
    link.textContent = email;
    link.href = "mailto:" + email;
  });

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const status = form.querySelector("[data-form-status]");
    form.addEventListener("input", () => status.replaceChildren());
    form.addEventListener("submit", event => {
      event.preventDefault();
      const fields = new FormData(form);
      const name = fields.get("name").trim();
      const message = fields.get("message").trim();
      if (!name || !message) {
        status.textContent = "Enter your name and a message to continue.";
        return;
      }
      const subject = ["[S3A Studio]", fields.get("game"), fields.get("topic")].filter(Boolean).join(" ");
      const draft = document.createElement("a");
      draft.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(message + "\n\n" + name);
      draft.textContent = "Reopen your draft";
      status.replaceChildren("Send the message in your email app. ", draft);
      window.location.href = draft.href;
    });
    // Only offer the form after its local submit handler is ready.
    form.closest("[data-builder]").hidden = false;
  }
})();
