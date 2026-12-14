/**
 * ==========================================================================
 * Kaari Handmade — shared UI behaviour
 * ==========================================================================
 * Navigation, scroll reveals, marquee, footer year and small helpers used
 * across every page. No dependencies.
 */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ----------------------------------------------------------------------
   * Header: subtle border once the page scrolls
   * -------------------------------------------------------------------- */
  var header = $("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------------
   * Mobile menu
   * -------------------------------------------------------------------- */
  var toggle = $("[data-nav-toggle]");
  var menu = $("[data-mobile-menu]");

  if (toggle && menu) {
    var lastFocused = null;

    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
      menu.inert = !open;
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);

      if (open) {
        lastFocused = document.activeElement;
        var first = menu.querySelector("a[href], button");
        if (first) first.focus();
      } else if (lastFocused) {
        lastFocused.focus();
        lastFocused = null;
      }
    };

    menu.inert = true;
    menu.setAttribute("aria-hidden", "true");

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });

    menu.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusables = $$("a[href], button:not([disabled])", menu).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* ----------------------------------------------------------------------
   * Scroll reveals
   * -------------------------------------------------------------------- */
  var revealEls = $$(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ----------------------------------------------------------------------
   * Marquee: duplicate the group so the loop is seamless
   * -------------------------------------------------------------------- */
  $$(".marquee__track").forEach(function (track) {
    var group = track.querySelector(".marquee__group");
    if (!group) return;
    var clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  /* ----------------------------------------------------------------------
   * Footer year
   * -------------------------------------------------------------------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ----------------------------------------------------------------------
   * Helpers shared with page scripts
   * -------------------------------------------------------------------- */
  function whatsappNumber() {
    var config = window.KAARI_CONFIG || {};
    return ((config.whatsapp && config.whatsapp.number) || "").replace(/\D/g, "");
  }

  function whatsappUrl(message) {
    var number = whatsappNumber();
    if (!number) return null;
    var text = encodeURIComponent(message || "");
    return "https://wa.me/" + number + (text ? "?text=" + text : "");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function formatPrice(amount) {
    var config = window.KAARI_CONFIG || {};
    var currency = config.currency || "₹";
    return currency + Number(amount).toLocaleString("en-IN");
  }

  function formatDate(value) {
    if (!value) return "";
    var date = new Date(value + "T00:00:00");
    if (isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  window.KAARI_UI = {
    whatsappNumber: whatsappNumber,
    whatsappUrl: whatsappUrl,
    escapeHtml: escapeHtml,
    formatPrice: formatPrice,
    formatDate: formatDate,
    $: $,
    $$: $$,
  };
})();
