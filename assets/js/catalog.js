/**
 * ==========================================================================
 * Kaari Handmade — catalogue rendering helpers
 * ==========================================================================
 * Shared by the home page, collection and product detail pages.
 */
window.KAARI_CATALOG = (function () {
  "use strict";

  var ui = window.KAARI_UI;
  var products = window.KAARI_PRODUCTS || [];
  var categories = window.KAARI_CATEGORIES || [];

  function category(id) {
    return categories.find(function (cat) { return cat.id === id; }) || null;
  }

  function product(id) {
    return products.find(function (item) { return item.id === id; }) || null;
  }

  function categoryLabel(id) {
    var cat = category(id);
    return cat && cat.id !== "all" ? cat.label : "Custom creation";
  }

  function priceLabel(item) {
    if (item.startingPrice != null && item.startingPrice !== "") {
      return "From " + ui.formatPrice(item.startingPrice);
    }
    return "Price on enquiry";
  }

  function cardHtml(item, index) {
    var delay = index ? " style=\"--card-delay:" + (index * 0.06).toFixed(2) + "s\"" : "";
    return (
      '<article class="product-card"' + delay + '>' +
        '<a class="product-card__media" href="product.html?id=' + encodeURIComponent(item.id) + '" aria-label="View ' + ui.escapeHtml(item.name) + '">' +
          '<img src="' + ui.escapeHtml(item.image) + '" alt="' + ui.escapeHtml(item.alt || item.name) + '" loading="lazy" width="600" height="750">' +
          (item.sample ? '<span class="product-card__badge">Sample piece</span>' : '') +
        '</a>' +
        '<div class="product-card__body">' +
          '<p class="product-card__cat">' + ui.escapeHtml(categoryLabel(item.category)) + '</p>' +
          '<h3 class="product-card__name"><a href="product.html?id=' + encodeURIComponent(item.id) + '">' + ui.escapeHtml(item.name) + '</a></h3>' +
          '<p class="product-card__desc">' + ui.escapeHtml(item.short) + '</p>' +
          '<div class="product-card__foot">' +
            '<span class="product-card__price">' + ui.escapeHtml(priceLabel(item)) + '</span>' +
            '<div class="product-card__actions">' +
              '<a href="product.html?id=' + encodeURIComponent(item.id) + '">View details</a>' +
              '<a href="custom-order.html?product=' + encodeURIComponent(item.id) + '">Customise</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  return {
    products: products,
    categories: categories,
    category: category,
    product: product,
    categoryLabel: categoryLabel,
    priceLabel: priceLabel,
    cardHtml: cardHtml,
  };
})();
