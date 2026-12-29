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

  // Direct links work without JavaScript or dialog support.
  const viewer = document.querySelector("[data-viewer]");
  if (viewer && viewer.showModal) {
    const shots = Array.from(document.querySelectorAll("[data-screenshot]"));
    const stage = viewer.querySelector(".viewer-shot");
    const trailer = viewer.querySelector(".trailer");
    const nav = viewer.querySelector(".viewer-nav");
    const caption = nav?.querySelector("p");
    let current = 0;
    let selection = 0;

    function showShot(index) {
      const request = ++selection;
      current = (index + shots.length) % shots.length;
      const link = shots[current];
      const thumb = link.querySelector("img");
      const count = (current + 1) + " / " + shots.length;
      caption.textContent = count + " · " + thumb.alt;

      // Decode off screen. A late load must never replace a newer selection.
      const preview = new Image();
      const full = new Image();
      full.fetchPriority = "high";
      full.src = link.href;
      preview.src = thumb.currentSrc || thumb.src;
      preview.alt = full.alt = thumb.alt;
      // Reuse a loaded thumbnail immediately, without a frame of loading text.
      const cached = thumb.complete && thumb.naturalWidth > 0;
      if (cached) stage.replaceChildren(preview);
      else stage.replaceChildren();
      const ready = preview.decode().then(() => {
        if (request === selection && !stage.firstChild) stage.replaceChildren(preview);
      }, () => preview.remove());

      full.decode().then(() => {
        if (request !== selection) return;
        stage.replaceChildren(full);
        // Warm only the two neighboring files after the requested image is ready.
        for (const offset of [-1, 1]) {
          const neighbor = new Image();
          neighbor.fetchPriority = "low";
          neighbor.src = shots[(current + offset + shots.length) % shots.length].href;
        }
      }, async () => {
        await ready;
        if (request !== selection) return;
        if (stage.firstChild) caption.textContent += " (Preview only)";
        else stage.textContent = "Screenshot unavailable";
      });
    }

    function showTrailer(link) {
      // Build the player only after a click. Shorts are portrait, watch links are landscape.
      const id = new URLSearchParams(link.search).get("v") || link.pathname.split("/").pop();
      const frame = document.createElement("iframe");
      viewer.classList.toggle("wide", !link.pathname.startsWith("/shorts/"));
      frame.title = link.getAttribute("aria-label");
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0";
      trailer.querySelector("a").href = link.href;
      trailer.append(frame);
    }

    document.querySelectorAll("[data-screenshot], [data-trailer]").forEach(link => {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        const isTrailer = link.hasAttribute("data-trailer");
        // Local files cannot provide the HTTP referrer required by the embedded player.
        if (isTrailer && location.protocol === "file:") return;
        event.preventDefault();
        trailer.hidden = !isTrailer;
        if (nav) nav.hidden = stage.hidden = isTrailer;
        viewer.setAttribute("aria-label", isTrailer ? "Gameplay trailer" : "Gameplay screenshots");
        if (isTrailer) {
          showTrailer(link);
        } else {
          showShot(shots.indexOf(link));
        }
        viewer.showModal();
      });
    });
    nav?.querySelector(".prev").addEventListener("click", () => showShot(current - 1));
    nav?.querySelector(".next").addEventListener("click", () => showShot(current + 1));
    viewer.addEventListener("keydown", event => {
      if (!stage || stage.hidden) return;
      if (event.key === "ArrowLeft") showShot(current - 1);
      if (event.key === "ArrowRight") showShot(current + 1);
    });
    viewer.querySelector(".close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", () => {
      if (viewer.open) return;
      ++selection;
      trailer.querySelector("iframe")?.remove();
      viewer.classList.remove("wide");
      stage?.replaceChildren();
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
