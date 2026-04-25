const products = [
  // MEN
  {
    id: 1,
    name: "Men Black T-Shirt",
    price: 799,
    category: "men",
    image:
      "https://plus.unsplash.com/premium_photo-1689531916407-d64dedd6126d?q=80&w=813&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: {
      about: "Comfortable and stylish black t-shirt made from premium cotton.",
      highlights: [
        "100% Cotton",
        "Regular fit",
        "Breathable fabric",
        "Machine washable",
      ],
      details: {
        brand: "Zara",
        material: "Cotton",
        fit: "Regular",
        origin: "India",
      },
    },
  },
  {
    id: 2,
    name: "Men White Hoodie",
    price: 1499,
    category: "men",
    image:
      "https://images.unsplash.com/photo-1615397587950-3cbb55f95b77?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: {
      about:
        "A cozy white hoodie designed to keep you warm while maintaining a modern and stylish look.",
      highlights: [
        "Soft fleece lining",
        "Adjustable hood",
        "Front pocket",
        "Perfect for winter wear",
      ],
      details: {
        brand: "StreetStyle",
        material: "Fleece",
        fit: "Relaxed",
        origin: "India",
      },
    },
  },
  {
    id: 3,
    name: "Men Blue Jeans",
    price: 1799,
    category: "men",
    image:
      "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: {
      about: "Comfortable and stylish white jeans made from premium denim.",
      highlights: ["Regular fit", "Breathable fabric", "Machine washable"],
      details: {
        brand: "Levis",
        material: "Denim",
        fit: "Regular",
        origin: "India",
      },
    },
  },

  // WOMEN
  {
    id: 4,
    name: "Women Crop Top",
    price: 699,
    category: "women",
    image:
      "https://media.istockphoto.com/id/1281113174/photo/young-woman-facial-expression-stock-photo.jpg?s=2048x2048&w=is&k=20&c=zMAsXhBwC0Qah_v-FyjREa-8NyY67dnALIl5_Bp7Xrw=",
    description: {
      about:
        "A trendy crop top designed for a stylish and comfortable everyday look.",
      highlights: [
        "Lightweight fabric",
        "Slim fit",
        "Modern design",
        "Perfect for casual outings",
      ],
      details: {
        brand: "StyleHub",
        material: "Cotton Blend",
        fit: "Slim",
        origin: "India",
      },
    },
  },
  {
    id: 5,
    name: "Women Pink Hoodie",
    price: 1299,
    category: "women",
    image: "https://m.media-amazon.com/images/I/51N1sC3insL._AC_UY1100_.jpg",

    description: {
      about:
        "A stylish pink hoodie combining comfort and warmth with a fashionable touch.",
      highlights: [
        "Soft inner lining",
        "Adjustable hood",
        "Warm and cozy",
        "Trendy color",
      ],
      details: {
        brand: "ChicWear",
        material: "Fleece",
        fit: "Regular",
        origin: "India",
      },
    },
  },
  {
    id: 6,
    name: "Women Black Jeans",
    price: 1599,
    category: "women",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdK0fMkhvLQE2Dcls9flrFEJMVAcpt7GBsPA&s://via.placeholder.com/300x400",

    description: {
      about:
        "Elegant black jeans designed to offer a sleek and flattering fit.",
      highlights: [
        "Stretchable denim",
        "Slim fit",
        "Comfortable wear",
        "Versatile styling",
      ],
      details: {
        brand: "DenimStyle",
        material: "Denim",
        fit: "Slim",
        origin: "India",
      },
    },
  },

  // MOBILE
  {
    id: 7,
    name: "iPhone 15 Cover",
    price: 399,
    category: "mobile",
    image:
      "https://casesvilla.com/cdn/shop/files/iPhone15BackCover_5b2e38c9-3a73-4440-bc9e-20b6e80e4578.jpg?v=1694524557&width=679://via.placeholder.com/300x400",
    description: {
      about:
        "A durable and stylish cover designed to protect your iPhone 15 from scratches and drops.",
      highlights: [
        "Shock-resistant",
        "Slim design",
        "Easy grip",
        "Precise cutouts",
      ],
      details: {
        brand: "CasePro",
        material: "Silicone",
        fit: "Perfect Fit",
        origin: "India",
      },
    },
  },
  {
    id: 8,
    name: "Samsung S24 Cover",
    price: 449,
    category: "mobile",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRog6Y8GERCbuGSjOSuLIGsYAllwMnFOC6HWg&s",
    description: {
      about:
        "A sleek and protective case designed specifically for Samsung S24.",
      highlights: [
        "Premium finish",
        "Shock absorption",
        "Lightweight design",
        "Durable build",
      ],
      details: {
        brand: "MobileGuard",
        material: "Polycarbonate",
        fit: "Perfect Fit",
        origin: "India",
      },
    },
  },
  {
    id: 9,
    name: "Transparent Mobile Case",
    price: 299,
    category: "mobile",
    image:
      "https://happyaza.in/cdn/shop/files/ClearCasesfortheiPhone14ProMax_iphone14case.jpg?v=1728115253",
    description: {
      about:
        "A crystal-clear case that protects your phone while maintaining its original look.",
      highlights: [
        "Transparent design",
        "Scratch resistant",
        "Lightweight",
        "Flexible material",
      ],
      details: {
        brand: "ClearShield",
        material: "TPU",
        fit: "Universal",
        origin: "India",
      },
    },
  },

  // MAKEUP
  {
    id: 10,
    name: "Lipstick",
    price: 499,
    category: "makeup",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmejbWnbzvEUMQ1v-osuQE9pgxWl1EoO22DQ&s",
    description: {
      about:
        "A long-lasting lipstick with rich pigmentation and smooth application.",
      highlights: [
        "Matte finish",
        "Highly pigmented",
        "Long-lasting",
        "Smooth texture",
      ],
      details: {
        brand: "GlamBeauty",
        material: "Cosmetic Formula",
        fit: "N/A",
        origin: "India",
      },
    },
  },
  {
    id: 11,
    name: "Foundation",
    price: 899,
    category: "makeup",
    image:
      "https://m.media-amazon.com/images/I/61nRLuPq3VL._AC_UF1000,1000_QL80_.jpg",

    description: {
      about:
        "A lightweight foundation that provides flawless coverage and a natural finish.",
      highlights: [
        "Full coverage",
        "Lightweight formula",
        "Long-lasting",
        "Smooth blending",
      ],
      details: {
        brand: "GlowSkin",
        material: "Liquid Formula",
        fit: "N/A",
        origin: "India",
      },
    },
  },
  {
    id: 12,
    name: "Eyeliner",
    price: 299,
    category: "makeup",
    image:
      "https://www.lancome-usa.com/on/demandware.static/-/Sites-lancome-us-Library/default/dw8663d64a/images/beauty%20mag/2023/02-February/LU14137-EyelinerForBeginners-767x767.jpg",
    description: {
      about:
        "A waterproof eyeliner designed for precise and bold eye definition.",
      highlights: [
        "Waterproof",
        "Long-lasting",
        "Easy application",
        "Smudge-proof",
      ],
      details: {
        brand: "EyeDefine",
        material: "Liquid Formula",
        fit: "N/A",
        origin: "India",
      },
    },
  },
  {
    id: 13,
    name: "Nail Paint",
    price: 199,
    category: "makeup",
    image:
      "data:image/jpeg;base64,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",
  },

  {
    id: 101,
    name: "Wireless Earbuds",
    price: 2499,
    image:
      "data:image/jpeg;base64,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",
    category: "electronics",
    description: {
      about:
        "Compact wireless earbuds delivering high-quality sound and seamless connectivity.",
      highlights: [
        "Bluetooth connectivity",
        "Noise isolation",
        "Long battery life",
        "Comfortable fit",
      ],
      details: {
        brand: "SoundMax",
        material: "Plastic",
        fit: "In-ear",
        origin: "China",
      },
    },
  },
  {
    id: 102,
    name: "Gaming Headset",
    price: 3499,
    image:
      "data:image/jpeg;base64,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",
    category: "electronics",

    description: {
      about:
        "An immersive gaming headset with surround sound and clear microphone communication.",
      highlights: [
        "Surround sound",
        "Noise-cancelling mic",
        "Comfortable ear cushions",
        "RGB lighting",
      ],
      details: {
        brand: "GamePro",
        material: "Plastic & Foam",
        fit: "Over-ear",
        origin: "China",
      },
    },
  },
  {
    id: 103,
    name: "Bluetooth Headphones",
    price: 2999,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuhUegXl8ZBhr7LR0ZsbxuZfMETiIr6LwUWw&s",
    category: "electronics",
    description: {
      about:
        "Wireless headphones with deep bass and extended battery life for uninterrupted listening.",
      highlights: [
        "Deep bass sound",
        "Wireless connectivity",
        "Long battery life",
        "Comfortable design",
      ],
      details: {
        brand: "AudioBeat",
        material: "Plastic",
        fit: "Over-ear",
        origin: "China",
      },
    },
  },
];

export default products;
