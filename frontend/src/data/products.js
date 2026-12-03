// Canonical client-supplied showcase assets (from C:\Users\Admin\Downloads\leoimages, deduplicated)
import imgQtiphilFacewash from "../assets/catalog/qtiphil-sulphate-free-facewash.jpg";
import imgIdeglowUltraGel from "../assets/catalog/ideglow-ultra-gel.jpg";
import imgKeraleoAhf from "../assets/catalog/keraleo-ahf-conditioning-shampoo.jpg";
import imgKeraleoGold from "../assets/catalog/keraleo-gold-hardgel-capsules.jpg";
import imgQtleomoistCream from "../assets/catalog/qtleomoist-daily-moisturizing-cream.jpg";
import imgIdeglowFacewash from "../assets/catalog/ideglow-skin-lightening-face-wash.jpg";
import imgBeyoshadeMoistJar from "../assets/catalog/beyoshade-moist-hydra-soothing-gel-jar.jpg";
import imgBeyoshadeMoistBox from "../assets/catalog/beyoshade-moist-hydra-soothing-gel.jpg";
import imgPellegardC from "../assets/catalog/pellegard-c-vitamin-c-serum.jpg";
import imgSolagardNanogel from "../assets/catalog/solagard-nanogel-spf-50.jpg";
import imgKeraleoHairMask from "../assets/catalog/keraleo-hair-mask.jpg";
import imgGlyebonUltra from "../assets/catalog/glyebon-ultra-depigmenting-serum.jpg";
import imgBeyoxiC from "../assets/catalog/beyoxi-c-effervescent-tablets.jpg";
import imgBeyoshadeSunscreenSerum from "../assets/catalog/beyoshade-sunscreen-serum-spf-50.jpg";
import imgHalopadRx from "../assets/catalog/halopad-cream-rx.jpg";
import imgIdeglowSerum from "../assets/catalog/ideglow-skin-brightening-serum.jpg";
import imgKeraleoMax from "../assets/catalog/keraleo-max-hair-therapy-serum.jpg";
import imgKeraleoKb from "../assets/catalog/keraleo-kb-dandruff-control-shampoo.jpg";
import imgBeyoxiPlus from "../assets/catalog/beyoxi-plus-capsules.jpg";
import imgGlyebonFacewash from "../assets/catalog/glyebon-acne-free-face-wash-gel.jpg";
import imgKeraleoForte from "../assets/catalog/keraleo-forte-capsules.jpg";
import imgPellegardUe from "../assets/catalog/pellegard-ue-under-eye-cream.jpg";
import imgKeraleoTablets from "../assets/catalog/keraleo-tablets.jpg";

export const CATEGORY_DEFINITIONS = [
  {
    id: "skincare",
    name: "Skincare",
    slug: "skincare",
    tagline: "Dermatology-inspired daily & targeted care",
    image: imgIdeglowUltraGel,
    description:
      "Targeted cosmeceutical formulations designed to cleanse, hydrate, brighten, and protect skin.",
  },
  {
    id: "haircare",
    name: "Haircare",
    slug: "haircare",
    tagline: "Trichology-backed scalp & follicle therapy",
    image: imgKeraleoHairMask,
    description:
      "Conditioning shampoos, masks, and serums engineered to nourish roots and support hair vitality.",
  },
  {
    id: "face-wash",
    name: "Face Wash",
    slug: "face-wash",
    tagline: "Gentle, active-rich daily cleansers",
    image: imgQtiphilFacewash,
    description:
      "Sulphate-free and dermatologically tested cleansers for acne-prone, dull, and sensitive skin.",
  },
  {
    id: "face-creams",
    name: "Face Creams",
    slug: "face-creams",
    tagline: "Barrier repair & deep hydration",
    image: imgBeyoshadeMoistBox,
    description:
      "Moisturizing creams, hydra-soothing gels, and targeted eye care for supple, balanced skin.",
  },
  {
    id: "face-serums",
    name: "Face Serums",
    slug: "face-serums",
    tagline: "Concentrated brightening & tone care",
    image: imgPellegardC,
    description:
      "High-potency serums formulated with Vitamin C, Niacinamide, Tranexamic Acid, and Alpha Arbutin.",
  },
  {
    id: "sun-protection",
    name: "Sun Protection",
    slug: "sun-protection",
    tagline: "Broad-spectrum SPF 50+ UV defense",
    image: imgSolagardNanogel,
    description:
      "Lightweight nanogel and invisible fluid sunscreens for comfortable, non-greasy daily UV protection.",
  },
  {
    id: "body-care",
    name: "Body Care",
    slug: "body-care",
    tagline: "Nourishing face & body hydration",
    image: imgQtleomoistCream,
    description:
      "Everyday moisturizing care formulated to restore the natural skin barrier and keep dry skin soft.",
  },
  {
    id: "nutraceuticals",
    name: "Nutraceuticals",
    slug: "nutraceuticals",
    tagline: "Antioxidant & hair wellness from within",
    image: imgBeyoxiPlus,
    description:
      "Science-backed capsules, effervescent Vitamin C, and hair nutrition supplements.",
  },
  {
    id: "prescription-dermatology",
    name: "Prescription Dermatology",
    slug: "prescription-dermatology",
    tagline: "Rx formulations for physician-guided care",
    image: imgHalopadRx,
    description:
      "Prescription pharmaceutical dermatology formulations to be used strictly under medical supervision.",
    isPrescriptionCategory: true,
  },
];

