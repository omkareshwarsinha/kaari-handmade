/**
 * Kaari Handmade — custom order builder
 * --------------------------------------------------------------------------
 * Five-step enquiry form with validation, an image upload preview, a live
 * summary and a WhatsApp / clipboard handoff. No data is stored on the site.
 */
(function () {
  "use strict";
  if (!window.KAARI_UI || !window.KAARI_CATALOG) return;

  var $ = window.KAARI_UI.$;
  var $$ = window.KAARI_UI.$$;
  var catalogue = window.KAARI_CATALOG;
  var config = window.KAARI_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------------------
   * Elements
   * ------------------------------------------------------------------- */
  var builder = $("#builder");
  var form = $("#orderForm");
  var steps = $$(".step");
  var progressSteps = $$("[data-step-target]");
  var backBtn = $("#backBtn");
  var nextBtn = $("#nextBtn");
  var submitBtn = $("#submitBtn");
  var summaryList = $("#summaryList");
  var summaryStep = $("#summaryStep");
  var summaryThumb = $("#summaryThumb");
  var status = $("#builderStatus");
  var success = $("#builderSuccess");
  var successTitle = $("#successTitle");
  var successText = $("#successText");
  var successWhatsapp = $("#successWhatsapp");
  var successCopy = $("#successCopy");
  var successSummary = $("#successSummary");
  var startNewBtn = $("#startNewBtn");

  var productChoices = $("#productChoices");
  var customIdeaField = $("#customIdeaField");
  var customIdea = $("#customIdea");
  var productError = $("#productError");

  var colorOptions = $("#colorOptions");
  var sizeOptions = $("#sizeOptions");
  var qtyInput = $("#qtyInput");

  var uploadZone = $("#uploadZone");
  var referenceInput = $("#referenceInput");
  var uploadPreview = $("#uploadPreview");
  var referencePreview = $("#referencePreview");
  var removeReference = $("#removeReference");
  var uploadError = $("#uploadError");
  var uploadField = uploadZone.closest(".field");

  var requiredDate = $("#requiredDate");
  var dateError = $("#dateError");

  var customerName = $("#customerName");
  var customerWhatsapp = $("#customerWhatsapp");
  var customerEmail = $("#customerEmail");
  var confirmDetails = $("#confirmDetails");
  var confirmField = $("#confirmField");
  var reviewCard = $("#reviewCard");
  var whatsappNotice = $("#whatsappNotice");
  var handoffMeta = $("#handoffMeta");

  var lastSummary = "";

  /* ---------------------------------------------------------------------
   * State
   * ------------------------------------------------------------------- */
  var initial = {
    step: 1,
    maxStep: 1,
    productId: "",
    customIdea: "",
    color: "",
    size: "",
    qty: 1,
    personalisation: "",
    nameTag: false,
    referenceName: "",
    referenceData: "",
    instructions: "",
    budget: "",
    requiredDate: "",
    name: "",
    whatsapp: "",
    email: "",
  };
  var state = Object.assign({}, initial);
  var selectedProduct = null;

  var defaultColors = Object.keys(window.KAARI_COLORS || {});
  if (!defaultColors.length) defaultColors = ["Ivory", "Sage", "Cocoa"];
  var defaultSizes = ["Small", "Medium", "Large", "Not sure yet"];

  /* ---------------------------------------------------------------------
   * Small helpers
   * ------------------------------------------------------------------- */
  function clampQty(value) {
    var number = parseInt(value, 10);
    if (isNaN(number)) number = 1;
    return Math.max(1, Math.min(20, number));
  }

  function todayISO() {
    var now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function announce(message) {
    if (status) status.textContent = message;
  }

  function colorsFor(product) {
    return product && product.colors && product.colors.length ? product.colors : defaultColors;
  }

  function sizesFor(product) {
    return product && product.sizes && product.sizes.length ? product.sizes : defaultSizes;
  }

  /* ---------------------------------------------------------------------
   * Step 1: product choices
   * ------------------------------------------------------------------- */
  function renderProductChoices() {
    var html = catalogue.products.map(function (item) {
      return (
        '<button class="choose-card" type="button" data-product-id="' + window.KAARI_UI.escapeHtml(item.id) + '" aria-pressed="false">' +
          '<img class="choose-card__thumb" src="' + window.KAARI_UI.escapeHtml(item.image) + '" alt="" loading="lazy" width="80" height="90">' +
          '<span class="choose-card__name">' + window.KAARI_UI.escapeHtml(item.name) +
            '<span class="choose-card__meta">' + window.KAARI_UI.escapeHtml(catalogue.categoryLabel(item.category)) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join("");

    html +=
      '<button class="choose-card" type="button" data-product-id="custom" aria-pressed="false">' +
        '<span class="choose-card__thumb choose-card__thumb--icon" aria-hidden="true">' +
          '<svg viewBox="0 0 40 40" fill="none"><g stroke="currentColor" stroke-width="1.3">' +
            '<ellipse cx="20" cy="11" rx="4.4" ry="6.4"/>' +
            '<ellipse cx="20" cy="11" rx="4.4" ry="6.4" transform="rotate(72 20 20)"/>' +
            '<ellipse cx="20" cy="11" rx="4.4" ry="6.4" transform="rotate(144 20 20)"/>' +
            '<ellipse cx="20" cy="11" rx="4.4" ry="6.4" transform="rotate(216 20 20)"/>' +
            '<ellipse cx="20" cy="11" rx="4.4" ry="6.4" transform="rotate(288 20 20)"/>' +
            '<circle cx="20" cy="20" r="3.1"/></g></svg>' +
        '</span>' +
        '<span class="choose-card__name">Something custom<span class="choose-card__meta">Start from a blank page</span></span>' +
      '</button>';

    productChoices.innerHTML = html;

    $$(".choose-card", productChoices).forEach(function (card) {
      card.addEventListener("click", function () {
        selectProduct(card.getAttribute("data-product-id"));
      });
    });
  }

  function selectProduct(id) {
    state.productId = id;
    selectedProduct = id === "custom" ? null : catalogue.product(id);

    $$(".choose-card", productChoices).forEach(function (card) {
      card.setAttribute("aria-pressed", String(card.getAttribute("data-product-id") === id));
    });

    customIdeaField.hidden = id !== "custom";
    productError.hidden = true;

    var colors = colorsFor(selectedProduct);
    var sizes = sizesFor(selectedProduct);
    state.color = colors[0];
    state.size = sizes[0];

    renderPreferences();
    updateSummary();
    announce(selectedProduct ? selectedProduct.name + " selected." : "Custom idea selected.");
  }

  /* ---------------------------------------------------------------------
   * Step 2: preference controls
   * ------------------------------------------------------------------- */
  function renderPreferences() {
    var colors = colorsFor(selectedProduct);
    var sizes = sizesFor(selectedProduct);
    if (colors.indexOf(state.color) === -1) state.color = colors[0];
    if (sizes.indexOf(state.size) === -1) state.size = sizes[0];

    colorOptions.innerHTML = colors.concat(["Not sure yet"].filter(function (name) {
      return colors.indexOf(name) === -1;
    })).map(function (name) {
      var swatch = name === "Not sure yet"
        ? '<span class="swatch" style="background:linear-gradient(135deg,#F8F4ED 50%,#A4A58B 50%)"></span>'
        : '<span class="swatch" style="background:' + ((window.KAARI_COLORS && window.KAARI_COLORS[name]) || "#DCCBB8") + '"></span>';
      return '<button class="chip" type="button" data-color="' + window.KAARI_UI.escapeHtml(name) + '" aria-pressed="' +
        String(name === state.color) + '">' + swatch + window.KAARI_UI.escapeHtml(name) + "</button>";
    }).join("");

    sizeOptions.innerHTML = sizes.map(function (name) {
      return '<button type="button" data-size="' + window.KAARI_UI.escapeHtml(name) + '" aria-pressed="' +
        String(name === state.size) + '">' + window.KAARI_UI.escapeHtml(name) + "</button>";
    }).join("");

    $$("[data-color]", colorOptions).forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.color = chip.getAttribute("data-color");
        $$("[data-color]", colorOptions).forEach(function (el) {
          el.setAttribute("aria-pressed", String(el === chip));
        });
        updateSummary();
      });
    });

    $$("[data-size]", sizeOptions).forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.size = chip.getAttribute("data-size");
        $$("[data-size]", sizeOptions).forEach(function (el) {
          el.setAttribute("aria-pressed", String(el === chip));
        });
        updateSummary();
      });
    });

    qtyInput.value = String(state.qty);
  }

  $("#qtyMinus").addEventListener("click", function () {
    state.qty = clampQty(state.qty - 1);
    qtyInput.value = String(state.qty);
    updateSummary();
  });
  $("#qtyPlus").addEventListener("click", function () {
    state.qty = clampQty(state.qty + 1);
    qtyInput.value = String(state.qty);
    updateSummary();
  });
  qtyInput.addEventListener("change", function () {
    state.qty = clampQty(qtyInput.value);
    qtyInput.value = String(state.qty);
    updateSummary();
  });

  /* ---------------------------------------------------------------------
   * Simple field bindings
   * ------------------------------------------------------------------- */
  function bindText(id, key) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", function () {
      state[key] = el.value;
      updateSummary();
    });
  }

  bindText("customIdea", "customIdea");
  bindText("personalisation", "personalisation");
  bindText("instructions", "instructions");
  bindText("budget", "budget");
  bindText("customerName", "name");
  bindText("customerWhatsapp", "whatsapp");
  bindText("customerEmail", "email");

  $("#nameTag").addEventListener("change", function () {
    state.nameTag = this.checked;
    updateSummary();
  });

  requiredDate.addEventListener("change", function () {
    state.requiredDate = requiredDate.value;
    updateSummary();
  });

  /* ---------------------------------------------------------------------
   * Reference image upload
   * ------------------------------------------------------------------- */
  function showUploadError(message) {
    if (uploadField) uploadField.classList.add("is-invalid");
    if (uploadError) uploadError.textContent = message;
    referenceInput.setAttribute("aria-invalid", "true");
    announce(message);
  }

  function clearUploadError() {
    if (uploadField) uploadField.classList.remove("is-invalid");
    referenceInput.setAttribute("aria-invalid", "false");
  }

  function handleReference(file) {
    clearUploadError();
    if (!file) return;

    if (!/^image\//.test(file.type)) {
      showUploadError("Please choose an image file (JPG, PNG, WebP or GIF).");
      referenceInput.value = "";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showUploadError("That image is larger than 8 MB. Please choose a smaller one.");
      referenceInput.value = "";
      return;
    }

    var reader = new FileReader();
    reader.onload = function () {
      state.referenceData = String(reader.result || "");
      state.referenceName = file.name;
      referencePreview.src = state.referenceData;
      uploadPreview.hidden = false;
      uploadZone.hidden = true;
      announce("Reference image added: " + file.name);
      updateSummary();
    };
    reader.onerror = function () {
      showUploadError("That image could not be read. Please try another file.");
    };
    reader.readAsDataURL(file);
  }

  referenceInput.addEventListener("change", function () {
    handleReference(referenceInput.files && referenceInput.files[0]);
  });

  removeReference.addEventListener("click", function () {
    state.referenceData = "";
    state.referenceName = "";
    referenceInput.value = "";
    referencePreview.removeAttribute("src");
    uploadPreview.hidden = true;
    uploadZone.hidden = false;
    clearUploadError();
    updateSummary();
    announce("Reference image removed.");
  });

  ["dragenter", "dragover"].forEach(function (eventName) {
    uploadZone.addEventListener(eventName, function (event) {
      event.preventDefault();
      uploadZone.classList.add("is-dragover");
    });
  });
  ["dragleave", "drop"].forEach(function (eventName) {
    uploadZone.addEventListener(eventName, function (event) {
      event.preventDefault();
      uploadZone.classList.remove("is-dragover");
    });
  });
  uploadZone.addEventListener("drop", function (event) {
    if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
      handleReference(event.dataTransfer.files[0]);
    }
  });

  /* ---------------------------------------------------------------------
   * Live summary
   * ------------------------------------------------------------------- */
  function summaryRows() {
    var rows = [];
    var piece = selectedProduct
      ? selectedProduct.name
      : state.productId === "custom" ? "Something custom" : "Not chosen yet";
    rows.push(["Piece", piece]);
    if (state.productId === "custom" && state.customIdea) rows.push(["Idea", state.customIdea]);
    if (selectedProduct) rows.push(["Category", catalogue.categoryLabel(selectedProduct.category)]);
    if (state.color) rows.push(["Colour", state.color]);
    if (state.size) rows.push(["Size", state.size]);
    rows.push(["Quantity", String(state.qty)]);
    if (state.requiredDate) rows.push(["Needed by", window.KAARI_UI.formatDate(state.requiredDate)]);
    if (state.name) rows.push(["Name", state.name]);
    return rows;
  }

  function updateSummary() {
    if (!summaryList) return;
    summaryList.innerHTML = summaryRows().map(function (row) {
      return '<div class="summary-list__row"><span class="summary-list__label">' +
        window.KAARI_UI.escapeHtml(row[0]) + '</span><span class="summary-list__value">' +
        window.KAARI_UI.escapeHtml(row[1]) + "</span></div>";
    }).join("");
    if (summaryThumb) {
      summaryThumb.src = selectedProduct ? selectedProduct.image : "assets/img/cat-custom.jpg";
      summaryThumb.alt = selectedProduct ? selectedProduct.alt || selectedProduct.name : "";
    }
  }

  /* ---------------------------------------------------------------------
   * Steps & validation
   * ------------------------------------------------------------------- */
  function setFieldState(input, invalid) {
    if (!input) return;
    var field = input.closest(".field");
    if (field) field.classList.toggle("is-invalid", invalid);
    input.setAttribute("aria-invalid", String(invalid));
  }

  function validateStep(step) {
    var firstInvalid = null;

    if (step === 1) {
      var hasIdea = state.customIdea.trim().length > 0;
      var missing = !state.productId || (state.productId === "custom" && !hasIdea);
      productError.hidden = !missing;
      customIdeaField.classList.toggle("is-invalid", state.productId === "custom" && !hasIdea);
      customIdea.setAttribute("aria-invalid", String(state.productId === "custom" && !hasIdea));
      if (missing) firstInvalid = state.productId === "custom" ? customIdea : productChoices.querySelector(".choose-card");
    }

    if (step === 3 && state.requiredDate) {
      var invalidDate = state.requiredDate < todayISO();
      setFieldState(requiredDate, invalidDate);
      if (invalidDate) firstInvalid = requiredDate;
    }

    if (step === 4) {
      var invalidName = state.name.trim().length < 2;
      var digits = state.whatsapp.replace(/\D/g, "");
      var invalidWhatsapp = digits.length < 8 || digits.length > 15;
      var invalidEmail = state.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim());

      setFieldState(customerName, invalidName);
      setFieldState(customerWhatsapp, invalidWhatsapp);
      setFieldState(customerEmail, invalidEmail);

      if (invalidName) firstInvalid = customerName;
      else if (invalidWhatsapp) firstInvalid = customerWhatsapp;
      else if (invalidEmail) firstInvalid = customerEmail;
    }

    if (step === 5) {
      var unconfirmed = !confirmDetails.checked;
      if (confirmField) confirmField.classList.toggle("is-invalid", unconfirmed);
      confirmDetails.setAttribute("aria-invalid", String(unconfirmed));
      if (unconfirmed) firstInvalid = confirmDetails;
    }

    if (firstInvalid) {
      if (typeof firstInvalid.focus === "function") firstInvalid.focus({ preventScroll: false });
      announce("Please check the highlighted details.");
      return false;
    }
    return true;
  }

  function go(step, scroll) {
    step = Math.max(1, Math.min(5, step));
    state.step = step;
    state.maxStep = Math.max(state.maxStep, step);

    steps.forEach(function (fieldset) {
      fieldset.hidden = Number(fieldset.getAttribute("data-step")) !== step;
    });

    progressSteps.forEach(function (button) {
      var number = Number(button.getAttribute("data-step-target"));
      button.classList.toggle("is-active", number === step);
      button.classList.toggle("is-done", number < step);
      if (number === step) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
      button.disabled = number > state.maxStep;
    });

    backBtn.hidden = step === 1;
    nextBtn.hidden = step === 5;
    submitBtn.hidden = step !== 5;

    if (summaryStep) summaryStep.textContent = "Step " + step + " of 5";

    if (step === 5) renderReview();
    updateSummary();

    if (scroll) {
      builder.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      var title = steps[step - 1].querySelector(".step__title");
      if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
      }
    }
  }

  nextBtn.addEventListener("click", function () {
    if (validateStep(state.step)) go(state.step + 1, true);
  });

  backBtn.addEventListener("click", function () {
    go(state.step - 1, true);
  });

  progressSteps.forEach(function (button) {
    button.addEventListener("click", function () {
      var target = Number(button.getAttribute("data-step-target"));
      if (target <= state.maxStep) go(target, true);
    });
  });

  /* ---------------------------------------------------------------------
   * Review
   * ------------------------------------------------------------------- */
  function reviewValue(step) {
    if (step === 1) {
      if (selectedProduct) return selectedProduct.name + " · " + catalogue.categoryLabel(selectedProduct.category);
      if (state.productId === "custom") return "Something custom" + (state.customIdea ? "\n" + state.customIdea : "");
      return "Not chosen yet";
    }
    if (step === 2) {
      var parts = [];
      if (state.color) parts.push("Colour: " + state.color);
      if (state.size) parts.push("Size: " + state.size);
      parts.push("Quantity: " + state.qty);
      if (state.personalisation) parts.push("Personalisation: " + state.personalisation);
      if (state.nameTag) parts.push("Name tag: yes");
      return parts.join("\n");
    }
    if (step === 3) {
      var details = [];
      if (state.instructions) details.push(state.instructions);
      if (state.budget) details.push("Budget: " + state.budget);
      if (state.requiredDate) details.push("Needed by: " + window.KAARI_UI.formatDate(state.requiredDate));
      return details.length ? details.join("\n") : "No extra details added";
    }
    if (step === 4) {
      var contact = [state.name, state.whatsapp];
      if (state.email) contact.push(state.email);
      return contact.join("\n");
    }
    return "";
  }

  function renderReview() {
    var labels = ["The piece", "Preferences", "Details", "You"];
    var html = labels.map(function (label, index) {
      var step = index + 1;
      return '<div class="review-section">' +
        "<dt>" + label + "</dt>" +
        "<dd>" + window.KAARI_UI.escapeHtml(reviewValue(step)) + "</dd>" +
        '<button class="review-section__edit" type="button" data-edit="' + step + '">Edit</button>' +
      "</div>";
    }).join("");

    if (state.referenceData) {
      html += '<div class="review-section review-section__ref">' +
        "<dt>Reference</dt>" +
        "<dd>" + window.KAARI_UI.escapeHtml(state.referenceName) +
          '<img src="' + window.KAARI_UI.escapeHtml(state.referenceData) + '" alt="Your reference image">' +
        "</dd>" +
        '<button class="review-section__edit" type="button" data-edit="3">Edit</button>' +
      "</div>";
    }

    reviewCard.innerHTML = html;
    $$("[data-edit]", reviewCard).forEach(function (button) {
      button.addEventListener("click", function () {
        go(Number(button.getAttribute("data-edit")), true);
      });
    });
  }

  /* ---------------------------------------------------------------------
   * Summary text & handoff
   * ------------------------------------------------------------------- */
  function buildSummary() {
    var lines = ["Hi Kaari Handmade! I'd love to place a custom order enquiry.", ""];
    var piece = selectedProduct ? selectedProduct.name : "Something custom";
    lines.push("• Piece: " + piece);
    if (selectedProduct) lines.push("• Category: " + catalogue.categoryLabel(selectedProduct.category));
    if (state.productId === "custom" && state.customIdea) lines.push("• My idea: " + state.customIdea);
    if (state.color) lines.push("• Colour: " + state.color);
    if (state.size) lines.push("• Size: " + state.size);
    lines.push("• Quantity: " + state.qty);
    if (state.personalisation) lines.push("• Personalisation: " + state.personalisation);
    if (state.nameTag) lines.push("• Name tag: yes");
    if (state.instructions) lines.push("• Notes: " + state.instructions);
    if (state.budget) lines.push("• Budget: " + state.budget);
    if (state.requiredDate) lines.push("• Needed by: " + window.KAARI_UI.formatDate(state.requiredDate));
    if (state.referenceName) lines.push("• Reference image: " + state.referenceName + " (I'll share it in this chat)");
    lines.push("");
    lines.push("My details:");
    lines.push("• Name: " + state.name);
    lines.push("• WhatsApp: " + state.whatsapp);
    if (state.email) lines.push("• Email: " + state.email);
    lines.push("");
    lines.push("Sent from the Kaari Handmade website");
    return lines.join("\n");
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
      area.remove();
      if (ok) resolve();
      else reject(new Error("Copy is not available in this browser."));
    });
  }

  function downloadSummary() {
    var text = buildSummary();
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "kaari-enquiry.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    announce("Enquiry summary downloaded.");
  }

  $("#copySummaryBtn").addEventListener("click", function () {
    copyText(buildSummary()).then(function () {
      announce("Enquiry summary copied.");
      $("#copySummaryBtn").textContent = "Copied";
      window.setTimeout(function () { $("#copySummaryBtn").textContent = "Copy summary"; }, 1800);
    }).catch(function () {
      announce("Copy was blocked by your browser. Use download instead.");
    });
  });

  $("#downloadSummaryBtn").addEventListener("click", downloadSummary);

  function showSuccess(mode, whatsappUrl) {
    lastSummary = buildSummary();
    builder.hidden = true;
    success.hidden = false;
    successWhatsapp.hidden = !whatsappUrl;
    if (whatsappUrl) successWhatsapp.href = whatsappUrl;

    if (mode === "whatsapp") {
      successTitle.textContent = "Your enquiry is ready in WhatsApp";
      successText.textContent = "We opened WhatsApp with your enquiry. Press send there to deliver it to the studio.";
      successSummary.hidden = true;
    } else if (mode === "copied") {
      successTitle.textContent = "Your enquiry summary is copied";
      successText.textContent = "Paste it into a message to @thekalaa.kaari on Instagram, or into WhatsApp once the studio's number is added.";
      successSummary.hidden = true;
    } else {
      successTitle.textContent = "Copy your enquiry summary";
      successText.textContent = "Automatic copying was blocked by your browser. Select the summary below and copy it.";
      successSummary.value = lastSummary;
      successSummary.hidden = false;
    }

    success.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    successTitle.setAttribute("tabindex", "-1");
    successTitle.focus({ preventScroll: true });
  }

  successCopy.addEventListener("click", function () {
    copyText(lastSummary).then(function () {
      successCopy.textContent = "Copied";
      window.setTimeout(function () { successCopy.textContent = "Copy summary"; }, 1800);
    }).catch(function () {
      successSummary.value = lastSummary;
      successSummary.hidden = false;
      successSummary.focus();
      successSummary.select();
    });
  });

  startNewBtn.addEventListener("click", function () {
    window.location.href = "custom-order.html";
  });

  function postEnquiry(summary) {
    if (!config.enquiryEndpoint) return;
    try {
      fetch(config.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          summary: summary,
          submittedAt: new Date().toISOString(),
          source: "kaari-handmade",
        }),
      }).catch(function () {
        /* The handoff must never fail because the optional backend is down. */
      });
    } catch (error) {
      /* Ignore: the WhatsApp handoff is the primary path. */
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (state.step !== 5 || !validateStep(5)) return;

    var summary = buildSummary();
    var whatsappUrl = window.KAARI_UI.whatsappUrl(summary);

    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener");
      showSuccess("whatsapp", whatsappUrl);
    } else {
      copyText(summary).then(function () {
        showSuccess("copied");
      }).catch(function () {
        showSuccess("manual");
      });
    }

    postEnquiry(summary);
  });

  /* ---------------------------------------------------------------------
   * Initial state & query prefill
   * ------------------------------------------------------------------- */
  function init() {
    renderProductChoices();
    requiredDate.min = todayISO();

    var params = new URLSearchParams(window.location.search);
    var prefillId = params.get("product");
    if (prefillId && (catalogue.product(prefillId) || prefillId === "custom")) {
      selectProduct(prefillId);
    }

    if (params.get("color")) state.color = params.get("color");
    if (params.get("size")) state.size = params.get("size");
    if (params.get("qty")) state.qty = clampQty(params.get("qty"));
    renderPreferences();

    var whatsappConfigured = Boolean(window.KAARI_UI.whatsappNumber());
    if (!whatsappConfigured) {
      submitBtn.textContent = "Copy enquiry summary";
      handoffMeta.textContent = "WhatsApp handoff is not configured yet. Copy the summary and share it with the studio.";
      whatsappNotice.hidden = false;
    }

    go(1, false);
    updateSummary();
  }

  init();
})();
