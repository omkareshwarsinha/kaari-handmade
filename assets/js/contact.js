/**
 * Kaari Handmade — contact page
 * Adapts the WhatsApp card and studio details to the values in config.js.
 */
(function () {
  "use strict";
  if (!window.KAARI_UI) return;

  var config = window.KAARI_CONFIG || {};
  var whatsappNumber = window.KAARI_UI.whatsappNumber();
  var card = document.getElementById("whatsappCard");

  if (whatsappNumber && card) {
    var url = window.KAARI_UI.whatsappUrl(
      (config.whatsapp && config.whatsapp.defaultMessage) || "Hi Kaari Handmade!"
    );
    card.href = url;
    card.target = "_blank";
    card.rel = "noopener";
    document.getElementById("whatsappTitle").textContent = "Chat with the studio";
    document.getElementById("whatsappText").textContent = "Questions, colours or a quick hello — message Kaari directly on WhatsApp.";
    document.getElementById("whatsappAction").textContent = "Message on WhatsApp";
  }

  var details = [];
  if (config.email) {
    details.push('<a class="text-link" href="mailto:' + config.email + '">' + config.email + "</a>");
  }
  if (config.location) details.push(config.location);

  var detailsEl = document.getElementById("contactDetails");
  if (detailsEl && details.length) detailsEl.innerHTML = details.join(" &middot; ");
})();
