/**
 * ==========================================================================
 * Kaari Handmade — business configuration
 * ==========================================================================
 * Everything a customer sees that belongs to the business is kept here so
 * it can be updated in one place. Replace the empty values before launch.
 */
window.KAARI_CONFIG = {
  brand: {
    name: "Kaari Handmade",
    instagramHandle: "@thekalaa.kaari",
    instagramUrl: "https://www.instagram.com/thekalaa.kaari/",
  },

  whatsapp: {
    /**
     * REQUIRED BEFORE LAUNCH.
     * Business WhatsApp number in international format, digits only.
     * No "+", spaces or dashes. Example: "+91 98765 43210" -> "919876543210".
     */
    number: "",
    defaultMessage: "Hi Kaari Handmade! I'd like to enquire about a handmade piece.",
  },

  /** Optional public business email. Hidden from the site while empty. */
  email: "",

  /** Optional studio location line, e.g. "Kochi, India". Hidden while empty. */
  location: "",

  /** Used only when a product defines a starting price. */
  currency: "₹",

  /**
   * Optional future backend for enquiries.
   * When set, submitted enquiries are POSTed there as JSON in addition to
   * the WhatsApp handoff. Example: "https://api.example.com/enquiries".
   * Keep empty for the static prototype.
   */
  enquiryEndpoint: null,
};
