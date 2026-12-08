/* ==========================================================================
   CREEK YARD (Creekyard Cafe & Restaurant, Vadodara) — Content & Media Data
   --------------------------------------------------------------------------
   Swap photo paths in assets/images/ once curated photography is ready.
   ========================================================================== */

window.SITE_DATA = {
  brand: {
    name: "Creekyard",
    tagline: "Modern Indian Restaurant & Nature-Framed Cafe",
    established: "Sevasi · Vadodara",
    city: "Sevasi, Vadodara",
    address: "FP-127, TP-1, Behind Devasay Regaliya, Opp. Anjana Hospital, Sevasi, Vadodara, Gujarat 391101",
    mapsUrl: "https://maps.app.goo.gl/Xda57vkPvFHyQMrd7",
    coordinates: "22.3084115, 73.121436",
    googleRating: "4.8 / 5",
    totalReviews: "7,970+",
    hours: "Daily · 12:00 PM – 1:00 AM (Weekend Live Music)",
    phone: "+91 265 240 0198",
    email: "hello@creekyard.example",
    instagram: "https://www.instagram.com/creekyard.vadodara",
    facebook: "https://www.facebook.com/61569467138485",
    bookingDistrict: "https://www.district.in/dining/vadodara/creekyard-bhayli",
    bookingZomato: "https://www.zomato.com/vadodara/creekyard-bhayli"
  },

  /* Curated Signature Dishes & Drinks (from verified guest highlights) */
  menuItems: [
    {
      id: "surkh-paneer-tikka",
      name: "Surkh Paneer Ka Tikka",
      category: "Tandoor & Starters",
      price: 395,
      jain: true,
      badge: "Guest Favourite",
      description: "Char-kissed cottage cheese marinated in smoked Kashmiri chilli, hung curd, and warm spices.",
      image: "assets/images/menu-croissants.svg"
    },
    {
      id: "stuffed-ravioli-pasta",
      name: "Stuffed Ravioli Pasta",
      category: "Italian & Wood-Fired",
      price: 465,
      jain: true,
      badge: "Must-Try",
      description: "Delicate hand-folded pasta pillows tossed in slow-simmered roasted tomato & basil cream.",
      image: "assets/images/menu-cake.svg"
    },
    {
      id: "city-garden-pizza",
      name: "City Garden & Diavola Pizza",
      category: "Italian & Wood-Fired",
      price: 520,
      jain: true,
      badge: "Thin Crust",
      description: "Crisp blistered crust topped with charred garden vegetables, mozzarella, and house herb oil.",
      image: "assets/images/menu-teatime.svg"
    },
    {
      id: "crispy-veg-bao",
      name: "Crispy Veg Bao & Ramen",
      category: "Asian Kitchen",
      price: 380,
      jain: false,
      badge: "Evening Hit",
      description: "Pillow-soft steamed bao filled with crisp glazed vegetables, pickled radish, and sesame.",
      image: "assets/images/menu-croissants.svg"
    },
    {
      id: "paneer-tikka-lasagna",
      name: "Paneer Tikka Lasagna",
      category: "Signature Mains",
      price: 540,
      jain: false,
      badge: "House Special",
      description: "Layered pasta sheets baked with smoky tandoori paneer, spiced makhani reduction, and blistered cheese.",
      image: "assets/images/menu-cake.svg"
    },
    {
      id: "lakhnavi-chaap-paratha",
      name: "Lakhnavi Chaap & Laccha",
      category: "Signature Mains",
      price: 450,
      jain: false,
      badge: "Slow-Cooked",
      description: "Velvety saffron-spiced soya chaap paired with flaky, buttered multi-layered laccha paratha.",
      image: "assets/images/menu-teatime.svg"
    },
    {
      id: "vietnamese-iced-coffee",
      name: "Vietnamese Iced & Black Beetle",
      category: "Craft Beverages",
      price: 260,
      jain: true,
      badge: "Barista & Bar",
      description: "Slow-dripped dark roast over condensed milk alongside our signature house botanical coolers.",
      image: "assets/images/menu-teatime.svg"
    },
    {
      id: "aamoor-mango-special",
      name: "AAMour Mango & Baklava Chaat",
      category: "Seasonal & Desserts",
      price: 340,
      jain: true,
      badge: "Seasonal Special",
      description: "Crisp filo layers, roasted pistachios, and seasonal summer mango delicacies crafted in-house.",
      image: "assets/images/menu-cake.svg"
    }
  ],

  /* Top Curated & Full-Length Guest Testimonials */
  testimonials: [
    {
      author: "Dhairya Gandhi",
      quote: "Aesthetically pleasing, calm, low-light ambience—every cuisine hits different.",
      review: "The place is absolutely so good, and the food is totally worth it—every cuisine hits different. I personally loved the paneer starter, which was truly distinct and deeply flavourful. The atmosphere is calm and aesthetically pleasing with a warm low-light ambience, and the hospitality makes it even better. Every staff member who served us—especially Meenakshi & Mahesh—was humble, grounded, and attentive. Easily a 10/10 experience from start to finish.",
      ratings: {
        Food: "5/5",
        Service: "5/5",
        Atmosphere: "5/5"
      },
      image: "assets/images/venue-lantern-bokeh.jpg"
    },
    {
      author: "Yash Thakkar",
      quote: "Sitting beside the waterfall surrounded by lush greenery—an absolute gem.",
      review: "An absolute gem in Vadodara. The ambience is cozy and inviting—equally wonderful for couples and families with a dedicated family dining area. Sitting beside the waterfall surrounded by lush, well-maintained greenery feels remarkably natural and relaxing. Dipak, Anand, and Rahul took wonderful care of our table, and every dish stood out: Crispy Veg Bao, Vietnamese Iced Coffee, Stuffed Ravioli Pasta, and the rich Paneer Tikka Lasagna with Masala Garlic Naan.",
      ratings: {
        Food: "5/5",
        Service: "5/5",
        Atmosphere: "5/5"
      },
      image: "assets/images/venue-tree-orbs.jpg"
    },
    {
      author: "Doshi Aanal",
      quote: "The kind of spot where you lose track of time.",
      review: "Creek Yard truly stands out for generous portions, consistent food quality, and genuinely warm, prompt service that makes you feel right at home. The cozy seating and soothing outdoor energy create a laid-back escape where you almost don't want to leave once you settle in. Whether you are planning a wholesome family dinner, a romantic date night, or a lively celebration with friends, the atmosphere effortlessly adapts to the evening.",
      ratings: {
        Food: "5/5",
        Service: "5/5",
        Atmosphere: "5/5"
      },
      image: "assets/images/venue-teal-booths.jpg"
    }
  ],

  /* "The Talk of the Town" — Verified Rankings & Press Mentions */
  pressFeatures: [
    {
      id: "press-dinecard",
      source: "DineCard · Vadodara Lists",
      title: "#1 Late-Night Spot & #2 Family Dining in Vadodara",
      excerpt: "Ranked at the top of Vadodara's late-night dining guide and #2 runner-up among the city's best family-friendly restaurants.",
      fullArticle: "Recognized by DineCard across two major Vadodara categories, Creekyard pairs spacious outdoor garden and waterfall seating with an all-vegetarian menu spanning Indian tandoors, Italian pastas, and late-evening coffee.",
      image: "assets/images/venue-signage-moon.jpg"
    },
    {
      id: "press-masterarc",
      source: "Masterarc · Nature-Friendly Cafes",
      title: "Vadodara's Standout Nature-Framed Garden Cafe",
      excerpt: "Highlighted for its tranquil water cascade, open-air boho seating, lush plantation, and cozy photo-worthy corners.",
      fullArticle: "Featured in Masterarc's roundup of nature-friendly cafes in Vadodara, Creekyard turns an evening meal into an outdoor retreat—complete with flowing water, warm yellow hut lighting, and weekend acoustic music.",
      image: "assets/images/venue-evening-hall.jpg"
    },
    {
      id: "press-rguru",
      source: "Restaurant Guru & Wheree",
      title: "Praised for Aesthetic Design, Ramen & Craft Beverages",
      excerpt: "Celebrated across city dining guides for its blend of modern architecture, natural greenery, ample parking, and attentive table service.",
      fullArticle: "Included in Restaurant Guru's Vadodara ramen highlights and praised on Wheree for blending natural water elements with clean contemporary design, Creekyard offers free 25–30 car parking and Jain-friendly customization.",
      image: "assets/images/venue-day-greenery.jpg"
    }
  ],

  /* Gallery Lookbook Tiles */
  galleryItems: [
    {
      title: "Stone Bridge Over the Creek",
      category: "Creek & Garden",
      caption: "Illuminated Water Cascade · Sevasi",
      image: "assets/images/venue-creek-bridge.jpg"
    },
    {
      title: "Twilight Creek & Palm Reflection",
      category: "Creek & Garden",
      caption: "Evening Blue Hour by the Water",
      image: "assets/images/venue-creek-night.jpg"
    },
    {
      title: "Lantern-Lit Garden Walkway",
      category: "Creek & Garden",
      caption: "Palm Avenue Into the Pavilion",
      image: "assets/images/venue-lantern-path.jpg"
    },
    {
      title: "Wicker Orbs Under the Tree Canopy",
      category: "Evening Lights",
      caption: "Open-Air Candlelight & Group Tables",
      image: "assets/images/venue-tree-orbs.jpg"
    },
    {
      title: "Woven Ceiling & Golden Pendants",
      category: "Evening Lights",
      caption: "Main Bamboo A-Frame Hall",
      image: "assets/images/venue-lights-ceiling.jpg"
    },
    {
      title: "Bamboo Lantern Dusk Glow",
      category: "Evening Lights",
      caption: "Warm Low-Light Ambience",
      image: "assets/images/venue-lantern-bokeh.jpg"
    },
    {
      title: "Teal Rope Sofas & Bamboo Canopy",
      category: "The Pavilion",
      caption: "Lounge Booths Inside the Pavilion",
      image: "assets/images/venue-teal-booths.jpg"
    },
    {
      title: "Sunlit A-Frame & Indoor Palms",
      category: "The Pavilion",
      caption: "Afternoon Dining & Rope Seating",
      image: "assets/images/venue-pavilion-day.jpg"
    },
    {
      title: "Open Pavilion View to the Trees",
      category: "The Pavilion",
      caption: "Airy Daytime Architecture",
      image: "assets/images/venue-day-greenery.jpg"
    },
    {
      title: "Moonlit Creekyard Entrance",
      category: "Evening Lights",
      caption: "Signature Marquee · Sevasi",
      image: "assets/images/venue-signage-moon.jpg"
    },
    {
      title: "Surkh Paneer & Crispy Veg Bao",
      category: "From the Kitchen",
      caption: "Charred Tandoor & Asian Starters (Food Photo Slot)",
      image: "assets/images/menu-croissants.svg"
    },
    {
      title: "Ravioli, Lasagna & Seasonal AAMour",
      category: "From the Kitchen",
      caption: "Handcrafted Mains & Desserts (Food Photo Slot)",
      image: "assets/images/menu-cake.svg"
    }
  ],

  /* Experience Highlights / Dining Hours for About Page */
  experiencePillars: [
    {
      time: "NATURE-FRAMED",
      title: "The Waterfall (Zarnu) & Greenery",
      items: "Open-air tables tucked beside flowing water, stone bridges, and dense greenery away from city traffic."
    },
    {
      time: "100% VEGETARIAN",
      title: "Multi-Cuisine & Jain Kitchen",
      items: "North Indian tandoors, wood-fired pizzas, handmade ravioli, Asian bao & ramen—with dedicated Jain preparations."
    },
    {
      time: "WEEKENDS",
      title: "Live Acoustic Evenings",
      items: "Soft yellow lights, live weekend music, candlelight setups, and unhurried late-night coffee & dessert hours."
    },
    {
      time: "ALL GROUPS",
      title: "Family, Dates & 25+ Car Parking",
      items: "Dedicated family zones, intimate booths, wheelchair access, kid-friendly open space, and free valet-assisted parking."
    }
  ]
};
