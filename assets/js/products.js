/**
 * ==========================================================================
 * Kaari Handmade — catalogue
 * ==========================================================================
 * This file is the single source of truth for the collection. Edit the
 * categories and products below to publish the real Kaari Handmade pieces.
 *
 * Every entry is clearly marked as a sample (`sample: true`) until replaced
 * with confirmed inventory. Set `startingPrice` to a number when real
 * pricing is supplied; leave it null to show "Price on enquiry".
 */
window.KAARI_CATEGORIES = [
  { id: "all", label: "All Pieces" },
  { id: "flowers", label: "Crochet Flowers", image: "assets/img/cat-flowers.jpg", blurb: "Blooms that never wilt." },
  { id: "accessories", label: "Crochet Accessories", image: "assets/img/cat-accessories.jpg", blurb: "Little details for every day." },
  { id: "keychains", label: "Handmade Keychains", image: "assets/img/cat-keychains.jpg", blurb: "A small handmade companion." },
  { id: "plushies", label: "Crochet Plushies", image: "assets/img/cat-plushies.jpg", blurb: "Soft friends, stitched by hand." },
  { id: "custom", label: "Custom Creations", image: "assets/img/cat-custom.jpg", blurb: "Made to match your idea." },
];

window.KAARI_COLORS = {
  "Ivory": "#F8F4ED",
  "Cream": "#F0E7D9",
  "Blush": "#E8C4B8",
  "Dusty rose": "#C9A0A0",
  "Sage": "#A4A58B",
  "Butter": "#EBD9A8",
  "Cocoa": "#705746",
};

