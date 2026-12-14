/**
 * Kaari Handmade — home page
 * Renders the featured products from the catalogue.
 */
(function () {
  "use strict";

  var grid = document.querySelector("[data-featured-products]");
  if (!grid || !window.KAARI_CATALOG) return;

  var catalogue = window.KAARI_CATALOG;
  var featured = catalogue.products.filter(function (item) { return item.featured; });

  if (!featured.length) featured = catalogue.products.slice(0, 4);
  featured = featured.slice(0, 4);

  grid.innerHTML = featured
    .map(function (item, index) { return catalogue.cardHtml(item, index); })
    .join("");
})();
