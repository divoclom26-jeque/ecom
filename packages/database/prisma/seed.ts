import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding on PostgreSQL (port 5434)...");

  // 1. Seed Categories
  console.log("📦 Seeding categories...");
  const categoriesData = [
    {
      id: "cat-unstitched-suits",
      name: "अनस्टिच्ड सलवार सूट (Suit Sets)",
      slug: "unstitched-suits",
      description: "प्योर चंदेरी, कॉटन और माहेश्वरी अनस्टिच्ड सूट सेट्स",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      icon: "Layers",
      itemCount: 8,
      isFeatured: true,
    },
    {
      id: "cat-sarees-blouses",
      name: "साड़ियां व ब्लाउज पीस (Sarees & Blouses)",
      slug: "sarees-blouses",
      description: "बनारसी ब्रोकेड, कातान सिल्क और कांजीवरम ब्लाउज कट्स",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      icon: "Sparkles",
      itemCount: 6,
      isFeatured: true,
    },
    {
      id: "cat-mens-suiting",
      name: "मेंस सूटिंग-शर्टिंग (Men's Suiting)",
      slug: "mens-suiting",
      description: "रेमंड सुपर 120s वूल और लिनेन क्लब सफारी व ब्लेजर फैब्रिक्स",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      icon: "Shirt",
      itemCount: 5,
      isFeatured: true,
    },
    {
      id: "cat-fabrics-by-meter",
      name: "थान फैब्रिक मीटर (Fabrics by Meter)",
      slug: "fabrics-by-meter",
      description: "सांगानेरी ब्लॉक प्रिंट, कोटा डोरिया और प्योर लिनेन थान",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
      icon: "Scissors",
      itemCount: 5,
      isFeatured: true,
    },
    {
      id: "cat-blouse",
      name: "ब्लाउज फैब्रिक",
      slug: "blouse",
      description: "डिज़ाइनर ब्लाउज कट्स",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      itemCount: 4,
    },
    {
      id: "cat-men",
      name: "मेंस वियर",
      slug: "men",
      description: "पुरुषों के लिए प्रीमियम फैब्रिक",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      itemCount: 4,
    },
    {
      id: "cat-suit",
      name: "सूट सेट्स",
      slug: "suit",
      description: "अनस्टिच्ड सूट सेट्स",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      itemCount: 6,
    },
  ];

  for (const cat of categoriesData) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }

  // 2. Seed Tailor Profiles
  console.log("✂️ Seeding tailor profiles...");
  const tailorsData = [
    {
      id: "tlr_001",
      name: "Royal Rajputana Boutique & Designer Blouse",
      masterTailorName: "Master Jagdish & Smt. Meenakshi",
      slug: "royal-rajputana-boutique-jaipur",
      phone: "+91 98290 12345",
      city: "Jaipur",
      locality: "Johari Bazaar, Pink City",
      state: "Rajasthan",
      experienceYears: 18,
      specializations: ["Ladies Boutique", "Bridal & Festive"],
      rating: 4.9,
      reviewCount: 382,
      completedStitches: 2450,
      turnaroundDays: 3,
      startingPrice: 450,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      shopImages: [
        "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
      ],
      isVerified: true,
      providesHomeVisit: true,
      sampleGarmentPickupSupported: true,
      bio: "Specializing in royal pad-cut blouses, bridal lehenga fitting, princess cut, and custom hand embroidery. 18 years of heritage craftsmanship in Jaipur.",
      dailyCapacity: 4,
      bookedSlotsToday: 3,
    },
    {
      id: "tlr_002",
      name: "Shahi Darzi Khana & Bespoke Suiting",
      masterTailorName: "Master Aslam Khan",
      slug: "shahi-darzi-khana-delhi",
      phone: "+91 98110 54321",
      city: "Delhi",
      locality: "Chandni Chowk",
      state: "Delhi",
      experienceYears: 24,
      specializations: ["Gents Suiting", "Kurta Specialist"],
      rating: 4.8,
      reviewCount: 512,
      completedStitches: 4120,
      turnaroundDays: 4,
      startingPrice: 650,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      shopImages: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      ],
      isVerified: true,
      providesHomeVisit: false,
      sampleGarmentPickupSupported: true,
      bio: "Master craftsmen specializing in bespoke two-piece and three-piece suits, jodhpuri bandhgalas, and traditional lucknowi kurta pyjama sets.",
      dailyCapacity: 6,
      bookedSlotsToday: 4,
    },
    {
      id: "tlr_003",
      name: "Master Ramesh Sharma Tailoring Atelier",
      masterTailorName: "Master Ramesh Sharma",
      slug: "master-ramesh-sharma-atelier",
      phone: "+91 98280 98765",
      city: "Jaipur",
      locality: "C-Scheme, Ashok Nagar",
      state: "Rajasthan",
      experienceYears: 32,
      specializations: ["Ladies Boutique", "Alteration & Fitting"],
      rating: 4.95,
      reviewCount: 298,
      completedStitches: 1950,
      turnaroundDays: 2,
      startingPrice: 400,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      shopImages: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      ],
      isVerified: true,
      providesHomeVisit: true,
      sampleGarmentPickupSupported: true,
      bio: "Senior Masterji with over 3 decades of tailoring excellence. Perfect shoulder slope and 2-inch interior seam allowance guarantee.",
      dailyCapacity: 5,
      bookedSlotsToday: 4,
    },
  ];

  for (const tailor of tailorsData) {
    await prisma.tailorProfile.upsert({
      where: { slug: tailor.slug },
      update: tailor,
      create: tailor,
    });
  }

  // 3. Seed Stitching Services
  console.log("🧵 Seeding stitching services...");
  const servicesData = [
    {
      id: "srv_001",
      tailorId: "tlr_001",
      name: "Padded Designer Princess Cut Blouse",
      garmentType: "blouse",
      basePrice: 650,
      turnaroundDays: 3,
      description: "Expertly tailored padded blouse with double lining, premium cups, and reinforced piping. 2-inch side margin for future alteration.",
      includesLining: true,
      liningIncludedPrice: 800,
      neckOptions: ["Sweetheart Neck", "Deep V-Neck", "Boat Neck", "Square Neck", "High Collar"],
      sleeveOptions: ["Elbow Sleeve (11\")", "Sleeveless", "Full Sleeve (21\")", "Cap Sleeve"],
      bottomOptions: ["Standard Hook Back", "Side Zip", "Front Hooks"],
      imageUrl: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      reviewCount: 240,
    },
    {
      id: "srv_002",
      tailorId: "tlr_001",
      name: "Royal Anarkali Suit Stitching with Interlocking",
      garmentType: "suit",
      basePrice: 850,
      turnaroundDays: 4,
      description: "Full flare kali cutting, soft cotton inner lining, and pant/churidar tailoring with drawstring and elastic combination.",
      includesLining: true,
      liningIncludedPrice: 1100,
      neckOptions: ["Angrakha Cut", "Round Slit with Potli Buttons", "Mandarin Collar"],
      sleeveOptions: ["3/4th Sleeve with Border", "Churidar Sleeves", "Bell Sleeves"],
      bottomOptions: ["Straight Pant with Pocket", "Flared Palazzo", "Churidar"],
      imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      reviewCount: 185,
    },
    {
      id: "srv_003",
      tailorId: "tlr_002",
      name: "Men's Bespoke Safari Suit & Trouser",
      garmentType: "suit",
      basePrice: 1450,
      turnaroundDays: 5,
      description: "Traditional 4-pocket safari suit crafted with structured canvas chest piece, horn buttons, and tailored trousers.",
      includesLining: true,
      liningIncludedPrice: 1750,
      neckOptions: ["Classic Safari Collar", "Nehru Collar", "Cuban Open Collar"],
      sleeveOptions: ["Half Sleeve Safari", "Full Sleeve Cuffed"],
      bottomOptions: ["Pleated Formal Trouser", "Flat Front Slim Trouser"],
      imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
      reviewCount: 310,
    },
    {
      id: "srv_004",
      tailorId: "tlr_002",
      name: "Handcrafted Lucknowi Kurta-Pyjama",
      garmentType: "kurta",
      basePrice: 650,
      turnaroundDays: 3,
      description: "Side slits reinforced with hand stitching, mandarin collar with concealed button placket, and deep side pockets.",
      includesLining: false,
      liningIncludedPrice: 850,
      neckOptions: ["Mandarin Stand Collar", "Pathani Collar", "Round Neck Kurta"],
      sleeveOptions: ["Standard Full Sleeve", "Roll-up Cuffed Sleeve"],
      bottomOptions: ["Drawstring Pyjama", "Churidar", "Aligarh Cut Trouser"],
      imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
      rating: 4.85,
      reviewCount: 195,
    },
    {
      id: "srv_005",
      tailorId: "tlr_003",
      name: "Daily Wear Cotton Salwar Suit Stitching",
      garmentType: "suit",
      basePrice: 550,
      turnaroundDays: 2,
      description: "Straight cut daily cotton suit with comfortable armhole shaping and durable cotton stitching thread.",
      includesLining: false,
      liningIncludedPrice: 750,
      neckOptions: ["Classic Round", "V-Neck with Lace", "Square Neck"],
      sleeveOptions: ["3/4th Sleeve", "Half Sleeve"],
      bottomOptions: ["Patiala Salwar", "Straight Pant", "Semi-Patiala"],
      imageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
      rating: 4.95,
      reviewCount: 160,
    },
  ];

  for (const srv of servicesData) {
    await prisma.stitchingService.upsert({
      where: { id: srv.id },
      update: srv,
      create: srv,
    });
  }

  // 4. Seed Products
  console.log("🛍️ Seeding products catalog...");
  const productsData = [
    {
      id: "prod-chanderi-suit",
      name: "रॉयल चंदेरी जरी बूटा अनस्टिच्ड सलवार सूट सेट",
      slug: "royal-chanderi-zari-unstitched-suit-set",
      description: "मध्य प्रदेश के बुनकरों द्वारा तैयार प्रामाणिक चंदेरी सिल्क (2.5 मीटर कुर्ता + 2.5 मीटर कॉटन बॉटम + 2.25 मीटर ज़री दुपट्टा)। पारंपरिक सिलाई के लिए अत्यंत कोमल व टिकाऊ कपड़ा।",
      shortDescription: "प्योर चंदेri सिल्क अनस्टिच्ड 3-पीस सूट सेट विथ ज़री बॉर्डर",
      price: 2899,
      originalPrice: 4299,
      discountPercentage: 32,
      currency: "INR",
      rating: 4.9,
      reviewCount: 142,
      images: [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
      ],
      thumbnail: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80",
      categorySlug: "unstitched-suits",
      categoryId: "cat-unstitched-suits",
      tags: ["chanderi", "silk", "unstitched", "suit", "zari"],
      inStock: true,
      stockCount: 18,
      isFeatured: true,
      isBestSeller: true,
      brand: "Chanderi Heritage",
      sku: "CHN-SUT-001",
      material: "Pure Chanderi Silk",
      origin: "Chanderi, Madhya Pradesh",
      tailorId: "tlr_001",
    },
    {
      id: "prod-sanganeri-suit",
      name: "हैंडब्लॉक सांगानेरी 60s कैम्ब्रिक कॉटन सूट फैब्रिक (2.5m)",
      slug: "sanganeri-handblock-cambric-cotton-suit",
      description: "जयपुर के सांगानेर के प्रसिद्ध ब्लॉक-प्रिंट कारीगरों द्वारा प्राकृतिक रंगों से रंगा 100% शुद्ध कॉटन फैब्रिक। गर्मियों में पहनने के लिए सबसे आरामदायक और हवादार।",
      shortDescription: "जयपुर हैंडब्लॉक प्रिंट प्योर कैम्ब्रिक कॉटन फैब्रिक",
      price: 1899,
      originalPrice: 2699,
      discountPercentage: 29,
      currency: "INR",
      rating: 4.85,
      reviewCount: 98,
      images: [
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      ],
      thumbnail: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=300&q=80",
      categorySlug: "unstitched-suits",
      categoryId: "cat-unstitched-suits",
      tags: ["cotton", "sanganeri", "handblock", "jaipur"],
      inStock: true,
      stockCount: 24,
      isFeatured: true,
      brand: "Pink City Handlooms",
      sku: "SNG-COT-002",
      material: "100% Cambric Cotton (60s count)",
      origin: "Sanganer, Jaipur",
      tailorId: "tlr_001",
    },
    {
      id: "prod-banarasi-blouse",
      name: "बनारसी कातान सिल्क जरी ब्रोकेड ब्लाउज कट (1 मीटर)",
      slug: "banarasi-katan-silk-zari-brocade-blouse-cut",
      description: "वाराणसी के हथकरघा बुनकरों द्वारा तैयार शुद्ध बनारसी कातान सिल्क। पैडेड प्रिंसेस कट या बोट नेक ब्लाउज के लिए आदर्श। भारी साड़ियों के साथ शाही लुक देता है।",
      shortDescription: "शुद्ध बनारसी कातान सिल्क फ्लोरल ब्रोकेड कट पीस",
      price: 1299,
      originalPrice: 1999,
      discountPercentage: 35,
      currency: "INR",
      rating: 4.95,
      reviewCount: 210,
      images: [
        "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      ],
      thumbnail: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=300&q=80",
      categorySlug: "sarees-blouses",
      categoryId: "cat-sarees-blouses",
      tags: ["banarasi", "brocade", "blouse", "silk"],
      inStock: true,
      stockCount: 30,
      isFeatured: true,
      isBestSeller: true,
      brand: "Varanasi Weaves",
      sku: "BAN-BLS-003",
      material: "Pure Katan Silk & Metallic Zari",
      origin: "Varanasi, Uttar Pradesh",
      tailorId: "tlr_001",
    },
    {
      id: "prod-raymond-suiting",
      name: "रेमंड सुपर 120s वूल-लिनेन सफारी व सूट कट (3 मीटर)",
      slug: "raymond-super-120s-wool-linen-suiting",
      description: "सफारी सूट, फॉर्मल ब्लेजर्स और ट्राउजर्स के लिए रेमंड का विश्वस्तरीय फैब्रिक। रिंकल-रेजिस्टेंट और हर मौसम में बेहद ग्रेसफुल।",
      shortDescription: "रेमंड सुपर 120s ऑल-वेदर सूटिंग फैब्रिक",
      price: 3499,
      originalPrice: 4999,
      discountPercentage: 30,
      currency: "INR",
      rating: 4.9,
      reviewCount: 76,
      images: [
        "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      ],
      thumbnail: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=300&q=80",
      categorySlug: "mens-suiting",
      categoryId: "cat-mens-suiting",
      tags: ["raymond", "suiting", "wool", "men"],
      inStock: true,
      stockCount: 15,
      isFeatured: true,
      brand: "Raymond",
      sku: "RYM-SUT-004",
      material: "Super 120s Wool & Linen Blend",
      origin: "Vapi, Gujarat",
      tailorId: "tlr_002",
    },
    {
      id: "prod-linen-shirting",
      name: "लिनेन क्लब 60 लीया प्योर लिनेन शर्टिंग फैब्रिक (1.6 मीटर)",
      slug: "linen-club-60-lea-pure-linen-shirting",
      description: "आदित्य बिड़ला ग्रुप के लिनेन क्लब द्वारा यूरोपीय फ्लैक्स से बुना 100% शुद्ध लिनेन। सांस लेने योग्य और प्राकृतिक बनावट।",
      shortDescription: "प्योर फ्लैक्स लिनेन शर्टिंग कट पीस",
      price: 1599,
      originalPrice: 2299,
      discountPercentage: 30,
      currency: "INR",
      rating: 4.8,
      reviewCount: 64,
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      ],
      thumbnail: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80",
      categorySlug: "mens-suiting",
      categoryId: "cat-mens-suiting",
      tags: ["linen", "shirting", "pure-linen"],
      inStock: true,
      stockCount: 20,
      brand: "Linen Club",
      sku: "LIN-SHR-005",
      material: "100% Pure European Flax Linen",
      origin: "Kolkata, West Bengal",
      tailorId: "tlr_002",
    },
    {
      id: "prod-chikankari-fabric",
      name: "लखनवी हैंड-एंब्रॉयडर्ड विस्कॉस जॉर्जेट चिकनकारी कट (2.5m)",
      slug: "lucknowi-hand-embroidered-georgette-chikankari",
      description: "लखनऊ के हुनरमंद कारीगरों द्वारा 'बखिया' और 'फंदा' टांकों से अलंकृत विशुद्ध लखनवी चिकनकारी कुर्ता फैब्रिक।",
      shortDescription: "अवध हेरिटेज हैंड-एंब्रॉयडर्ड चिकनकारी फैब्रिक",
      price: 2199,
      originalPrice: 3199,
      discountPercentage: 31,
      currency: "INR",
      rating: 4.95,
      reviewCount: 112,
      images: [
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      ],
      thumbnail: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80",
      categorySlug: "fabrics-by-meter",
      categoryId: "cat-fabrics-by-meter",
      tags: ["chikankari", "lucknow", "georgette", "embroidery"],
      inStock: true,
      stockCount: 12,
      isFeatured: true,
      brand: "Awadh Craft Guild",
      sku: "LKN-CHK-006",
      material: "Viscose Georgette with Cotton Threadwork",
      origin: "Lucknow, Uttar Pradesh",
      tailorId: "tlr_001",
    },
  ];

  for (const prod of productsData) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prod,
      create: prod,
    });
  }

  // 5. Seed Smart Bundles
  console.log("🎁 Seeding smart bundles...");
  const bundlesData = [
    {
      id: "bundle-chanderi-jagdish",
      badge: "🔥 84% ग्राहक इसे साथ में बनवाते हैं",
      title: "प्योर चंदेरी अनारकली सूट + कॉटन अस्तर + मास्टर जगदीश सिलाई",
      fabricName: "प्योर चंदेरी सिल्क (2.5 मीटर)",
      fabricImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
      fabricPrice: 2899,
      liningName: "मैचिंग प्री-श्रंक मलमल कॉटन अस्तर",
      liningImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=300&q=80",
      liningPrice: 350,
      tailorName: "मास्टर जगदीश (38 वर्ष अनुभव)",
      tailorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      stitchingTitle: "अनारकली पैडेड कटिंग व फिटिंग",
      stitchingPrice: 850,
      totalRegularPrice: 4099,
      bundlePrice: 3599,
      savings: 500,
      isActive: true,
    },
    {
      id: "bundle-banarasi-blouse",
      badge: "✨ ब्राइडल फेवरेट बंडल",
      title: "बनारसी ब्रोकेड फैब्रिक + बटर क्रेप अस्तर + प्रिंसेस कट ब्लाउज",
      fabricName: "बनारसी जरी ब्रोकेड (1 मीटर)",
      fabricImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
      fabricPrice: 1299,
      liningName: "प्योर बटर क्रेप स्मूथ लाइनिंग",
      liningImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80",
      liningPrice: 200,
      tailorName: "रॉयल राजपूताना बुटीक",
      tailorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      stitchingTitle: "पैडेड प्रिंसेस कट ब्लाउज स्टिचिंग",
      stitchingPrice: 750,
      totalRegularPrice: 2249,
      bundlePrice: 1849,
      savings: 400,
      isActive: true,
    },
    {
      id: "bundle-sanganeri-daily",
      badge: "🌿 डेली ऑफिस व समर कम्फर्ट",
      title: "सांगानेरी हैंडब्लॉक कॉटन + मलमल लाइनिंग + स्ट्रेट कुर्ता स्टिच",
      fabricName: "सांगानेरी प्योर कॉटन (2.5 मीटर)",
      fabricImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
      fabricPrice: 1899,
      liningName: "सॉफ्ट समर मलमल कॉटन",
      liningImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=300&q=80",
      liningPrice: 250,
      tailorName: "मास्टर रमेश शर्मा",
      tailorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      stitchingTitle: "स्ट्रेट कट कॉटन कुर्ता सिलाई",
      stitchingPrice: 500,
      totalRegularPrice: 2649,
      bundlePrice: 2249,
      savings: 400,
      isActive: true,
    },
  ];

  for (const bundle of bundlesData) {
    await prisma.smartBundle.upsert({
      where: { id: bundle.id },
      update: bundle,
      create: bundle,
    });
  }

  // 6. Seed Users
  console.log("👤 Seeding customer users...");
  const usersData = [
    {
      id: "usr_rahul_01",
      email: "rahul.sharma@example.com",
      name: "Rahul Sharma",
      phone: "+91 98765 43210",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      isVerified: true,
    },
    {
      id: "usr_priya_02",
      email: "priya.patel@example.com",
      name: "Priya Patel",
      phone: "+91 98234 56789",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      isVerified: true,
    },
    {
      id: "usr_ananya_03",
      email: "ananya.verma@example.com",
      name: "Ananya Verma",
      phone: "+91 99887 76655",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      isVerified: true,
    },
  ];

  for (const u of usersData) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: u,
      create: u,
    });
  }

  // 7. Seed Orders & Order Items
  console.log("📑 Seeding real orders and atelier tailoring items...");
  const ordersData = [
    {
      id: "ord_101",
      orderNumber: "NM-202611-8492",
      userId: "usr_rahul_01",
      customerName: "Rahul Sharma",
      customerEmail: "rahul.sharma@example.com",
      subtotal: 2899,
      tax: 145,
      shipping: 0,
      totalAmount: 3044,
      status: "processing",
      paymentStatus: "paid",
      paymentMethod: "UPI / Net Banking",
      items: [
        {
          id: "item_101_1",
          productId: "prod-chanderi-suit",
          productName: "प्योर चंदेरी सिल्क अनस्टिच्ड सूट सेट",
          price: 2899,
          quantity: 1,
          hasCustomTailoring: true,
          tailorName: "Master Jagdish (Royal Rajputana Boutique)",
          measurementMethod: "sample_garment",
          neckStyle: "Sweetheart Neck",
          sleeveStyle: "3/4th Sleeve with Border",
          liningOption: "Cotton Mulmul Attached",
        },
      ],
    },
    {
      id: "ord_102",
      orderNumber: "NM-202611-7821",
      userId: "usr_priya_02",
      customerName: "Priya Patel",
      customerEmail: "priya.patel@example.com",
      subtotal: 1299,
      tax: 65,
      shipping: 99,
      totalAmount: 1463,
      status: "shipped",
      paymentStatus: "paid",
      paymentMethod: "Credit Card (HDFC)",
      items: [
        {
          id: "item_102_1",
          productId: "prod-banarasi-blouse",
          productName: "बनारसी ब्रोकेड सिल्क ब्लाउज फैब्रिक",
          price: 1299,
          quantity: 1,
          hasCustomTailoring: true,
          tailorName: "Smt. Meenakshi Devi",
          measurementMethod: "online_custom",
          neckStyle: "Princess Cut Deep Back",
          sleeveStyle: "Elbow Length with Latkan",
          liningOption: "Butter Crepe Lining",
        },
      ],
    },
    {
      id: "ord_103",
      orderNumber: "NM-202611-6549",
      userId: "usr_ananya_03",
      customerName: "Ananya Verma",
      customerEmail: "ananya.verma@example.com",
      subtotal: 1899,
      tax: 95,
      shipping: 0,
      totalAmount: 1994,
      status: "delivered",
      paymentStatus: "paid",
      paymentMethod: "UPI (Google Pay)",
      items: [
        {
          id: "item_103_1",
          productId: "prod-sanganeri-suit",
          productName: "हैंडब्लॉक प्रिंटेड सांगानेरी कॉटन फैब्रिक",
          price: 1899,
          quantity: 1,
          hasCustomTailoring: false,
        },
      ],
    },
    {
      id: "ord_104",
      orderNumber: "NM-202611-5412",
      userId: "usr_rahul_01",
      customerName: "Rahul Sharma",
      customerEmail: "rahul.sharma@example.com",
      subtotal: 3499,
      tax: 175,
      shipping: 0,
      totalAmount: 3674,
      status: "pending",
      paymentStatus: "pending",
      paymentMethod: "Cash on Delivery",
      items: [
        {
          id: "item_104_1",
          productId: "prod-raymond-suiting",
          productName: "रेमंड सुपर 120s वूल सूटिंग फैब्रिक",
          price: 3499,
          quantity: 1,
          hasCustomTailoring: true,
          tailorName: "Master Ramesh Sharma (Bespoke Suit Specialist)",
          measurementMethod: "home_visit",
          neckStyle: "Notch Lapel 2-Piece",
          sleeveStyle: "Functional 4-Button Cuff",
        },
      ],
    },
  ];

  for (const ord of ordersData) {
    const { items, ...orderData } = ord;
    await prisma.order.upsert({
      where: { orderNumber: ord.orderNumber },
      update: orderData,
      create: orderData,
    });

    for (const item of items) {
      await prisma.orderItem.upsert({
        where: { id: item.id },
        update: { ...item, orderId: ord.id },
        create: { ...item, orderId: ord.id },
      });
    }
  }

  console.log("✅ Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
