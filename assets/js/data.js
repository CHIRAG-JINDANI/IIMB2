/* ==========================================================================
   GANPATI BAKERS — Centralized Content & Media Data
   --------------------------------------------------------------------------
   Swap images, testimonials, menu items, and press stories right here
   without touching HTML structure.
   ========================================================================== */

window.BAKERY_DATA = {
  brand: {
    name: "Ganpati Bakers",
    tagline: "Small-Batch Bakehouse & Neighbourhood Patisserie",
    established: "Est. 2012",
    city: "Bandra West, Mumbai",
    address: "14 Chapel Road, Near St. Stephen Steps, Bandra West, Mumbai 400050",
    hours: "Tue – Sun · 7:30 AM – 9:30 PM (Closed Mondays)",
    phone: "+91 22 2640 0198",
    email: "hello@ganpatibakers.example",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com"
  },

  /* 7 Signature Menu Stars for the Horizontal Carousel + Full Menu Page */
  menuItems: [
    {
      id: "cardamom-croissant",
      name: "Malabar Cardamom Croissant",
      category: "Laminated Pastries",
      price: 220,
      eggless: true,
      badge: "Morning Batch",
      description: "27-layer cultured butter laminated dough brushed with toasted green cardamom syrup.",
      image: "assets/images/menu-croissants.svg"
    },
    {
      id: "hazelnut-torte",
      name: "Dark Cacao & Fig Torte",
      category: "Celebration Cakes",
      price: 1450,
      eggless: true,
      badge: "Signature Cake",
      description: "70% Idukki dark chocolate sponge layered with roasted hazelnut praline and caramelized figs.",
      image: "assets/images/menu-cake.svg"
    },
    {
      id: "country-sourdough",
      name: "36-Hour Country Sourdough",
      category: "Artisan Breads",
      price: 340,
      eggless: true,
      badge: "Stone-Milled",
      description: "Naturally leavened wild-fermented loaf with blistered amber crust and open custard crumb.",
      image: "assets/images/menu-croissants.svg"
    },
    {
      id: "pistachio-tea-cake",
      name: "Saffron Pistachio Tea Loaf",
      category: "Tea-Time Classics",
      price: 480,
      eggless: true,
      badge: "4 PM Chai Tray",
      description: "Tender almond-crumb loaf steeped in Kashmiri saffron milk and crowned with crushed Iranian pistachios.",
      image: "assets/images/menu-teatime.svg"
    },
    {
      id: "masala-khari-puff",
      name: "Flaky Jeera Puff & Khari Box",
      category: "Tea-Time Classics",
      price: 260,
      eggless: true,
      badge: "Daily Classic",
      description: "Hand-folded crisp puff sheets baked golden with roasted cumin and sea salt.",
      image: "assets/images/menu-teatime.svg"
    },
    {
      id: "brioche-maska-bun",
      name: "Salted Cultured Maska Bun",
      category: "Artisan Breads",
      price: 165,
      eggless: true,
      badge: "Irani Café Tribute",
      description: "Feather-light sweet milk bun split warm and whipped with house-cultured salted butter.",
      image: "assets/images/hero-interior.svg"
    },
    {
      id: "rose-tres-leches",
      name: "Gulkand Tres Leches Tin",
      category: "Celebration Cakes",
      price: 540,
      eggless: true,
      badge: "House Favorite",
      description: "Vanilla bean sponge soaked in rose-infused three-milk custard with pistachio crumble.",
      image: "assets/images/menu-cake.svg"
    },
    {
      id: "jaggery-oat-cookies",
      name: "Spiced Jaggery & Ginger Cookies",
      category: "Tea-Time Classics",
      price: 310,
      eggless: true,
      badge: "Tin of 10",
      description: "Crisp brown-butter cookies sweetened with Kolhapuri jaggery and candied ginger.",
      image: "assets/images/menu-teatime.svg"
    }
  ],

  /* Staggered Burgundy Testimonial Cards (replace easily with your own) */
  testimonials: [
    {
      author: "Aarav Kulkarni",
      quote: "The 7:30 AM croissant tray is worth crossing town for.",
      review: "Warm timber tables, polite staff, and zero pretentiousness. Their cardamom croissant shatters cleanly and still tastes light alongside black coffee.",
      ratings: {
        Food: "5/5",
        Craft: "5/5",
        Warmth: "5/5"
      },
      image: "assets/images/hero-interior.svg"
    },
    {
      author: "Meera Deshmukh",
      quote: "A perfect setting for unhurried Sunday mornings.",
      review: "Ordered an eggless Dark Cacao & Fig cake for my parents' anniversary—everyone asked which patisserie made it. The crumb was rich without being overly sweet.",
      ratings: {
        Food: "5/5",
        Craft: "5/5",
        Warmth: "5/5"
      },
      image: "assets/images/story-chandeliers.svg"
    },
    {
      author: "Rohan & Rhea Mehta",
      quote: "Feels like stepping into an heirloom neighbourhood bakehouse.",
      review: "From the framed archival photographs on the wall to the warm maska buns and saffron tea cake at four o'clock, every detail feels deeply personal.",
      ratings: {
        Food: "5/5",
        Craft: "5/5",
        Warmth: "5/5"
      },
      image: "assets/images/story-gallery-wall.svg"
    }
  ],

  /* "The Talk of the Town" White Black-Bordered Press Cards */
  pressFeatures: [
    {
      id: "press-grid",
      source: "neighbourhood.guide",
      title: "On The Street: Inside Ganpati Bakers",
      excerpt: "Tucked behind cane-backed chairs and warm pendant globes, this small-batch bakehouse turns daily bread into a slow neighbourhood ritual.",
      fullArticle: "Opening its shutters just past sunrise, Ganpati Bakers avoids loud neon signage in favour of the unmistakable aroma of browned butter and stone-milled sourdough. Their open pastry counter invites regulars to linger over flaky cardamom croissants, saffron tea cakes, and seasonal fruit tarts.",
      image: "assets/images/hero-interior.svg"
    },
    {
      id: "press-journal",
      source: "Reviewed by Culinary Dispatch",
      title: "Ganpati Bakers — Craft Rooted in Warmth",
      excerpt: "Where 36-hour fermented country loaves share counter space with nostalgic Irani-style maska buns and eggless celebration tortes.",
      fullArticle: "Few local bakeries balance European lamination technique with Indian pantry soul as effortlessly as Ganpati Bakers. Highlights include the Salted Cultured Maska Bun and the 70% Idukki Cacao Torte, both crafted without artificial stabilizers.",
      image: "assets/images/story-chandeliers.svg"
    },
    {
      id: "press-weekend",
      source: "Weekend Table Column",
      title: "Escape the Rush at Chapel Road's Warmest Oven",
      excerpt: "Framed black-and-white memories line the ochre walls while fresh four-o'clock tea loaves land straight from the deck oven.",
      fullArticle: "Whether you drop in for a quick morning espresso and croissant or pre-order custom festive hampers, Ganpati Bakers treats every batch with patience. Watch the chalk board near the counter for live batch drop times.",
      image: "assets/images/story-gallery-wall.svg"
    }
  ],

  /* Gallery Lookbook Tiles */
  galleryItems: [
    {
      title: "Morning Light & Pastry Counter",
      category: "The Space",
      caption: "Main Timber Counter · 7:30 AM",
      image: "assets/images/hero-interior.svg"
    },
    {
      title: "Warm Globes & Cane Chairs",
      category: "The Space",
      caption: "Mezzanine Seating Corner",
      image: "assets/images/story-chandeliers.svg"
    },
    {
      title: "Every Frame Holds a Memory",
      category: "The Space",
      caption: "Archival Neighbourhood Wall",
      image: "assets/images/story-gallery-wall.svg"
    },
    {
      title: "27-Layer Lamination & Crust",
      category: "From the Oven",
      caption: "Cardamom Croissants & Sourdough",
      image: "assets/images/menu-croissants.svg"
    },
    {
      title: "Idukki Cacao & Caramelized Fig",
      category: "Celebrations",
      caption: "Bespoke Celebration Torte",
      image: "assets/images/menu-cake.svg"
    },
    {
      title: "The Four O'Clock Chai Tray",
      category: "From the Oven",
      caption: "Khari, Maska Buns & Tea Cake",
      image: "assets/images/menu-teatime.svg"
    }
  ],

  /* Daily Oven Schedule for About Page */
  ovenSchedule: [
    {
      time: "07:30 AM",
      title: "Morning Lamination & Buns",
      items: "Malabar Cardamom Croissants, Pain au Chocolat, Warm Maska Buns & Brewed Chai."
    },
    {
      time: "11:00 AM",
      title: "Deck Oven Sourdough & Savouries",
      items: "36-Hour Country Sourdough, Rosemary Focaccia, Crispy Jeera Puffs & Cheese Straws."
    },
    {
      time: "04:00 PM",
      title: "Tea-Time Loaves & Tarts",
      items: "Saffron Pistachio Tea Loaf, Spiced Jaggery Cookies, Warm Fruit Galettes."
    },
    {
      time: "ALL DAY",
      title: "Pre-Ordered Celebration Cakes",
      items: "Custom Eggless & Classic Tortes, Tiered Wedding Cakes & Festive Gift Hampers."
    }
  ]
};
