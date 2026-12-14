/**
 * Kaari Handmade — product detail page
 * Renders one product from ?id=, with customisation choices that carry over
 * into the custom order builder.
 */
(function () {
  "use strict";

  var catalogue = window.KAARI_CATALOG;
  var detail = document.getElementById("productDetail");
  var relatedSection = document.getElementById("relatedSection");
  var missing = document.getElementById("productMissing");
  if (!catalogue || !detail || !missing) return;

  var params = new URLSearchParams(window.location.search);
  var item = catalogue.product(params.get("id"));

  if (!item) {
    detail.hidden = true;
    if (relatedSection) relatedSection.hidden = true;
    missing.hidden = false;
    document.title = "Piece not found — Kaari Handmade";
    return;
  }

  var category = catalogue.category(item.category);
  var colors = item.colors && item.colors.length ? item.colors : ["Ivory", "Sage", "Cocoa"];
  var sizes = item.sizes && item.sizes.length ? item.sizes : ["Small", "Medium", "Large", "Not sure yet"];
  var selected = { color: colors[0], size: sizes[0], qty: 1 };

  /* ---------- Static fields ---------- */
  document.title = item.name + " — Kaari Handmade";
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", item.short + " Handmade to order by Kaari Handmade.");
  var canonical = document.getElementById("canonicalLink");
  if (canonical) canonical.href = window.location.origin + window.location.pathname + "?id=" + encodeURIComponent(item.id);
  var ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", window.location.origin + window.location.pathname + "?id=" + encodeURIComponent(item.id));

  document.getElementById("productName").textContent = item.name;
  document.getElementById("productDesc").textContent = item.description;
  document.getElementById("productCategory").textContent = catalogue.categoryLabel(item.category);
  document.getElementById("productPrice").textContent = catalogue.priceLabel(item);
  var priceSmall = document.createElement("small");
  priceSmall.textContent = "Final price is confirmed with the studio";
  document.getElementById("productPrice").appendChild(priceSmall);
  document.getElementById("productSample").hidden = !item.sample;
  document.getElementById("crumbName").textContent = item.name;

  var image = document.getElementById("productImage");
  image.src = item.image;
  image.alt = item.alt || item.name;

  /* ---------- Colour chips ---------- */
  var colorWrap = document.getElementById("colorOptions");
  var colorValue = document.getElementById("colorValue");
  colors.forEach(function (name) {
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.setAttribute("aria-pressed", String(name === selected.color));
    var swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.style.background = (window.KAARI_COLORS && window.KAARI_COLORS[name]) || "#DCCBB8";
    chip.appendChild(swatch);
    chip.appendChild(document.createTextNode(name));
    chip.addEventListener("click", function () {
      selected.color = name;
      colorWrap.querySelectorAll(".chip").forEach(function (el) { el.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      update();
    });
    colorWrap.appendChild(chip);
  });
  colorValue.textContent = selected.color;

  /* ---------- Sizes ---------- */
  var sizeWrap = document.getElementById("sizeOptions");
  var sizeValue = document.getElementById("sizeValue");
  sizes.forEach(function (name) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = name;
    btn.setAttribute("aria-pressed", String(name === selected.size));
    btn.addEventListener("click", function () {
      selected.size = name;
      sizeWrap.querySelectorAll("button").forEach(function (el) { el.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      sizeValue.textContent = name;
      update();
    });
    sizeWrap.appendChild(btn);
  });
  sizeValue.textContent = selected.size;

  /* ---------- Quantity ---------- */
  var qtyInput = document.getElementById("qtyInput");
  function setQty(next) {
    selected.qty = Math.max(1, Math.min(20, next));
    qtyInput.value = String(selected.qty);
    update();
  }
  document.getElementById("qtyMinus").addEventListener("click", function () { setQty(selected.qty - 1); });
  document.getElementById("qtyPlus").addEventListener("click", function () { setQty(selected.qty + 1); });
  qtyInput.addEventListener("change", function () {
    setQty(parseInt(qtyInput.value, 10) || 1);
  });

  /* ---------- Actions ---------- */
  var customiseLink = document.getElementById("customiseLink");
  var whatsappLink = document.getElementById("whatsappLink");

  function update() {
    var query = new URLSearchParams();
    query.set("product", item.id);
    query.set("color", selected.color);
    query.set("size", selected.size);
    query.set("qty", String(selected.qty));
    customiseLink.href = "custom-order.html?" + query.toString();
    colorValue.textContent = selected.color;
    sizeValue.textContent = selected.size;
  }

  var waUrl = window.KAARI_UI.whatsappUrl(
    "Hi Kaari Handmade! I'm interested in the " + item.name + " (" + catalogue.categoryLabel(item.category) + "). Could you tell me more?"
  );
  if (waUrl) {
    whatsappLink.href = waUrl;
    whatsappLink.hidden = false;
  }

  update();

  /* ---------- Related ---------- */
  var related = catalogue.products
    .filter(function (entry) { return entry.id !== item.id && entry.category === item.category; })
    .slice(0, 3);

  if (!related.length) {
    related = catalogue.products.filter(function (entry) { return entry.id !== item.id; }).slice(0, 3);
  }

  var relatedGrid = document.getElementById("relatedGrid");
  if (related.length && relatedGrid) {
    relatedGrid.innerHTML = related.map(function (entry, index) {
      return catalogue.cardHtml(entry, index);
    }).join("");
    relatedSection.hidden = false;
  }
})();
