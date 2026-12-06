(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function eachNode(nodeList, callback) {
    if (!nodeList) return;
    Array.prototype.forEach.call(nodeList, callback);
  }

  // 1. Mobile Navigation Drawer
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navMenu = document.querySelector("[data-nav-menu]");

  if (navToggle && navMenu) {
    var closeMenu = function (restoreFocus) {
      var wasOpen = navMenu.classList.contains("is-open");
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus && wasOpen) {
        navToggle.focus();
      }
    };

    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        var focusInsideNav = navMenu.contains(document.activeElement);
        closeMenu(focusInsideNav);
      }
    });

    document.addEventListener("click", function (e) {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeMenu(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && navMenu.classList.contains("is-open")) {
        closeMenu(false);
      }
    });

    eachNode(navMenu.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });
  }

  // 2. Hydrate Configurable Contact Email across all pages
  var cfg = window.S3A_CONFIG || {};
  var email = typeof cfg.contactEmail === "string" ? cfg.contactEmail.trim() : "";
  var isPlaceholderEmail =
    !email ||
    email.indexOf("YOUR_") === 0 ||
    email.indexOf("[") === 0 ||
    email.indexOf("@") === -1 ||
    email.indexOf(" ") !== -1;

  eachNode(document.querySelectorAll("[data-contact-email]"), function (el) {
    if (!isPlaceholderEmail) {
      el.textContent = email;
      if (el.tagName === "A") {
        el.setAttribute("href", "mailto:" + email);
      }
    } else if (el.getAttribute("data-contact-email") === "direct") {
      el.textContent = "Contact email coming soon";
      if (el.tagName === "A") {
        el.removeAttribute("href");
      }
    } else {
      el.textContent = "Contact S3A Studio";
    }
  });

  // 3. Dynamic Games Catalog & Filter (games.html)
  var catalogEl = document.querySelector("[data-games-catalog]");
  if (catalogEl && Array.isArray(window.S3A_GAMES)) {
    var renderGames = function (filter) {
      var list = window.S3A_GAMES.filter(function (g) {
        return filter === "all" || g.status === filter;
      });

      var html = list.map(function (g) {
        var tags = (g.genre || []).map(function (t) {
          return '<span class="tag">' + escapeHtml(t) + "</span>";
        }).join("");

        var platforms = Array.isArray(g.platforms) ? g.platforms.map(escapeHtml).join(" &bull; ") : "";

        return (
          '<article class="card game-card card-interactive">' +
            '<div class="game-card-media">' +
              '<img src="' + escapeHtml(g.cardImage) + '" alt="' + escapeHtml(g.cardImageAlt) + '" loading="lazy" width="800" height="500">' +
            "</div>" +
            '<div class="game-card-body">' +
              '<div><span class="pill pill-coral">' + escapeHtml(g.statusLabel) + "</span></div>" +
              '<h2 style="margin:14px 0 6px;font-size:1.5rem;">' + escapeHtml(g.title) + "</h2>" +
              '<p style="font-size:0.92rem;color:var(--accent-coral);font-weight:600;margin-bottom:10px;">' + escapeHtml(g.storeTitle) + "</p>" +
              "<p>" + escapeHtml(g.shortDescription) + "</p>" +
              '<div class="game-card-tags">' + tags + "</div>" +
              '<div class="game-card-footer">' +
                '<span style="font-size:0.86rem;color:var(--text-secondary);">' + platforms + "</span>" +
                '<a class="btn btn-primary" href="' + escapeHtml(g.detailUrl) + '">View Game</a>' +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      html +=
        '<article class="card card-placeholder">' +
          '<span class="pill">Creating Our Own Games</span>' +
          '<h2 style="margin:16px 0 10px;font-size:1.4rem;">More Original Games Ahead</h2>' +
          '<p style="margin-bottom:0;">S3A Studio creates, owns, and publishes only its own original mobile games across genres. Future titles in development will appear here once announced.</p>' +
        "</article>";

      catalogEl.innerHTML = html;
    };

    renderGames("all");

    var filterBtns = document.querySelectorAll("[data-filter]");
    eachNode(filterBtns, function (btn) {
      btn.addEventListener("click", function () {
        eachNode(filterBtns, function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        renderGames(btn.getAttribute("data-filter"));
      });
    });
  }

  // 4. Landscape Concept Preview Lightbox (games/number-overdrive.html)
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lbImg = lightbox.querySelector("[data-lightbox-img]");
    var lbCaption = lightbox.querySelector("[data-lightbox-caption]");
    var lbClose = lightbox.querySelector("[data-lightbox-close]");
    var lastTrigger = null;

    var closeLightbox = function () {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    };

    eachNode(document.querySelectorAll("[data-screenshot]"), function (btn) {
      btn.addEventListener("click", function () {
        lastTrigger = btn;
        lbImg.src = btn.getAttribute("data-screenshot");
        lbImg.alt = btn.getAttribute("data-caption") || "Concept preview";
        lbCaption.textContent = btn.getAttribute("data-caption") || "";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lbClose.focus();
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "Tab") {
        e.preventDefault();
        lbClose.focus();
      }
    });
  }

  // 5. Static mailto: Contact Form Helper (contact.html)
  var contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    var statusEl = document.querySelector("[data-form-status]");
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isPlaceholderEmail) {
        statusEl.style.color = "var(--accent-amber)";
        statusEl.textContent =
          "Direct email contact is currently being configured in assets/js/site-config.js.";
        return;
      }

      var nameInput = contactForm.querySelector("#sender-name");
      var topicInput = contactForm.querySelector("#sender-topic");
      var msgInput = contactForm.querySelector("#sender-message");

      var name = nameInput ? nameInput.value.trim() : "";
      var topic = topicInput ? topicInput.value : "General Question";
      var msg = msgInput ? msgInput.value.trim() : "";

      if (!name || !msg) {
        statusEl.style.color = "var(--accent-amber)";
        statusEl.textContent = "Please enter your name and message before opening your email app.";
        return;
      }

      var subject = encodeURIComponent("[S3A Studio] " + topic + " — " + name);
      var body = encodeURIComponent(msg + "\n\nSent from: " + name);
      var mailtoHref = "mailto:" + email + "?subject=" + subject + "&body=" + body;

      statusEl.style.color = "var(--accent-coral)";
      statusEl.innerHTML =
        'Opening your email app&hellip; If it does not open automatically, <a href="' +
        escapeHtml(mailtoHref) +
        '">click here to compose your email</a>.';

      window.location.href = mailtoHref;
    });
  }
})();