// Legacy category aliases from the previous site so old links/localStorage values still work seamlessly
export const LEGACY_CATEGORY_MAP = {
  "Skin Care": "Skincare",
  "Hair Care": "Haircare",
  Sunscreen: "Sun Protection",
  "Face Wash": "Face Wash",
  Moisturizer: "Face Creams",
  Antioxidant: "Nutraceuticals",
  Melasma: "Face Serums",
  Shampoo: "Haircare",
  Soap: "Body Care",
};

export const products = [
  // ============================
  // FACE SERUMS
  // ============================
  {
    id: "prod_pellegardc_015",
    slug: "pellegard-c-advance-face-serum",
    name: "Pellegard-C Skin Lightening & Brightening Serum",
    category: "Face Serums",
    categories: ["Face Serums", "Skincare"],
    shortDescription:
      "Highly concentrated Vitamin C serum formulated with 3-O-Ethyl Ascorbic Acid, Niacinamide, and Alpha-Arbutin for radiant, even-toned skin.",
    description:
      "Pellegard-C Vitamin C Serum is a brightening and antioxidant-rich formula designed for faster and deeper penetration. Enriched with 3-O-Ethyl Ascorbic Acid, Niacinamide, Alpha-Arbutin, and Licorice Root Extract, it helps rejuvenate dull skin, fade dark spots, and enhance skin luminosity.",
    ingredients: [
      "3-O-Ethyl Ascorbic Acid",
      "Niacinamide",
      "Alpha-Arbutin",
      "Licorice Root Extract",
      "Hyaluronic Acid",
    ],
    benefits: [
      "Deep hydration and boosts collagen support",
      "Brightens and evens skin tone",
      "Reduces appearance of dark spots and pigmentation",
      "Improves skin texture with antioxidant protection",
    ],
    directions:
      "Apply a few drops onto clean, dry face and neck. Gently massage until absorbed. Follow with moisturizer and broad-spectrum sunscreen during the day.",
    packagingSize: "30 ml / 1.01 fl. oz.",
    mainImage: imgPellegardC,
    gallery: [
      { src: imgPellegardC, alt: "Pellegard-C Vitamin C Serum 30ml packaging and benefits" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Vitamin C", "Brightening"],
  },
  {
    id: "prod_glyebon_014",
    slug: "glyebon-ultra-depigmenting-serum",
    name: "Glyebon Ultra De-Pigmenting Serum",
    category: "Face Serums",
    categories: ["Face Serums", "Skincare"],
    shortDescription:
      "Steroid-free multifunctional skin brightening serum with Brightenyl, Tranexamic Acid, and Alpha Arbutin.",
    description:
      "Glyebon Ultra De-Pigmenting Serum with Brightenyl is a clinically tested, steroid-free multifunctional formula crafted to target melasma, hyperpigmentation, dark spots, and uneven skin tone while remaining suitable for all skin types.",
    ingredients: [
      "Tranexamic Acid",
      "Alpha Arbutin",
      "Glycolic Acid",
      "Licorice Extract",
      "Brightenyl",
      "Lemon & Cucumber Extract",
    ],
    benefits: [
      "Reduces melasma, hyperpigmentation, and dark spots",
      "Brightens uneven skin tone and enhances radiance",
      "Steroid-free and clinically tested formula",
      "Suitable for all skin types",
    ],
    directions:
      "Wash and clean face. Apply 2–3 drops and massage gently until absorbed. Use AM and PM. Always follow with broad-spectrum sunscreen during daytime.",
    packagingSize: "30 ml",
    mainImage: imgGlyebonUltra,
    gallery: [
      { src: imgGlyebonUltra, alt: "Glyebon Ultra De-Pigmenting Serum 30ml showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Steroid Free", "Clinically Tested"],
  },
  {
    id: "ideglow-serum",
    slug: "ideglow-skin-brightening-serum",
    name: "Ideglow Skin Brightening Serum",
    category: "Face Serums",
    categories: ["Face Serums", "Skincare"],
    shortDescription:
      "Hydrating and renewing brightening serum with Niacinamide, Kojic Acid, Alpha-Arbutin, and Licorice Root Extract.",
    description:
      "Ideglow Skin Brightening Serum delivers deep hydration while helping renew and brighten dull, uneven skin. Formulated with Niacinamide, Kojic Acid, Alpha-Arbutin, and Licorice Root Extract, it gently exfoliates and promotes a radiant, even-toned complexion.",
    ingredients: [
      "Niacinamide",
      "Kojic Acid",
      "Alpha-Arbutin",
      "Licorice Root Extract",
    ],
    benefits: [
      "Deep hydration and skin renewal",
      "Brightens and evens out skin tone",
      "Gently exfoliates dull surface skin",
      "Non-comedogenic and suitable for all skin types",
    ],
    directions:
      "Apply 2–3 drops evenly over cleansed face and neck morning and evening. Follow with sunscreen during daytime use.",
    packagingSize: "30 ml / 1.01 fl. oz.",
    mainImage: imgIdeglowSerum,
    gallery: [
      { src: imgIdeglowSerum, alt: "Ideglow Skin Brightening Serum 30ml showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["Brightening", "Non-Comedogenic"],
  },

  // ============================
  // SUN PROTECTION
  // ============================
  {
    id: "69081917f1937ae4cd0da98f",
    slug: "solagard-nanogel-spf-50",
    name: "Solagard Nanogel SPF 50+ & PA+++",
    category: "Sun Protection",
    categories: ["Sun Protection", "Skincare"],
    shortDescription:
      "Broad-spectrum UV protection sunscreen with microencapsulated double sphere nano technology and non-greasy finish.",
    description:
      "Solagard Nanogel SPF 50+ & PA+++ is an advanced broad-spectrum sunscreen formulated with microencapsulated double sphere technology. It delivers consistent SPF protection with long skin residence while maintaining a smooth, breathable, non-greasy skin feel.",
    ingredients: [
      "Butyl Methoxydibenzoylmethane",
      "Ethylhexyl Methoxycinnamate",
      "Titanium Dioxide",
      "Zinc Oxide",
      "Camellia Sinensis Leaf Extract",
      "Sweet Almond Oil",
    ],
    benefits: [
      "Broad-spectrum UVA and UVB protection (SPF 50+ & PA+++)",
      "Microencapsulated double sphere technology with no hindrance to skin breathing",
      "Safe and long skin residence with consistent SPF values",
      "Pleasant, smooth, non-greasy finish",
    ],
    directions:
      "Apply evenly on face, neck, and exposed skin 15–20 minutes prior to sun exposure. Reapply as needed after sweating or prolonged sun exposure.",
    packagingSize: "50 g",
    mainImage: imgSolagardNanogel,
    gallery: [
      { src: imgSolagardNanogel, alt: "Solagard Nanogel SPF 50+ PA+++ 50g showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["SPF 50+ PA+++", "Non-Greasy"],
  },
  {
    id: "prod_beyoshade_serum_020",
    slug: "beyoshade-sunscreen-serum-spf-50",
    name: "Beyoshade Sunscreen Serum SPF 50 PA++++",
    category: "Sun Protection",
    categories: ["Sun Protection", "Skincare"],
    shortDescription:
      "Invisible Ray-Protect fluid sunscreen offering broad-spectrum UVA, UVB, IR, and blue light protection.",
    description:
      "Beyoshade Sunscreen Serum SPF 50 PA++++ is a lightweight, invisible fluid dermatological sunscreen engineered for broad-spectrum UVA, UVB, infrared, and blue light defense. Non-comedogenic and enriched with Ethyl Ascorbic Acid for antioxidant support.",
    ingredients: [
      "Ethylhexyl Triazone",
      "Ethyl Ascorbic Acid",
      "Diethylamino Hydroxybenzoyl Hexyl Benzoate",
    ],
    benefits: [
      "Broad-spectrum UVA, UVB, IR, and Blue Light protection",
      "Prevents sunburn and premature photo-aging",
      "Brightens skin with antioxidant defense",
      "Invisible fluid, non-comedogenic, suitable for all skin types",
    ],
    directions:
      "Shake well before use. Apply generously to face and neck 15 minutes before sun exposure. Reapply every 2–3 hours during prolonged outdoor activity.",
    packagingSize: "50 ml",
    mainImage: imgBeyoshadeSunscreenSerum,
    gallery: [
      { src: imgBeyoshadeSunscreenSerum, alt: "Beyoshade Sunscreen Serum SPF 50 PA++++ 50ml showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["SPF 50 PA++++", "Invisible Fluid"],
  },

  // ============================
  // FACE WASH
  // ============================
  {
    id: "prod_qutipil_004",
    slug: "qtiphil-sulphate-free-facewash",
    name: "Qtiphil Sulphate-Free Facewash",
    category: "Face Wash",
    categories: ["Face Wash", "Skincare"],
    shortDescription:
      "Sulphate-free AHA-BHA, Niacinamide, and Tea Tree cleanser that deeply purifies pores and controls acne.",
    description:
      "Qtiphil Facewash is a sulphate-free dermatological cleanser formulated with AHA-BHA, Niacinamide, Mandelic Acid, Glycolic Acid, Salicylic Acid, Tea Tree Oil, Rosemary Extract, and Vitamin E to deep-cleanse pores, control excess oil, and promote clearer, even-toned skin.",
    ingredients: [
      "AHA-BHA",
      "Niacinamide",
      "Mandelic Acid",
      "Glycolic Acid",
      "Salicylic Acid",
      "Tea Tree Oil",
      "Rosemary Extract",
      "Vitamin E",
      "Jojoba Oil",
      "Almond Oil",
    ],
    benefits: [
      "Deep cleanses pores and helps control acne",
      "Brightens and evens skin tone",
      "Soothes and purifies skin with botanical oils",
      "Sulphate-free formula for gentle daily cleansing",
    ],
    directions: "As directed by physician. For external use only.",
    packagingSize: "60 ml / 2.03 fl. oz.",
    mainImage: imgQtiphilFacewash,
    gallery: [
      { src: imgQtiphilFacewash, alt: "Qtiphil Facewash 60ml showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Sulphate Free", "AHA-BHA"],
  },
  {
    id: "prod_glybon_001",
    slug: "glyebon-acne-free-face-wash-gel",
    name: "Glyebon Acne Free Face Wash Gel",
    category: "Face Wash",
    categories: ["Face Wash", "Skincare"],
    shortDescription:
      "Dermatologically tested acne control gel cleanser with encapsulated beads of natural botanical actives.",
    description:
      "Glyebon Acne Free Face Wash Gel combines dermatologically tested actives with encapsulated beads of natural ingredients including Aloe Vera, Glycolic Acid, Niacinamide, Tea Tree Oil, and fruit extracts to control excess oil, cleanse pores deeply, and keep skin fresh.",
    ingredients: [
      "Aloe Vera Extract",
      "Glycolic Acid",
      "Niacinamide",
      "Lemon Oil",
      "Jojoba Oil",
      "Papaya Oil",
      "Green Tea Oil",
      "Pineapple Oil",
      "Tea Tree Oil",
      "Vitamin E",
    ],
    benefits: [
      "Controls acne and excess oil with dermatologically tested actives",
      "Encapsulated beads deliver natural ingredients deep into pores",
      "Gently cleanses and helps prevent breakouts",
      "Keeps skin fresh without over-drying",
    ],
    directions:
      "Dispense an appropriate quantity. Apply on face and neck. Gently massage to work up lather. Rinse off and pat dry.",
    packagingSize: "100 g",
    mainImage: imgGlyebonFacewash,
    gallery: [
      { src: imgGlyebonFacewash, alt: "Glyebon Acne Free Face Wash Gel 100g showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Acne Control", "Encapsulated Beads"],
  },
  {
    id: "prod_ideglow_002",
    slug: "ideglow-skin-lightening-face-wash",
    name: "Ideglow Skin Lightening Face Wash",
    category: "Face Wash",
    categories: ["Face Wash", "Skincare"],
    shortDescription:
      "Gentle exfoliating and de-tanning cleanser with Glycolic Acid, Salicylic Acid, Vitamin C, and Alpha-Arbutin.",
    description:
      "Ideglow Skin Lightening Face Wash gently exfoliates, de-tans, and smoothens skin while preventing dryness. Fortified with Glycolic Acid, Salicylic Acid, L-Ascorbic Acid, Alpha-Arbutin, and nourishing oils, butters, and vitamins for daily radiance.",
    ingredients: [
      "Glycolic Acid",
      "Salicylic Acid",
      "L-Ascorbic Acid",
      "Alpha-Arbutin",
      "Nourishing Oils, Butters & Vitamins",
    ],
    benefits: [
      "Gently exfoliates and removes dead skin cells",
      "De-tans and smoothens skin texture",
      "Supports brighter, even-toned radiance",
      "Fortified with oils and butters to prevent drying",
    ],
    directions:
      "Apply onto damp face, massage gently in circular motions, and rinse thoroughly with water. Use daily for best results.",
    packagingSize: "60 ml",
    mainImage: imgIdeglowFacewash,
    gallery: [
      { src: imgIdeglowFacewash, alt: "Ideglow Skin Lightening Face Wash 60ml showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["De-Tan", "Daily Glow"],
  },

  // ============================
  // FACE CREAMS & TARGETED SKINCARE
  // ============================
  {
    id: "prod_beyoshade_moist_021",
    slug: "beyoshade-moist-hydra-soothing-gel",
    name: "Beyoshade Moist Hydra Soothing Gel",
    category: "Face Creams",
    categories: ["Face Creams", "Skincare"],
    shortDescription:
      "Non-comedogenic lightweight hydration gel powered by 5x Hyaluronic Acid, 4 Ceramides, Niacinamide, and Marine Collagen.",
    description:
      "Beyoshade Moist Hydra Soothing Gel is an oil-free, non-comedogenic gel moisturizer formulated with 5x Hyaluronic Acid, 4 Ceramides, Niacinamide, Marine Collagen, Sea Kale, Watermelon Extract, and Licorice Root Extract. It strengthens the skin barrier, soothes irritation, and delivers plump, non-greasy hydration.",
    ingredients: [
      "5x Hyaluronic Acid",
      "4 Ceramides",
      "Niacinamide",
      "Marine Collagen",
      "Sea Kale Extract",
      "Watermelon Extract",
      "Licorice Root Extract",
      "Aloe Barbadensis Leaf Juice",
      "Arbutin",
      "Centella Asiatica",
    ],
    benefits: [
      "Deep, non-greasy hydration support",
      "Helps strengthen and restore the skin barrier",
      "Fades appearance of dark spots and acne marks",
      "Lightweight oil-free formula suitable for all skin types",
    ],
    directions:
      "Take an adequate amount of Beyoshade Moist Hydra Soothing Gel and apply evenly over face and neck. Can be applied alone or under makeup.",
    storage: "Keep away from direct sunlight. Store in a cool, dark place.",
    packagingSize: "50 g / 1.69 fl. oz.",
    mainImage: imgBeyoshadeMoistBox,
    gallery: [
      { src: imgBeyoshadeMoistBox, alt: "Beyoshade Moist Hydra Soothing Gel 50g showcase" },
      { src: imgBeyoshadeMoistJar, alt: "Beyoshade Moist Hydra Soothing Gel jar and ingredient details" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Non-Comedogenic", "5x Hyaluronic Acid"],
  },
  {
    id: "prod_qtleomoist_cream_022",
    slug: "qtleomoist-daily-moisturizing-cream",
    name: "Qtleomoist Daily Moisturizing Cream",
    category: "Face Creams",
    categories: ["Face Creams", "Body Care", "Skincare"],
    shortDescription:
      "Daily face & body moisturizing cream with Collagen, Aloe Vera, Hyaluronic Acid, and Vitamins A, E & C.",
    description:
      "Qtleomoist Daily Moisturizing Cream for Face & Body restores the natural skin barrier and delivers deep hydration for dry to very dry skin. Enriched with Collagen, Aloe Vera, Hyaluronic Acid, Vitamins A, E & C, Shea Butter, Glycerin, and Squalane.",
    ingredients: [
      "Collagen",
      "Aloe Vera",
      "Hyaluronic Acid",
      "Vitamins A, E & C",
      "Shea Butter",
      "Glycerin",
      "Squalane",
    ],
    benefits: [
      "Restores natural skin barrier and delivers deep hydration",
      "Nourishes dry to very dry skin and improves texture",
      "Hydrates and promotes a healthy glow",
      "Suitable for both face and body daily care",
    ],
    directions:
      "Apply generously to clean face and body as needed, especially after bathing, and massage gently until absorbed.",
    packagingSize: "100 g",
    mainImage: imgQtleomoistCream,
    gallery: [
      { src: imgQtleomoistCream, alt: "Qtleomoist Daily Moisturizing Cream 100g showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Face & Body", "Barrier Repair"],
  },
  {
    id: "pellegard-ue",
    slug: "pellegard-ue-under-eye-cream",
    name: "Pellegard-UE Under Eye Cream",
    category: "Face Creams",
    categories: ["Face Creams", "Skincare"],
    shortDescription:
      "Dermatologist-tested cooling under eye cream with Caffeine Extract, Retinol, Vitamin K & E, and Hyaluronic Acid.",
    description:
      "Pellegard-UE Under Eye Cream delivers an immediate cooling effect with Caffeine Extract to visibly reduce dark circles, eye bags, and puffiness while smoothing fine lines around the delicate eye contour.",
    ingredients: [
      "Caffeine Extract",
      "Retinol",
      "Vitamin K & E",
      "Hyaluronic Acid",
      "Ascorbic Acid",
      "Phytosqualane",
    ],
    benefits: [
      "Helps reduce dark circles with Caffeine Extract",
      "Supports reduction in wrinkle and fine line formation",
      "De-puffs eye bags with an immediate cooling effect",
      "Brightens eye contour and protects from environmental stress",
    ],
    directions:
      "Gently dab a pea-sized amount around the under-eye contour using your ring finger until absorbed.",
    packagingSize: "15 g / 0.52 oz.",
    mainImage: imgPellegardUe,
    gallery: [
      { src: imgPellegardUe, alt: "Pellegard-UE Under Eye Cream 15g showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["Dermatologist Tested", "Cooling Effect"],
  },
  {
    id: "prod_ideglow_ultra_gel_023",
    slug: "ideglow-ultra-gel",
    name: "Ideglow Ultra Gel",
    category: "Skincare",
    categories: ["Skincare", "Face Creams"],
    shortDescription:
      "Advanced transparent, quick-drying scar treatment gel with Dimethicone and Vitamin C Derivative (Ascorbyl Tetraisopalmitate).",
    description:
      "Ideglow Ultra Gel is an advanced silicone-based scar treatment gel enriched with Ascorbyl Tetraisopalmitate (Vitamin C derivative). Its transparent, quick-drying formula forms an invisible protective layer that helps flatten, soften, and smooth scars while reducing associated discolouration.",
    ingredients: [
      "Decamethyl Cyclopentasiloxane",
      "Polydimethyl Siloxane",
      "Dimethicone / Vinyldimethicone Crosspolymer",
      "Silica",
      "Ascorbyl Tetraisopalmitate (Vitamin C Derivative)",
    ],
    benefits: [
      "Forms an invisible protective cover over damaged skin areas",
      "Flattens, softens, and smooths scars while maintaining moisture",
      "Reduces discolouration associated with scars",
      "Transparent, quick-drying, and acts as a smooth base under cosmetics",
      "Suitable for all skin types including children",
    ],
    directions:
      "Apply a thin, even layer onto clean, dry skin over the affected area as directed by a dermatologist. For external use only.",
    packagingSize: "10 g",
    mainImage: imgIdeglowUltraGel,
    gallery: [
      { src: imgIdeglowUltraGel, alt: "Ideglow Ultra Gel 10g Advanced Scar Treatment showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Advanced Scar Care", "Quick Drying"],
  },

  // ============================
  // HAIRCARE
  // ============================
  {
    id: "keraleo-ahf",
    slug: "keraleo-ahf-conditioning-shampoo",
    name: "Keraleo AHF Conditioning Shampoo",
    category: "Haircare",
    categories: ["Haircare"],
    shortDescription:
      "Paraben- and sulphate-free anti-hair fall conditioning shampoo with Saw Palmetto, Biotin, Caffeine, and Argan Oil.",
    description:
      "Keraleo AHF Conditioning Shampoo is a gentle, paraben- and sulphate-free formula enriched with Saw Palmetto (natural DHT blocker), Biotin, Caffeine, Argan Oil, and Polyquaternium 10 to strengthen follicles, reduce hair fall, and add silky shine.",
    ingredients: [
      "Saw Palmetto",
      "Biotin",
      "Caffeine",
      "Argan Oil",
      "Polyquaternium 10",
    ],
    benefits: [
      "Helps prevent hair fall and supports healthy hair growth",
      "Strengthens hair follicles and energizes the scalp",
      "Nourishes, hydrates, and adds silky shine",
      "No Paraben, No Sulphate gentle formula",
    ],
    directions:
      "1. Apply to wet hair and scalp, massage gently to create a rich lather. 2. Leave on for 5 minutes to allow active ingredients to work. 3. Rinse thoroughly with lukewarm water. 4. Use every 3 days for 4 weeks for best results.",
    packagingSize: "200 ml / 6.76 fl. oz.",
    mainImage: imgKeraleoAhf,
    gallery: [
      { src: imgKeraleoAhf, alt: "Keraleo AHF Conditioning Shampoo 200ml showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["No Paraben", "No Sulphate"],
  },
  {
    id: "keraleo-kb",
    slug: "keraleo-kb-shampoo",
    name: "Keraleo KB Dandruff Control Shampoo",
    category: "Haircare",
    categories: ["Haircare"],
    shortDescription:
      "Dandruff control shampoo with conditioner enriched with Ketoconazole, Biotin, D-Panthenol, and Aloe Vera Extract.",
    description:
      "Keraleo KB Dandruff Control Shampoo with Conditioner combines Ketoconazole anti-fungal action with Biotin, D-Panthenol, and Aloe Vera Extract to effectively control dandruff, soothe the scalp, and condition hair without harshness.",
    ingredients: [
      "Ketoconazole",
      "Biotin Sodium",
      "D-Panthenol",
      "Aloe Barbadensis Leaf Juice",
      "Aloe Vera Extract",
    ],
    benefits: [
      "Effectively controls dandruff with Ketoconazole anti-fungal action",
      "Strengthens hair roots with Biotin and D-Panthenol",
      "Soothes scalp irritation with Aloe Vera Extract",
      "Conditions hair while cleansing",
    ],
    directions:
      "Apply to wet hair and gently massage into the scalp. Leave on for 5 minutes. Rinse thoroughly for best results. Repeat as directed. For external use only.",
    packagingSize: "200 ml / 6.76 fl. oz.",
    mainImage: imgKeraleoKb,
    gallery: [
      { src: imgKeraleoKb, alt: "Keraleo KB Dandruff Control Shampoo 200ml showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["Dandruff Control", "With Conditioner"],
  },
  {
    id: "prod_keraleo_hair_mask_024",
    slug: "keraleo-hair-mask",
    name: "Keraleo Hair Mask",
    category: "Haircare",
    categories: ["Haircare"],
    shortDescription:
      "Deep-nourishing hair repair mask with Capilia Longa, Plant Keratin, Nettle Leaf Extract, and Argan Oil.",
    description:
      "Keraleo Hair Mask is a restorative conditioning treatment formulated with Capilia Longa, Plant Keratin, Nettle Leaf Extract, Argan Oil, Hydrolyzed Wheat, Soy & Corn Proteins, Shea Butter, Centella Asiatica, and Turmeric Root to deeply nourish, repair damaged strands, and restore shine.",
    ingredients: [
      "Capilia Longa",
      "Plant Keratin",
      "Nettle Leaf Extract",
      "Argan Oil",
      "Hydrolyzed Wheat, Soy & Corn Protein",
      "Shea Butter",
      "Centella Asiatica",
      "Turmeric Root",
      "Urtica Dioica",
    ],
    benefits: [
      "Deeply nourishes and repairs damaged hair",
      "Strengthens hair follicles and helps reduce hair fall",
      "Restores natural shine and smoothness",
      "Enriched with Plant Keratin and botanical extracts",
    ],
    directions:
      "After shampooing, apply to clean, damp hair focusing on mid-lengths and ends. Leave for 5–10 minutes, then rinse thoroughly with lukewarm water. Discontinue if rash or irritation occurs.",
    storage: "Store in a cool place below 25°C. Protect from direct sunlight. Do not freeze.",
    packagingSize: "200 g / 7.05 oz.",
    mainImage: imgKeraleoHairMask,
    gallery: [
      { src: imgKeraleoHairMask, alt: "Keraleo Hair Mask 200g showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Plant Keratin", "Deep Repair"],
  },
  {
    id: "keraleo-max",
    slug: "keraleo-max-hair-therapy-serum",
    name: "Keraleo-Max Hair Therapy Serum",
    category: "Haircare",
    categories: ["Haircare"],
    shortDescription:
      "Triple-action scalp serum fortified with Procapil, Anagain, and Redensyl to revitalize roots and minimize hair loss.",
    description:
      "Keraleo-Max Hair Therapy Serum is an advanced triple-action scalp treatment fortified with Procapil, Anagain, and Redensyl. Clinically inspired and dermatologically tested, it helps revitalize hair roots, improve scalp micro-circulation, and stimulate healthy hair growth for men and women.",
    ingredients: ["Procapil", "Anagain", "Redensyl"],
    benefits: [
      "Revitalizes follicles and helps minimize hair loss",
      "Helps stimulate the natural hair growth cycle",
      "Improves blood circulation in hair roots",
      "Dermatologically tested, suitable for men and women of all hair types",
    ],
    directions:
      "Apply directly to clean, dry scalp in the affected areas and massage gently with fingertips. For external use only.",
    packagingSize: "60 ml",
    mainImage: imgKeraleoMax,
    gallery: [
      { src: imgKeraleoMax, alt: "Keraleo-Max Hair Therapy Serum 60ml showcase" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Procapil + Anagain + Redensyl"],
  },

  // ============================
  // NUTRACEUTICALS
  // ============================
  {
    id: "prod_beyoxi_plus_025",
    slug: "beyoxi-plus-capsules",
    name: "Beyoxi-plus Capsules",
    category: "Nutraceuticals",
    categories: ["Nutraceuticals"],
    shortDescription:
      "Comprehensive antioxidant nutraceutical with Liposomal Glutathione, Alpha Linolenic Acid, Astaxanthin, Lutein, and Resveratrol.",
    description:
      "Beyoxi-plus Capsules deliver a rich antioxidant nutraceutical profile featuring Liposomal Glutathione (100 mg), Alpha Linolenic Acid (100 mg), Betacarotene, Lycopene, Astaxanthin, Lutein, Zeaxanthin, Grape Seed Extract, Green Tea Extract, Resveratrol, and essential minerals to support skin radiance, eye health, and antioxidant defense.",
    ingredients: [
      "Liposomal Glutathione (100 mg)",
      "Alpha Linolenic Acid 40% (100 mg)",
      "Betacarotene 20% (3300 IU)",
      "Lycopene 19% (2000 mcg)",
      "Astaxanthin 10% (4 mg)",
      "Lutein 10% (5 mg)",
      "Zeaxanthin 10% (1 mg)",
      "Grape Seed Extract (50 mg)",
      "Green Tea Extract (100 mg)",
      "Resveratrol (15 mg)",
      "Zinc (5 mg), Manganese (2 mg), Copper (1 mg)",
      "Pyridoxine Hydrochloride / Vitamin B6 (1.9 mg)",
      "D-Panthenol",
    ],
    benefits: [
      "Powerful antioxidant support with Liposomal Glutathione and ALA",
      "Supports skin health, radiance, and healthy aging",
      "Supports eye health and immunity with Lutein, Zeaxanthin, and Green Tea Extract",
      "Helps protect cells against oxidative stress",
    ],
    directions: "Take as directed by your physician or healthcare professional.",
    packagingSize: "10 Strips × 10 Capsules",
    mainImage: imgBeyoxiPlus,
    gallery: [
      { src: imgBeyoxiPlus, alt: "Beyoxi-plus Capsules 10x10 nutraceutical composition sheet" },
    ],
    featured: true,
    visibility: "public",
    isPrescription: false,
    badges: ["Liposomal Glutathione", "Nutraceutical"],
  },
  {
    id: "prod_beyoxi_009",
    slug: "beyoxi-c-effervescent-tablets",
    name: "Beyoxi-C Effervescent Tablets",
    category: "Nutraceuticals",
    categories: ["Nutraceuticals"],
    shortDescription:
      "Sugar-free orange-flavoured Natural Vitamin C 1000 mg effervescent tablets derived from Amla Extract.",
    description:
      "Beyoxi-C Effervescent Tablets provide 1000 mg of Natural Vitamin C from Amla Extract (Phyllanthus Emblica) in a refreshing, sugar-free orange-flavoured effervescent format to support immunity, collagen synthesis, skin glow, and daily energy.",
    ingredients: [
      "Natural Vitamin C 1000 mg from Amla Extract (Phyllanthus Emblica)",
      "Citric Acid",
      "Sodium Bicarbonate Effervescent",
    ],
    benefits: [
      "Enhances immunity and antioxidant defense",
      "Supports collagen synthesis and skin brightening",
      "Helps reduce fatigue and supports daily energy",
      "Sugar-free, refreshing orange flavour",
    ],
    directions:
      "Drop 1 effervescent tablet into a glass of water, wait until fully dissolved, and consume immediately, or as directed by a healthcare professional.",
    packagingSize: "20 Effervescent Tablets",
    mainImage: imgBeyoxiC,
    gallery: [
      { src: imgBeyoxiC, alt: "Beyoxi-C Natural Vitamin C 1000mg 20 Effervescent Tablets showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["1000 mg Vitamin C", "Sugar Free"],
  },
  {
    id: "keraleo-gold",
    slug: "keraleo-gold-hardgel-capsules",
    name: "Keraleo Gold Hardgel Capsules",
    category: "Nutraceuticals",
    categories: ["Nutraceuticals", "Haircare"],
    shortDescription:
      "Hair nutrition hardgel capsules with Anagain, Beta-sitosterol, EGCG, Biotin, Amino Acids, Melatonin & Minerals.",
    description:
      "Keraleo Gold Hardgel Capsules are a comprehensive hair nutraceutical designed to nourish follicles from within, reduce hair thinning, and support scalp vitality with Anagain, Beta-sitosterol, EGCG, Nettle Leaf, Rosemary Extract, Biotin, Essential Amino Acids, Vitamins, Melatonin, MSM, and Minerals.",
    ingredients: [
      "Anagain",
      "Beta-sitosterol",
      "EGCG",
      "Nettle Leaf Extract",
      "Rosemary Extract",
      "Essential Amino Acids",
      "Biotin",
      "Vitamins B1, B2, B3, B6, B12, E & C",
      "Melatonin",
      "Minerals & MSM",
    ],
    benefits: [
      "Supports hair growth and helps reduce hair fall",
      "Strengthens follicles and nourishes the scalp",
      "Supports hair vitality with Biotin and essential amino acids",
      "Comprehensive nutraceutical blend with Melatonin and minerals",
    ],
    directions: "Take as directed by your physician or trichologist.",
    packagingSize: "30 Hardgel Capsules",
    mainImage: imgKeraleoGold,
    gallery: [
      { src: imgKeraleoGold, alt: "Keraleo Gold 30 Hardgel Capsules showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["Hair Nutraceutical", "30 Capsules"],
  },
  {
    id: "prod_keraleo_forte_026",
    slug: "keraleo-forte-capsules",
    name: "Keraleo-Forte Capsules",
    category: "Nutraceuticals",
    categories: ["Nutraceuticals", "Haircare"],
    shortDescription:
      "Advanced hair nutraceutical with Myo-inositol, D-chiro Inositol, Pumpkin Seed Extract, Beta-sitosterol, and MSM.",
    description:
      "Keraleo-Forte Capsules combine Myo-inositol, D-chiro Inositol, Pumpkin Seed Extract, Beta-sitosterol, Brewer's Yeast, Rosemary Extract, Isoflavane, Glucosamine HCl, MSM, and Multivitamin/Multimineral Amino Acids to support hair root strength and scalp nourishment.",
    ingredients: [
      "Myo-inositol",
      "D-chiro Inositol",
      "Pumpkin Seed Extract",
      "Beta-sitosterol",
      "Brewer's Yeast",
      "Rosemary Extract",
      "Isoflavane",
      "Glucosamine HCl",
      "Methyl Sulfonyl Methane (MSM)",
      "Multivitamin, Multimineral & Amino Acids",
    ],
    benefits: [
      "Promotes hair growth and helps reduce hair fall",
      "Strengthens hair roots and nourishes the scalp",
      "Supports overall hair vitality from within",
    ],
    directions: "Take as directed by your physician or healthcare professional.",
    packagingSize: "3 × 10 Capsules",
    mainImage: imgKeraleoForte,
    gallery: [
      { src: imgKeraleoForte, alt: "Keraleo-Forte 3x10 Nutraceutical Capsules showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["Hair Nutraceutical", "3×10 Capsules"],
  },
  {
    id: "keraleo-tablets",
    slug: "keraleo-tablets",
    name: "Keraleo Tablets",
    category: "Nutraceuticals",
    categories: ["Nutraceuticals", "Haircare"],
    shortDescription:
      "Hair nutraceutical tablets with D-Biotin 10 mg, N-Acetyl L-Cysteine, Calcium Pantothenate, Selenium, Zinc & Folic Acid.",
    description:
      "Keraleo Tablets are film-coated hair nutraceutical tablets delivering D-Biotin 10 mg, N-Acetyl L-Cysteine 50 mg, Calcium Pantothenate 100 mg, Selenium 65 mcg, Copper 3 mg, Zinc 25 mg, Manganese 1 mg, and Folic Acid 1 mg to support hair growth, root strength, and scalp nourishment.",
    ingredients: [
      "D-Biotin IP (10 mg)",
      "N-Acetyl L-Cysteine IP (50 mg)",
      "Calcium Pantothenate IP (100 mg)",
      "Selenium (65 mcg)",
      "Copper (3 mg)",
      "Zinc (25 mg)",
      "Manganese (1 mg)",
      "Folic Acid IP (1 mg)",
    ],
    benefits: [
      "Supports hair growth and reduces hair fall",
      "Strengthens hair roots and helps prevent premature greying",
      "Nourishes scalp and improves hair texture",
    ],
    directions: "Dosage: As directed by the Physician.",
    storage: "Store in a cool, dry & dark place. Protect from light. Keep out of reach of children.",
    packagingSize: "10 × 1 × 10 Tablets",
    mainImage: imgKeraleoTablets,
    gallery: [
      { src: imgKeraleoTablets, alt: "Keraleo Tablets 10x1x10 composition showcase" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: false,
    badges: ["D-Biotin 10mg", "Hair Nutraceutical"],
  },

  // ============================
  // PRESCRIPTION DERMATOLOGY (Rx)
  // ============================
  {
    id: "prod_halopad_rx_027",
    slug: "halopad-cream",
    name: "Halopad Cream (Halobetasol Propionate 0.05% w/w)",
    category: "Prescription Dermatology",
    categories: ["Prescription Dermatology"],
    shortDescription:
      "Rx potent topical corticosteroid (Halobetasol Propionate USP 0.05% w/w) for dermatologist-directed care.",
    description:
      "Halopad Cream is a prescription topical corticosteroid containing Halobetasol Propionate USP 0.05% w/w in a cream base. Indicated for anti-inflammatory and anti-pruritic relief in psoriasis, eczema, and corticosteroid-responsive dermatoses strictly under a dermatologist's supervision.",
    ingredients: ["Halobetasol Propionate USP 0.05% w/w", "Cream base q.s."],
    benefits: [
      "Potent topical corticosteroid formulation",
      "Provides anti-inflammatory and anti-pruritic action",
      "Indicated in psoriasis, eczema, and corticosteroid-responsive dermatoses",
      "Helps reduce redness, itching, and swelling rapidly",
    ],
    directions:
      "To be applied strictly as directed by a Dermatologist. Avoid contact with eyes and mouth. Replace cap tightly closed after use. For external use only.",
    storage: "Store below 25°C. Do not freeze. Keep medicine out of reach of children.",
    packagingSize: "30 gm",
    mainImage: imgHalopadRx,
    gallery: [
      { src: imgHalopadRx, alt: "Halopad Cream Halobetasol Propionate USP 0.05% w/w 30gm Rx information" },
    ],
    featured: false,
    visibility: "public",
    isPrescription: true,
    medicalDisclaimer:
      "Prescription Pharmaceutical (Rx): Halopad Cream contains Halobetasol Propionate USP 0.05% w/w, a potent topical corticosteroid. This is not a consumer skincare product and must be used strictly as prescribed by a registered medical practitioner or dermatologist.",
    badges: ["Rx Prescription", "Topical Corticosteroid"],
  },
];

export const getVisibleProducts = () =>
  products.filter((p) => p.visibility !== "hidden");

export const getFeaturedProducts = () =>
  getVisibleProducts().filter((p) => p.featured);

export const getProductBySlug = (slug) =>
  getVisibleProducts().find((p) => p.slug === slug || p.id === slug);

export const getRelatedProducts = (product, limit = 4) => {
  if (!product) return [];
  const visible = getVisibleProducts().filter((p) => p.id !== product.id);
  const sameCategory = visible.filter(
    (p) =>
      p.category === product.category &&
      p.isPrescription === product.isPrescription
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const sharedSecondary = visible.filter(
    (p) =>
      !sameCategory.includes(p) &&
      p.isPrescription === product.isPrescription &&
      p.categories.some((c) => product.categories.includes(c))
  );
  return [...sameCategory, ...sharedSecondary].slice(0, limit);
};

export const normalizeCategoryName = (name) => {
  if (!name || name === "All") return "All";
  return LEGACY_CATEGORY_MAP[name] || name;
};

export const matchesCategory = (product, categoryName) => {
  const normalized = normalizeCategoryName(categoryName);
  if (normalized === "All") return true;
  if (product.isPrescription && normalized !== "Prescription Dermatology") {
    return false;
  }
  return (
    product.category.toLowerCase() === normalized.toLowerCase() ||
    product.categories.some((c) => c.toLowerCase() === normalized.toLowerCase())
  );
};