window.KAARI_PRODUCTS = [
  {
    id: "garden-posy-bouquet",
    name: "Garden Posy Bouquet",
    category: "flowers",
    short: "A hand-tied bunch of soft blooms, finished with a ribbon.",
    description:
      "A softly gathered bouquet of crochet blooms in warm, garden-inspired shades. Each flower is stitched by hand and arranged into a small posy that never needs water. Choose a colour story and size, or ask for something entirely your own.",
    image: "assets/img/product-01.jpg",
    alt: "Sample handmade bouquet of crochet flowers",
    startingPrice: null,
    colors: ["Blush", "Ivory", "Sage", "Dusty rose", "Butter"],
    sizes: ["Small bunch", "Medium bunch", "Large bunch", "Not sure yet"],
    featured: true,
    sample: true,
  },
  {
    id: "tulip-lavender-stems",
    name: "Tulip & Lavender Stems",
    category: "flowers",
    short: "A loose mix of stems for a little everyday vase.",
    description:
      "Individual crochet stems in muted shades, made to be gathered in a favourite vase or tucked into a gift. Mix and match colours, or let the studio choose a soft seasonal palette for you.",
    image: "assets/img/product-02.jpg",
    alt: "Sample crochet tulip and lavender stems",
    startingPrice: null,
    colors: ["Sage", "Butter", "Dusty rose", "Ivory", "Cocoa"],
    sizes: ["Set of 3", "Set of 5", "Set of 7", "Not sure yet"],
    featured: true,
    sample: true,
  },
  {
    id: "everyday-market-tote",
    name: "Everyday Market Tote",
    category: "accessories",
    short: "An open-weave crochet tote, roomy enough for the everyday.",
    description:
      "An easy, open-weave tote worked with sturdy handles. Roomy enough for market mornings or everyday carrying. Choose your shade and strap length, or ask about a lined version.",
    image: "assets/img/product-03.jpg",
    alt: "Sample crochet market tote bag",
    startingPrice: null,
    colors: ["Sage", "Ivory", "Cocoa", "Cream"],
    sizes: ["Small", "Medium", "Large"],
    featured: true,
    sample: true,
  },
  {
    id: "mug-coaster-pair",
    name: "Mug Coaster Pair",
    category: "accessories",
    short: "Soft cotton coasters with a gentle patterned edge.",
    description:
      "A little stack of soft coasters with a gentle edge, crocheted in absorbent cotton yarn. A quiet, useful detail for a coffee table or a thoughtful housewarming gift.",
    image: "assets/img/product-04.jpg",
    alt: "Sample crochet mug coaster",
    startingPrice: null,
    colors: ["Ivory", "Cream", "Blush", "Sage"],
    sizes: ["Set of 2", "Set of 4", "Set of 6"],
    sample: true,
  },
  {
    id: "little-bloom-charm",
    name: "Little Bloom Charm",
    category: "keychains",
    short: "A pocket-sized crochet bloom with a sturdy clasp.",
    description:
      "A tiny crochet flower on a clasp, small enough to disappear into a pocket and cheerful enough to find again. Pick your petal and centre colours.",
    image: "assets/img/product-05.jpg",
    alt: "Sample crochet flower charm",
    startingPrice: null,
    colors: ["Ivory", "Butter", "Blush", "Sage"],
    sizes: ["One size"],
    featured: true,
    sample: true,
  },
  {
    id: "micro-mouse-charms",
    name: "Micro Mouse Charms",
    category: "keychains",
    short: "Tiny crochet mice, made as little bag companions.",
    description:
      "A pair of palm-sized mice with tiny ears and tails, worked in fine yarn. A small, sweet gift that works as a bag charm or keyring. Colours can be adapted to your palette.",
    image: "assets/img/product-06.jpg",
    alt: "Sample micro crochet mouse keychains",
    startingPrice: null,
    colors: ["Ivory", "Blush", "Sage", "Butter"],
    sizes: ["One size"],
    sample: true,
  },
  {
    id: "snow-seal-plushie",
    name: "Snow Seal Plushie",
    category: "plushies",
    short: "A round, soft seal in cream yarn with a stitched smile.",
    description:
      "A rounded, huggable seal with a soft stitched face. Made in a colour of your choosing, with an optional name tag for gifting.",
    image: "assets/img/product-07.jpg",
    alt: "Sample crochet seal plushie in cream yarn",
    startingPrice: null,
    colors: ["Cream", "Ivory", "Blush", "Sage"],
    sizes: ["Pocket", "Classic", "Grand"],
    featured: true,
    sample: true,
  },
  {
    id: "honey-bear-plushie",
    name: "Honey Bear Plushie",
    category: "plushies",
    short: "A small caramel bear with a hand-stitched smile.",
    description:
      "A small bear in warm caramel yarn with a hand-stitched smile and soft round paws. A gentle keepsake for little hands or a sweet shelf companion.",
    image: "assets/img/product-08.jpg",
    alt: "Sample crochet bear plushie in caramel yarn",
    startingPrice: null,
    colors: ["Cocoa", "Butter", "Cream", "Blush"],
    sizes: ["Pocket", "Classic", "Grand"],
    sample: true,
  },
  {
    id: "keepsake-heart-pendant",
    name: "Keepsake Heart Pendant",
    category: "custom",
    short: "A little crochet heart on a cord, made to be kept.",
    description:
      "A small crochet heart finished as a pendant or hanging keepsake. Tell us the colours and the occasion, and the studio will shape it around your story.",
    image: "assets/img/product-09.jpg",
    alt: "Sample crochet heart pendant",
    startingPrice: null,
    colors: ["Blush", "Ivory", "Sage", "Cocoa", "Dusty rose"],
    sizes: ["Small", "Medium", "Large"],
    featured: true,
    sample: true,
  },
  {
    id: "personalised-hanging-charm",
    name: "Personalised Hanging Charm",
    category: "custom",
    short: "A small crochet charm for a bag, a nursery or a gift.",
    description:
      "A small crochet charm made for gift wrapping, nursery bags or a quiet keepsake. Tell us the name, the colours and where it will live.",
    image: "assets/img/product-10.jpg",
    alt: "Sample crochet hanging charm",
    startingPrice: null,
    colors: ["Ivory", "Cream", "Blush", "Sage", "Cocoa"],
    sizes: ["One size"],
    sample: true,
  },
];
