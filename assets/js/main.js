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

  // 3. Dynamic Original Games Catalogue (games.html)
  var catalogEl = document.querySelector("[data-games-catalog]");
  if (catalogEl && Array.isArray(window.S3A_GAMES)) {
    var renderGames = function (filter) {
      var list = window.S3A_GAMES.filter(function (g) {
        return filter === "all" || g.status === filter;
      });

      var html = list.map(function (g) {
        var tags = (g.genre || []).map(function (t) {
          return '<span class="meta-tag">' + escapeHtml(t) + "</span>";
        }).join("");
        if (g.orientation) tags += '<span class="meta-tag">' + escapeHtml(g.orientation) + '</span>';

        var platforms = Array.isArray(g.platforms) ? g.platforms.map(escapeHtml).join(" &bull; ") : "";

        return (
          '<article class="flagship-panel" data-reveal>' +
            '<div class="flagship-media">' +
              '<img src="' + escapeHtml(g.cardImage) + '" alt="' + escapeHtml(g.cardImageAlt) + '" loading="lazy" width="512" height="512">' +
            "</div>" +
            '<div class="flagship-body">' +
              '<div><span class="badge badge-coral">' + escapeHtml(g.statusLabel) + "</span></div>" +
              '<h2 class="flagship-title">' + escapeHtml(g.title) + "</h2>" +
              '<div class="flagship-sub">' + escapeHtml(g.storeTitle) + "</div>" +
              "<p>" + escapeHtml(g.shortDescription) + "</p>" +
              '<div class="tag-row">' + tags + "</div>" +
              '<div class="flagship-meta">' +
                '<span class="platform-label">' + platforms + "</span>" +
                '<a class="btn btn-coral" href="' + escapeHtml(g.detailUrl) + '">Explore Game &rarr;</a>' +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      html +=
        '<div class="roadmap-strip" data-reveal data-delay="1">' +
          '<div class="roadmap-strip-copy">' +
            '<span class="badge">Creating Our Own Games</span>' +
            '<h3>More Original S3A Studio Games Ahead</h3>' +
            '<p>S3A Studio creates, owns, and publishes only its own original mobile games across genres. Future titles in development will appear here once announced.</p>' +
          "</div>" +
          '<a class="btn btn-outline" href="news.html">Development Updates</a>' +
        "</div>";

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

  // 4. Gameplay screenshot lightbox (games/number-overdrive.html)
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lbImg = lightbox.querySelector("[data-lightbox-img]");
    var lbCaption = lightbox.querySelector("[data-lightbox-caption]");
    var lbClose = lightbox.querySelector("[data-lightbox-close]");
    var lastTrigger = null;

    var openLightbox = function (trigger) {
      lastTrigger = trigger;
      lbImg.src = trigger.getAttribute("data-screenshot");
      lbImg.alt = trigger.getAttribute("data-caption") || "Gameplay screenshot";
      lbCaption.textContent = trigger.getAttribute("data-caption") || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbClose.focus();
    };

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

    eachNode(document.querySelectorAll("[data-screenshot]"), function (el) {
      el.addEventListener("click", function () {
        openLightbox(el);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(el);
        }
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
        statusEl.style.color = "#FF9F1C";
        statusEl.textContent =
          "Direct email contact is currently being configured.";
        return;
      }

      var nameInput = contactForm.querySelector("#sender-name");
      var topicInput = contactForm.querySelector("#sender-topic");
      var msgInput = contactForm.querySelector("#sender-message");

      var name = nameInput ? nameInput.value.trim() : "";
      var topic = topicInput ? topicInput.value : "General Question";
      var msg = msgInput ? msgInput.value.trim() : "";

      if (!name || !msg) {
        statusEl.style.color = "#FF9F1C";
        statusEl.textContent = "Please enter your name and message before opening your email app.";
        return;
      }

      var subject = encodeURIComponent("[S3A Studio] " + topic + " — " + name);
      var body = encodeURIComponent(msg + "\n\nSent from: " + name);
      var mailtoHref = "mailto:" + email + "?subject=" + subject + "&body=" + body;

      statusEl.style.color = "#FF5A36";
      statusEl.innerHTML =
        'Opening your email app&hellip; If it does not open automatically, <a href="' +
        escapeHtml(mailtoHref) +
        '">click here to compose your email</a>.';

      window.location.href = mailtoHref;
    });
  }

  // 6. Minimal Progressive Scroll-Reveal Animations (Respects prefers-reduced-motion)
  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-anim");

    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    var observeReveals = function (scope) {
      eachNode((scope || document).querySelectorAll("[data-reveal]"), function (el) {
        if (!el.classList.contains("is-visible")) {
          revealObserver.observe(el);
        }
      });
    };

    observeReveals(document);

    // Re-observe dynamically rendered catalog cards on games.html
    if (catalogEl) {
      var origCatalogBtns = document.querySelectorAll("[data-filter]");
      eachNode(origCatalogBtns, function (btn) {
        btn.addEventListener("click", function () {
          observeReveals(catalogEl);
        });
      });
    }
  }
})();
