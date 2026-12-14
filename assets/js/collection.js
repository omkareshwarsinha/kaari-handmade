/**
 * Kaari Handmade — collection page
 * Category filtering is URL-driven (?category=flowers) so links from the home
 * page and the footer land on the right filter.
 */
(function () {
  "use strict";

  var grid = document.getElementById("collectionGrid");
  var empty = document.getElementById("collectionEmpty");
  if (!grid || !window.KAARI_CATALOG) return;

  var catalogue = window.KAARI_CATALOG;
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
  var validCategories = catalogue.categories.map(function (cat) { return cat.id; });
  var params = new URLSearchParams(window.location.search);
  var active = params.get("category") || "all";

  if (validCategories.indexOf(active) === -1) active = "all";

  function updateChips() {
    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.getAttribute("data-category") === active));
    });
  }

  function render() {
    var items = catalogue.products.filter(function (item) {
      return active === "all" || item.category === active;
    });

    grid.innerHTML = items
      .map(function (item, index) { return catalogue.cardHtml(item, index); })
      .join("");

    if (empty) empty.hidden = items.length > 0;
    updateChips();

    try {
      var url = new URL(window.location.href);
      if (active === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", active);
      window.history.replaceState({}, "", url);
    } catch (error) {
      /* URL may not be constructible in very old browsers; filtering still works. */
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      active = chip.getAttribute("data-category") || "all";
      render();
    });
  });

  render();
})();
