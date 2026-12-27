/* =========================================================
   Jason Aguirre — shared script for every page.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Settings ----------
     Visitor stats with GoatCounter (free, no cookies).
     After you sign up at goatcounter.com, put your code between the quotes.
     Example: if your dashboard is https://jasonaguirre.goatcounter.com, use "jasonaguirre".
     Leave it empty to keep stats off. */
  var GOATCOUNTER_CODE = "jason-aguirre";

  window.__siteReady = true;
  var root = document.documentElement;
  var motionOK = root.classList.contains("motion");

  /* ---------- Copyright year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Photos ----------
     Each photo tries its file in /images first, then the old Wix copy (data-fallback).
     If both are missing: optional photos (data-optional) quietly disappear and their
     section goes full width; other photos show a box naming the file to add. */
  document.querySelectorAll("[data-file] img").forEach(function (img) {
    function onError() {
      var fallback = img.getAttribute("data-fallback");
      if (fallback) {
        img.removeAttribute("data-fallback");
        img.src = fallback;
        return;
      }
      img.removeEventListener("error", onError);
      var box = img.closest("[data-file]");
      if (!box) return;
      if (box.hasAttribute("data-optional")) {
        var layout = box.closest(".split, .feature");
        if (layout) layout.classList.add("no-photo");
        if (box.classList.contains("panel-media")) { box.classList.add("is-missing"); }
        else { box.remove(); }
      } else {
        box.classList.add("is-missing");
      }
    }
    img.addEventListener("error", onError);
    if (img.complete && img.naturalWidth === 0) onError();
  });

  /* ---------- Header turns solid once you scroll ---------- */
  var header = document.querySelector("[data-header]");
  function updateHeader() {
    if (!header || header.getAttribute("data-header") === "solid") return;
    header.classList.toggle("is-solid", window.scrollY > 24);
  }
  if (header && header.getAttribute("data-header") === "solid") header.classList.add("is-solid");
  updateHeader();

  /* ---------- Mobile menu ---------- */
  var menuButton = document.querySelector("[data-menu-button]");
  var menu = document.querySelector("[data-menu]");
  if (menuButton && menu) {
    menu.querySelectorAll("li").forEach(function (li, i) { li.style.setProperty("--i", i); });
    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "Close" : "Menu";
      if (open) { var first = menu.querySelector("a"); if (first) first.focus(); }
    }
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); menuButton.focus(); }
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    window.matchMedia("(min-width: 981px)").addEventListener("change", function (mq) { if (mq.matches) setMenu(false); });
  }

  /* ---------- Headings that rise in word by word ---------- */
  if (motionOK) {
    document.querySelectorAll("[data-split]").forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", el.textContent.trim());
      el.textContent = "";
      words.forEach(function (word, i) {
        var outer = document.createElement("span");
        outer.className = "split-word";
        outer.setAttribute("aria-hidden", "true");
        var inner = document.createElement("span");
        inner.textContent = word;
        inner.style.setProperty("--i", i);
        outer.appendChild(inner);
        el.appendChild(outer);
        if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
      });
    });
  }
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.querySelectorAll(".hero").forEach(function (h) { h.classList.add("is-in"); });
    });
  });

  /* ---------- Sections and photos appear as you scroll ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  if (motionOK && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Gentle parallax on header photos and videos ---------- */
  var heroMedia = document.querySelectorAll(".hero-media");
  var ticking = false;
  function onScroll() {
    updateHeader();
    if (!motionOK || ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      heroMedia.forEach(function (m) {
        if (y < window.innerHeight * 1.2) m.style.transform = "translate3d(0," + (y * 0.25).toFixed(1) + "px,0)";
      });
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Background videos ----------
     Plays muted and looping behind the header text. Skipped for visitors who ask
     for reduced motion or data saving; they see the still photo instead. */
  var saveData = navigator.connection && navigator.connection.saveData;
  document.querySelectorAll(".hero-video").forEach(function (video) {
    var hero = video.closest(".hero");
    var toggle = hero ? hero.querySelector(".video-toggle") : null;
    if (!motionOK || saveData) { video.remove(); return; }
    var userPaused = false;

    video.addEventListener("playing", function () {
      hero.classList.add("is-playing");
      if (toggle) { toggle.hidden = false; toggle.textContent = "Pause video"; }
    });
    video.addEventListener("pause", function () {
      if (toggle) toggle.textContent = "Play video";
    });
    if (toggle) {
      toggle.addEventListener("click", function () {
        if (video.paused) { userPaused = false; video.play(); }
        else { userPaused = true; video.pause(); }
      });
    }
    // Pause when the header scrolls out of view, to save battery
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !userPaused) { var p = video.play(); if (p) p.catch(function () {}); }
          else if (!entry.isIntersecting) { video.pause(); }
        });
      }).observe(hero);
    }
    video.preload = "auto";
    var p = video.play();
    if (p) p.catch(function () {});
  });

  /* ---------- Click-to-play YouTube videos ----------
     Shows a still until someone presses play, then loads YouTube's
     privacy-enhanced player. Without the script, the button links to YouTube. */
  document.querySelectorAll("[data-youtube]").forEach(function (box) {
    var button = box.querySelector(".play-button");
    if (!button) return;
    button.addEventListener("click", function (e) {
      e.preventDefault();
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + box.getAttribute("data-youtube") + "?autoplay=1&rel=0";
      frame.title = box.getAttribute("data-title") || "Video";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(frame);
      frame.focus();
    });
  });

  /* ---------- Visitor stats ---------- */
  if (GOATCOUNTER_CODE) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
    document.body.appendChild(s);
  }
})();
