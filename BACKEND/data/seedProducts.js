// DT Dynamic Televisions – Complete Aura Series Catalog
// 51 Production Models (11 TVs, 6 ACs, 16 Washers, 11 Refrigerators, 7 Audio)
// Every individual model has a unique 2000x2000 WebP product image with 1:1 aspect ratio.

export const seedCategories = [
  { id: 'cat-tv', name: 'Televisions', slug: 'televisions', count: 11, image: '/images/televisions/dt-65qgt4k.webp' },
  { id: 'cat-ac', name: 'Air Conditioners', slug: 'air-conditioners', count: 6, image: '/images/air-conditioners/dt-ac-155s.webp' },
  { id: 'cat-washing', name: 'Washing Machines', slug: 'washing-machines', count: 16, image: '/images/washing-machines/dt-wm-fa105.webp' },
  { id: 'cat-refrigerator', name: 'Refrigerators', slug: 'refrigerators', count: 11, image: '/images/refrigerators/dt-rf-ff230.webp' },
  { id: 'cat-audio', name: 'Audio & Sound', slug: 'audio', count: 7, image: '/images/soundbars/dt-sb-240w.webp' }
];

export const seedProducts = [
  {
    "_id": "65a001a1e000000000000001",
    "name": "DT 65-inch Flagship 4K UHD Google QLED TV",
    "slug": "dt-65-inch-uhd-qled-google-tv-65qgt4k",
    "modelNumber": "DT 65QGT4K",
    "series": "Aura Flagship Series",
    "category": "Google TVs",
    "screenSize": 65,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Flagship Quantum Dot QLED (90% Gamut, 1.07B Colors)",
    "refreshRate": "120Hz DLG / MEMC Pro",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "2 GB",
    "rom": "32 GB",
    "processor": "Aura Vision Quad-Core AI Engine 64-bit",
    "audioOutput": "20W Box Speakers with Dolby Vision & Dolby Atmos",
    "soundTechnology": "Dolby Atmos, DTS Virtual:X, Acoustic Spatial Audio",
    "speakerSystem": "2.2 Channel Integrated Subwoofer Array",
    "mrp": 89990,
    "sellingPrice": 54990,
    "discountPercent": 39,
    "emiStarting": 4580,
    "stockCount": 45,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 128,
    "badge": "Flagship Luxury",
    "heroHighlight": "Cinematic Grandeur with Quantum Dot Brilliance & 60W Immersive Dolby Atmos",
    "images": {
      "primary": "/images/televisions/dt-65qgt4k.webp",
      "front": "/images/televisions/dt-65qgt4k.webp",
      "lifestyle": "/images/televisions/dt-65qgt4k-lifestyle.webp",
      "side": "/images/televisions/dt-tv-side-profile.webp",
      "back": "/images/televisions/dt-tv-ports-panel.webp",
      "brochure": "/images/brochures/dt-65qgt4k-brochure.webp"
    },
    "keyHighlights": [
      "Quantum Dot Color Palette with over 1.07 Billion Vivid Shades",
      "Dolby Vision IQ & HDR10+ Adaptive Dynamic Range",
      "60W 2.2 Channel Dolby Atmos Studio Soundbar with Built-in Subwoofer",
      "Google TV 5.0 powered by Android 14 with Hands-Free Far-Field Voice Search",
      "120Hz Game Accelerator with Auto Low Latency Mode (ALLM) & VRR",
      "Ultra-Slim 2.5mm Zero-Bezel Aviation Aluminium Unibody Chassis"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 65QGT4K",
        "Screen Size": "65 Inch (165 cm)",
        "Display Type": "QLED Quantum Dot Panel",
        "Resolution": "3840 x 2160 Pixels (4K UHD)",
        "Aspect Ratio": "16:9",
        "Bezel Design": "3-Sided Borderless Metal Alloy",
        "Series": "Aura Luxury Flagship"
      },
      "display": {
        "Color Depth": "10-Bit (1.07 Billion Colors)",
        "Color Gamut": "95% DCI-P3 Color Space",
        "HDR Support": "Dolby Vision IQ, HDR10+, HLG",
        "Motion Technology": "120Hz MEMC Smooth Motion Clarity",
        "Peak Brightness": "550 Nits Peak HDR Contrast",
        "Viewing Angle": "178° Ultra Wide Viewing Cone",
        "Contrast Ratio": "5000:1 Static Contrast"
      },
      "sound": {
        "Total Audio Output": "60W RMS",
        "Speaker Configuration": "2 Mid-High Tweeters + 2 Full-Range Woofers",
        "Audio Processing": "Dolby Atmos, Dolby Digital Plus, DTS:X",
        "Sound Modes": "Cinema, Stadium, Music, Vocal Clear, Midnight"
      },
      "connectivity": {
        "HDMI Ports": "3 x HDMI 2.1 (eARC, ALLM supported on Port 1)",
        "USB Ports": "2 x USB 3.0 High-Speed",
        "Wi-Fi": "Dual-Band Wi-Fi 6 (2.4GHz / 5GHz)",
        "Bluetooth": "Bluetooth 5.3 Bi-Directional Audio",
        "Ethernet (LAN)": "1 x RJ45 Gigabit Port",
        "Optical Out": "1 x Optical Digital Audio Out",
        "Headphone Jack": "1 x 3.5mm AUX Audio Output"
      },
      "technical": {
        "Operating System": "Google TV 5.0 (Latest Android 14 Core)",
        "RAM": "2 GB High-Speed DDR4",
        "Storage (ROM)": "32 GB eMMC 5.1 Flash",
        "App Store": "Google Play Store (10,000+ TV Apps & Games)",
        "Streaming Pre-loaded": "Netflix, Prime Video, Disney+ Hotstar, YouTube, SonyLIV, Zee5, Apple TV"
      },
      "convenience": {
        "Voice Assistant": "Google Assistant Built-in with Hands-free Mic Mute Switch",
        "Screen Mirroring": "Google Chromecast Built-in, Apple AirPlay 2 & Miracast",
        "Remote Control": "Ergonomic Bluetooth Smart Remote with Hotkeys & Backlit Keys",
        "Smart Home Integration": "Google Home & Matter Smart Ecosystem Support"
      },
      "dimensions": {
        "Dimensions With Stand": "1446 x 892 x 295 mm",
        "Dimensions Without Stand": "1446 x 834 x 68 mm",
        "Net Weight": "18.2 kg",
        "Gross Weight": "24.5 kg",
        "VESA Wall Mount Pattern": "400 x 300 mm"
      },
      "power": {
        "Power Supply": "AC 100-240V ~ 50/60Hz",
        "Power Consumption (Max)": "180 Watts",
        "Standby Power": "< 0.5 Watt",
        "Energy Star Rating": "4 Star BEE Certified"
      },
      "warranty": {
        "Standard Warranty": "2 Years Comprehensive Home Service Warranty",
        "Panel Warranty": "3 Years Limited Panel Replacement Warranty",
        "Installation": "Free Standard Wall-Mounting & Demo within 48 Hours"
      },
      "inTheBox": {
        "Package Contents": [
          "1 x DT 65-inch QLED TV Unit",
          "1 x Metallic Table Stand (Left & Right)",
          "1 x Heavy-Duty Wall Mount Bracket Kit",
          "1 x Backlit Bluetooth Smart Remote",
          "2 x AAA Alkaline Batteries",
          "1 x AC Power Cable",
          "1 x User Manual & Warranty Card"
        ]
      }
    }
  },
  {
    "_id": "65a001a1e000000000000002",
    "name": "DT 55-inch 4K Ultra HD Google QLED TV",
    "slug": "dt-55-inch-uhd-google-qled-tv-55qgt4k",
    "modelNumber": "DT 55QGT4K",
    "series": "Aura Series",
    "category": "Google TVs",
    "screenSize": 55,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Flagship QLED Panel with 90% Color Gamut",
    "refreshRate": "60Hz Native with 120Hz MEMC",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "2 GB",
    "rom": "32 GB",
    "processor": "Quad-Core Cortex-A55 Graphic Processor",
    "audioOutput": "20W Box Speakers with Dolby Vision & Dolby Atmos",
    "soundTechnology": "Dolby Atmos, Surround Sound",
    "speakerSystem": "2.0 Channel Stereo Sound Box",
    "mrp": 64990,
    "sellingPrice": 38990,
    "discountPercent": 40,
    "emiStarting": 3250,
    "stockCount": 60,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 94,
    "badge": "Popular Choice",
    "heroHighlight": "Vibrant QLED 4K Clarity with Immersive 40W Dolby Sound and Google Smart UI",
    "images": {
      "primary": "/images/televisions/dt-55qgt4k.webp",
      "front": "/images/televisions/dt-55qgt4k.webp",
      "lifestyle": "/images/televisions/dt-55qgt4k-lifestyle.webp",
      "side": "/images/televisions/dt-tv-side-profile.webp",
      "back": "/images/televisions/dt-tv-ports-panel.webp",
      "brochure": "/images/brochures/dt-55qgt4k-brochure.webp"
    },
    "keyHighlights": [
      "Stunning 4K QLED Display with Quantum Color Filter",
      "Dolby Vision & Dolby Audio Studio Processing",
      "40W Down-Firing Stereo Speaker Chambers",
      "Google TV with Personalized Profiles & Kids Mode",
      "Bezel-Less Seamless Aesthetic Frame"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 55QGT4K",
        "Screen Size": "55 Inch (140 cm)",
        "Display Type": "QLED 4K Display",
        "Resolution": "3840 x 2160 Pixels",
        "Series": "Aura Performance"
      },
      "display": {
        "Color Depth": "1.07 Billion Colors (10-bit)",
        "HDR Support": "Dolby Vision, HDR10, HLG",
        "Brightness": "450 Nits",
        "Contrast Ratio": "4000:1"
      },
      "sound": {
        "Audio Output": "40W Stereo",
        "Sound Engine": "Dolby Atmos & DTS TruSurround"
      },
      "connectivity": {
        "HDMI Ports": "3 x HDMI (ARC supported)",
        "USB Ports": "2 x USB 2.0",
        "Wi-Fi": "Dual-Band Wi-Fi (2.4/5GHz)",
        "Bluetooth": "Bluetooth 5.1"
      },
      "technical": {
        "Operating System": "Google TV",
        "RAM": "2 GB",
        "ROM": "16 GB"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive Home Warranty",
        "Installation": "Free Brand Installation Included"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000003",
    "name": "DT 43-inch 4K UHD QLED WebOS Smart TV",
    "slug": "dt-43-inch-qled-webos-tv-43wb4k",
    "modelNumber": "DT 43WB4K",
    "series": "Aura WebOS Series",
    "category": "WebOS TVs",
    "screenSize": 43,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "QLED Quantum Dot Panel",
    "refreshRate": "60Hz with TruMotion",
    "operatingSystem": "WebOS TV Hub (with Magic Remote)",
    "ram": "1.5 GB",
    "rom": "8 GB",
    "processor": "Realtek Ultra 4K Engine",
    "audioOutput": "20W Box Speakers (2x10W Audio)",
    "soundTechnology": "Dolby Audio, Virtual Surround Sound",
    "speakerSystem": "2.0 Channel Stereo Box",
    "mrp": 49990,
    "sellingPrice": 28990,
    "discountPercent": 42,
    "emiStarting": 2415,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.7,
    "reviewCount": 76,
    "badge": "Magic Remote Ready",
    "heroHighlight": "Intuitive WebOS Experience with Point-and-Click Magic Navigation & Rich 4K QLED",
    "images": {
      "primary": "/images/televisions/dt-43wb4k.webp",
      "front": "/images/televisions/dt-43wb4k.webp",
      "lifestyle": "/images/televisions/dt-43wb4k-lifestyle.webp",
      "side": "/images/televisions/dt-tv-side-profile.webp",
      "back": "/images/televisions/dt-tv-ports-panel.webp",
      "brochure": "/images/brochures/dt-43wb4k-brochure.webp"
    },
    "keyHighlights": [
      "Licensed WebOS Hub with Content Dashboard",
      "Air Mouse Magic Remote Navigation Compatibility",
      "True 4K QLED Dynamic Contrast & Vibrant Saturation",
      "Apple AirPlay & HomeKit Integration",
      "30W Powerful Dolby Stereo Acoustic Drivers"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 43WB4K",
        "Screen Size": "43 Inch (108 cm)",
        "Resolution": "3840 x 2160 (4K UHD)",
        "OS": "WebOS TV",
        "Series": "Aura WebOS Edition"
      },
      "display": {
        "Panel": "QLED Ultra HD",
        "HDR": "HDR10 & HLG Pro"
      },
      "sound": {
        "Output": "30W Stereo",
        "Dolby": "Dolby Audio"
      },
      "connectivity": {
        "HDMI": "3 Ports",
        "USB": "2 Ports",
        "Wi-Fi": "Dual-Band Wi-Fi"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000004",
    "name": "DT 43-inch 4K Google QLED Smart TV",
    "slug": "dt-43-inch-google-qled-tv-43gtvqfhd",
    "modelNumber": "DT 43GTVQFHD",
    "series": "Aura Series",
    "category": "Google TVs",
    "screenSize": 43,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Quantum Dot QLED (90% Color Gamut)",
    "refreshRate": "60Hz Dynamic Smoothing",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "1.5 GB",
    "rom": "8 GB",
    "processor": "Quad-Core Cortex-A55 Graphics Engine",
    "audioOutput": "30W Dolby Audio",
    "soundTechnology": "Dolby Audio, Clear Voice",
    "speakerSystem": "2.0 Channel Box Speakers",
    "mrp": 44990,
    "sellingPrice": 26990,
    "discountPercent": 40,
    "emiStarting": 2250,
    "stockCount": 75,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 112,
    "badge": "Best Seller 43\"",
    "heroHighlight": "Compact Luxury – Full 4K QLED Palette, Google Voice Control & 30W Sound",
    "images": {
      "primary": "/images/televisions/dt-43gtvqfhd.webp",
      "front": "/images/televisions/dt-43gtvqfhd.webp",
      "lifestyle": "/images/televisions/dt-43gtvqfhd-lifestyle.webp",
      "side": "/images/televisions/dt-tv-side-profile.webp",
      "back": "/images/televisions/dt-tv-ports-panel.webp",
      "brochure": "/images/brochures/dt-43gtvqfhd-brochure.webp"
    },
    "keyHighlights": [
      "43-inch 4K Ultra HD QLED Vivid Matrix",
      "Google TV with Voice Remote & Assistant",
      "30W Box Acoustic Chambers with Dolby Digital",
      "Dual Band Wi-Fi & Bluetooth 5.0",
      "Chromecast & Miracast Streaming"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 43GTVQFHD",
        "Screen Size": "43 Inch (108 cm)",
        "Resolution": "3840 x 2160 Pixels (4K)",
        "Series": "Aura Standard"
      },
      "display": {
        "Panel": "QLED Wide Gamut",
        "HDR": "HDR10+"
      },
      "sound": {
        "Output": "30W",
        "Tech": "Dolby Audio"
      },
      "warranty": {
        "Warranty": "2 Years Home Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000005",
    "name": "DT 43-inch Full HD Smart LED TV",
    "slug": "dt-43-inch-smart-led-tv-43512",
    "modelNumber": "DT 43512",
    "series": "Aura Smart Series",
    "category": "Smart LED TVs",
    "screenSize": 43,
    "resolution": "1920 x 1080 (Full HD)",
    "displayTech": "BOE TFT-LCD Frameless Panel",
    "refreshRate": "60Hz",
    "operatingSystem": "Android 14 (Cloud TV UI)",
    "ram": "512 MB",
    "rom": "4 GB",
    "processor": "Quad-Core ARM Cortex-A53",
    "audioOutput": "24W Audio (2x12W Box Speakers)",
    "soundTechnology": "Stereo Surround Sound",
    "speakerSystem": "2.0 Channel",
    "mrp": 32990,
    "sellingPrice": 19490,
    "discountPercent": 41,
    "emiStarting": 1625,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.6,
    "reviewCount": 65,
    "badge": "Smart Value",
    "heroHighlight": "Full HD Clarity with A+ Grade Crystal Glass and Built-in Streaming Apps",
    "images": {
      "primary": "/images/televisions/dt-43512.webp",
      "front": "/images/televisions/dt-43512.webp",
      "lifestyle": "/images/televisions/dt-43512-lifestyle.webp",
      "side": "/images/televisions/dt-tv-side-profile.webp",
      "back": "/images/televisions/dt-tv-ports-panel.webp",
      "brochure": "/images/brochures/dt-43512-brochure.webp"
    },
    "keyHighlights": [
      "1080p Full HD Vivid IPS Grade Display",
      "Built-in YouTube, Prime Video & Netflix Apps",
      "Screen Casting from iOS and Android Smartphones",
      "24W High-Bass Box Speakers",
      "2 HDMI and 2 USB Ports for Seamless Media"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 43512",
        "Screen Size": "43 Inch (108 cm)",
        "Resolution": "1920 x 1080 (FHD)",
        "Series": "Aura Value Series"
      },
      "sound": {
        "Output": "24W Stereo"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000006",
    "name": "DT 32-inch HD Ready Smart LED TV",
    "slug": "dt-32-inch-smart-led-tv-32512",
    "modelNumber": "DT 32512",
    "series": "Aura Smart Series",
    "category": "Smart LED TVs",
    "screenSize": 32,
    "resolution": "1366 x 768 (HD Ready)",
    "displayTech": "A+ Grade HD Panel",
    "refreshRate": "60Hz",
    "operatingSystem": "Android 14 (GAYA UI)",
    "ram": "512 MB",
    "rom": "4 GB",
    "processor": "Quad-Core A53 @ 1GHz Processor",
    "audioOutput": "16W Audio (2x8W Stereo)",
    "soundTechnology": "Spatial Stereo",
    "speakerSystem": "2.0 Channel",
    "mrp": 19990,
    "sellingPrice": 11490,
    "discountPercent": 43,
    "emiStarting": 960,
    "stockCount": 85,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.6,
    "reviewCount": 140,
    "badge": "Budget Master",
    "heroHighlight": "Ideal for Bedrooms & Guest Suites – High-Definition Entertainment with Powerful Sound",
    "images": {
      "primary": "/images/televisions/dt-32512.webp",
      "front": "/images/televisions/dt-32512.webp",
      "lifestyle": "/images/televisions/dt-32512-lifestyle.webp",
      "side": "/images/televisions/dt-tv-side-profile.webp",
      "back": "/images/televisions/dt-tv-ports-panel.webp",
      "brochure": "/images/brochures/dt-32512-brochure.webp"
    },
    "keyHighlights": [
      "Compact 32-inch High-Definition Panel with Wide Viewing Angle",
      "Smart App Suite with YouTube, Hotstar & Prime Pre-installed",
      "Wireless Screen Mirroring from Mobile",
      "20W Clear Dialog Audio System",
      "Energy Efficient BEE Certified Design"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 32512",
        "Screen Size": "32 Inch (80 cm)",
        "Resolution": "1366 x 768 (HD Ready)",
        "Series": "Aura Compact Series"
      },
      "sound": {
        "Output": "20W Stereo"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000010",
    "name": "DT 24-inch Smart HD Ready LED TV",
    "slug": "dt-24-inch-smart-hd-led-tv-24512",
    "modelNumber": "DT 24512",
    "series": "Aura Compact Series",
    "category": "Smart LED TVs",
    "screenSize": 24,
    "resolution": "1366 x 768 (HD Ready)",
    "displayTech": "A+ Grade Vivid LED",
    "refreshRate": "60Hz",
    "operatingSystem": "Aura Cloud Smart OS",
    "ram": "1 GB",
    "rom": "4 GB",
    "processor": "High-Efficiency Dual-Core Core",
    "audioOutput": "16W Box Speaker Sound",
    "soundTechnology": "Spatial Stereo",
    "speakerSystem": "2.0 Channel",
    "mrp": 14990,
    "sellingPrice": 7990,
    "discountPercent": 47,
    "emiStarting": 680,
    "stockCount": 60,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.5,
    "reviewCount": 94,
    "badge": "Under 10K",
    "heroHighlight": "Ultra-Compact & Energy Efficient – Ideal for Kitchens, Bedrooms & Compact Workstations",
    "images": {
      "primary": "/images/televisions/dt-24512.webp",
      "front": "/images/televisions/dt-24512.webp",
      "lifestyle": "/images/televisions/dt-24512-lifestyle.webp",
      "side": "/images/hero-banner.jpg",
      "back": "/images/televisions/dt-24512-lifestyle.webp"
    },
    "keyHighlights": [
      "Compact 24-inch High-Definition Panel with 178° Viewing Angle",
      "Smart App Suite with YouTube pre-installed",
      "Built-in USB Media Player for Photos & Movies",
      "16W Clear Dialog Box Audio System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 24512",
        "Screen Size": "24 Inch (60 cm)",
        "Resolution": "1366 x 768",
        "Series": "Aura Compact"
      },
      "sound": {
        "Output": "16W Box Speakers"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000011",
    "name": "DT 50-inch 4K Ultra HD Google QLED TV",
    "slug": "dt-50-inch-4k-uhd-google-qled-tv-50qgt4k",
    "modelNumber": "DT 50QGT4K",
    "series": "Aura Cinema Series",
    "category": "QLED TVs",
    "screenSize": 50,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Quantum Dot QLED",
    "refreshRate": "60Hz MEMC",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "2 GB",
    "rom": "16 GB",
    "processor": "Aura Vision Quad-Core AI Engine",
    "audioOutput": "40W Dolby Atmos Sound System",
    "soundTechnology": "Dolby Atmos, DTS Virtual:X",
    "speakerSystem": "2.0 Channel Box Speakers",
    "mrp": 54990,
    "sellingPrice": 34990,
    "discountPercent": 36,
    "emiStarting": 2980,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 88,
    "badge": "Popular Size",
    "heroHighlight": "The Sweet Spot for Indian Living Rooms – 50-Inch Quantum Dot Precision with 40W Dolby Atmos",
    "images": {
      "primary": "/images/televisions/dt-50qgt4k.webp",
      "front": "/images/televisions/dt-50qgt4k.webp",
      "lifestyle": "/images/televisions/dt-50qgt4k-lifestyle.webp",
      "side": "/images/hero-banner.jpg",
      "back": "/images/televisions/dt-50qgt4k-lifestyle.webp"
    },
    "keyHighlights": [
      "Quantum Dot Color Engine with 1.07 Billion Colors",
      "Dolby Vision & Dolby Atmos Studio Audio",
      "Google TV 5.0 with Hands-Free Google Assistant",
      "Dual-Band Wi-Fi 5GHz & Bluetooth 5.2"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 50QGT4K",
        "Screen Size": "50 Inch (127 cm)",
        "Resolution": "3840 x 2160",
        "Series": "Aura Cinema"
      },
      "sound": {
        "Output": "40W Dolby Atmos"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000012",
    "name": "DT 75-inch Grand Cinema 4K Google QLED TV",
    "slug": "dt-75-inch-grand-cinema-google-qled-tv-75qgt4k",
    "modelNumber": "DT 75QGT4K",
    "series": "Aura Luxury Flagship",
    "category": "QLED TVs",
    "screenSize": 75,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Quantum Dot QLED",
    "refreshRate": "120Hz DLG / MEMC Pro",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "2 GB",
    "rom": "32 GB",
    "processor": "Aura Vision Quad-Core AI Engine 64-bit",
    "audioOutput": "70W Integrated Soundbar Array",
    "soundTechnology": "Dolby Atmos, DTS:X",
    "speakerSystem": "2.2 Channel with Subwoofer",
    "mrp": 149990,
    "sellingPrice": 89990,
    "discountPercent": 40,
    "emiStarting": 7490,
    "stockCount": 20,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 42,
    "badge": "Grand Cinema",
    "heroHighlight": "Colossal 75-inch Luxury Showcase with 70W Built-in Subwoofer Soundbar & 120Hz MEMC",
    "images": {
      "primary": "/images/televisions/dt-75qgt4k.webp",
      "front": "/images/televisions/dt-75qgt4k.webp",
      "lifestyle": "/images/televisions/dt-75qgt4k-lifestyle.webp",
      "side": "/images/hero-banner.jpg",
      "back": "/images/televisions/dt-75qgt4k-lifestyle.webp"
    },
    "keyHighlights": [
      "Grand 75-inch Metal Alloy Borderless Screen",
      "Quantum Dot Matrix with 95% DCI-P3 Color Gamut",
      "70W Soundbar System with Dual Subwoofers",
      "HDMI 2.1 eARC with ALLM Gaming Support"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 75QGT4K",
        "Screen Size": "75 Inch (190 cm)",
        "Resolution": "3840 x 2160",
        "Series": "Grand Cinema"
      },
      "sound": {
        "Output": "70W 2.2 Channel Dolby Atmos"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000013",
    "name": "DT 86-inch Master Cinema 4K Google QLED TV",
    "slug": "dt-86-inch-master-cinema-google-qled-tv-86qgt4k",
    "modelNumber": "DT 86QGT4K",
    "series": "Aura Luxury Flagship",
    "category": "QLED TVs",
    "screenSize": 86,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Quantum Dot QLED",
    "refreshRate": "120Hz Native VRR",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "3 GB",
    "rom": "64 GB",
    "processor": "Aura Vision Ultra AI Hexa-Core Engine",
    "audioOutput": "80W 4.2 Channel Acoustic Soundbar",
    "soundTechnology": "Dolby Atmos, DTS Virtual:X",
    "speakerSystem": "4.2 Channel Quad Subwoofer Array",
    "mrp": 219990,
    "sellingPrice": 139990,
    "discountPercent": 36,
    "emiStarting": 11650,
    "stockCount": 12,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 5,
    "reviewCount": 29,
    "badge": "Master Cinema",
    "heroHighlight": "Colossal 86-inch Exhibition Screen for Luxury Penthouse Lounges and Private Screening Rooms",
    "images": {
      "primary": "/images/televisions/dt-86qgt4k.webp",
      "front": "/images/televisions/dt-86qgt4k.webp",
      "lifestyle": "/images/televisions/dt-86qgt4k-lifestyle.webp",
      "side": "/images/hero-banner.jpg",
      "back": "/images/televisions/dt-86qgt4k-lifestyle.webp"
    },
    "keyHighlights": [
      "Massive 86-inch Aviation Aluminum Unibody Architecture",
      "80W 4.2 Channel Immersive Studio Acoustic Array",
      "Native 120Hz VRR & ALLM for Next-Gen Gaming",
      "3GB RAM + 64GB Storage with Far-Field Voice"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 86QGT4K",
        "Screen Size": "86 Inch (218 cm)",
        "Resolution": "3840 x 2160",
        "Series": "Master Cinema"
      },
      "sound": {
        "Output": "80W 4.2 Channel Dolby Atmos"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000014",
    "name": "DT 100-inch Colossus 4K Google QLED TV",
    "slug": "dt-100-inch-colossus-google-qled-tv-100qgt4k",
    "modelNumber": "DT 100QGT4K",
    "series": "Aura Luxury Flagship",
    "category": "QLED TVs",
    "screenSize": 100,
    "resolution": "3840 x 2160 (4K Ultra HD)",
    "displayTech": "Quantum Dot QLED",
    "refreshRate": "144Hz Native VRR",
    "operatingSystem": "Google TV 5.0 (Android 14)",
    "ram": "4 GB",
    "rom": "64 GB",
    "processor": "Aura Vision Colossus AI Engine",
    "audioOutput": "100W Integrated Acoustic Stage",
    "soundTechnology": "Dolby Atmos, IMAX Enhanced, DTS:X",
    "speakerSystem": "4.2 Channel Stage Array",
    "mrp": 349990,
    "sellingPrice": 229990,
    "discountPercent": 34,
    "emiStarting": 19150,
    "stockCount": 8,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 5,
    "reviewCount": 16,
    "badge": "Colossus 100\"",
    "heroHighlight": "The Pinnacle of Private Cinema – 100-inch Quantum Dot Stage with 100W Studio Acoustics",
    "images": {
      "primary": "/images/televisions/dt-100qgt4k.webp",
      "front": "/images/televisions/dt-100qgt4k.webp",
      "lifestyle": "/images/televisions/dt-100qgt4k-lifestyle.webp",
      "side": "/images/hero-banner.jpg",
      "back": "/images/televisions/dt-100qgt4k-lifestyle.webp"
    },
    "keyHighlights": [
      "Immense 100-inch Commercial Grade QLED Panel",
      "144Hz Game Master Pro with AMD FreeSync Premium",
      "100W Integrated Dolby Atmos Stage Array",
      "White-Glove Delivery and Custom Architectural Installation"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT 100QGT4K",
        "Screen Size": "100 Inch (254 cm)",
        "Resolution": "3840 x 2160",
        "Series": "Colossus"
      },
      "sound": {
        "Output": "100W 4.2 Channel IMAX Enhanced"
      },
      "warranty": {
        "Warranty": "3 Years Comprehensive Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000020",
    "name": "DT AuraWash 7.5 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-7-5-kg-fully-automatic-dtwmfa75",
    "modelNumber": "DT WM-FA75",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 7.5,
    "mrp": 21990,
    "sellingPrice": 13990,
    "discountPercent": 36,
    "emiStarting": 1166,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 65,
    "badge": "Under 15K",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 7.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa75.webp",
      "front": "/images/washing-machines/dt-wm-fa75.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/wm-fully-automatic.jpg",
      "back": "/images/wm-fully-automatic.jpg"
    },
    "keyHighlights": [
      "High-Capacity 7.5 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA75",
        "Capacity": "7.5 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000021",
    "name": "DT AuraWash 8 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-8-kg-fully-automatic-dtwmfa80",
    "modelNumber": "DT WM-FA80",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 8,
    "mrp": 23990,
    "sellingPrice": 15490,
    "discountPercent": 35,
    "emiStarting": 1291,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 72,
    "badge": "Top Value",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 8 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa80.webp",
      "front": "/images/washing-machines/dt-wm-fa80.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/wm-fully-automatic.jpg",
      "back": "/images/wm-fully-automatic.jpg"
    },
    "keyHighlights": [
      "High-Capacity 8 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA80",
        "Capacity": "8 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000022",
    "name": "DT AuraWash 8.5 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-8-5-kg-fully-automatic-dtwmfa85",
    "modelNumber": "DT WM-FA85",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 8.5,
    "mrp": 26990,
    "sellingPrice": 17490,
    "discountPercent": 35,
    "emiStarting": 1458,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 79,
    "badge": "Inverter Drive",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 8.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa85.webp",
      "front": "/images/washing-machines/dt-wm-fa85.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/wm-fully-automatic.jpg",
      "back": "/images/wm-fully-automatic.jpg"
    },
    "keyHighlights": [
      "High-Capacity 8.5 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA85",
        "Capacity": "8.5 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000023",
    "name": "DT AuraWash 9 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-9-kg-fully-automatic-dtwmfa90",
    "modelNumber": "DT WM-FA90",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 9,
    "mrp": 34990,
    "sellingPrice": 22990,
    "discountPercent": 34,
    "emiStarting": 1916,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 86,
    "badge": "Under 25K",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 9 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa90.webp",
      "front": "/images/washing-machines/dt-wm-fa90.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/carousel-washing-machine.jpg",
      "back": "/images/carousel-washing-machine.jpg"
    },
    "keyHighlights": [
      "High-Capacity 9 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA90",
        "Capacity": "9 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000024",
    "name": "DT AuraWash 10 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-10-kg-fully-automatic-dtwmfa100",
    "modelNumber": "DT WM-FA100",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 10,
    "mrp": 37990,
    "sellingPrice": 24990,
    "discountPercent": 34,
    "emiStarting": 2083,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 93,
    "badge": "Direct Drive",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 10 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa100.webp",
      "front": "/images/washing-machines/dt-wm-fa100.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/carousel-washing-machine.jpg",
      "back": "/images/carousel-washing-machine.jpg"
    },
    "keyHighlights": [
      "High-Capacity 10 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA100",
        "Capacity": "10 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000025",
    "name": "DT AuraWash 10.5 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-10-5-kg-fully-automatic-dtwmfa105",
    "modelNumber": "DT WM-FA105",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 10.5,
    "mrp": 41990,
    "sellingPrice": 27990,
    "discountPercent": 33,
    "emiStarting": 2333,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 100,
    "badge": "Steam Hygiene",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 10.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa105.webp",
      "front": "/images/washing-machines/dt-wm-fa105.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/carousel-washing-machine.jpg",
      "back": "/images/carousel-washing-machine.jpg"
    },
    "keyHighlights": [
      "High-Capacity 10.5 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA105",
        "Capacity": "10.5 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000026",
    "name": "DT AuraWash 12 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-12-kg-fully-automatic-dtwmfa120",
    "modelNumber": "DT WM-FA120",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 12,
    "mrp": 48990,
    "sellingPrice": 32990,
    "discountPercent": 33,
    "emiStarting": 2749,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 107,
    "badge": "Commercial Load",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 12 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa120.webp",
      "front": "/images/washing-machines/dt-wm-fa120.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/carousel-washing-machine.jpg",
      "back": "/images/carousel-washing-machine.jpg"
    },
    "keyHighlights": [
      "High-Capacity 12 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA120",
        "Capacity": "12 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000027",
    "name": "DT AuraWash 12.5 KG Fully Automatic Inverter Washing Machine",
    "slug": "dt-aurawash-12-5-kg-fully-automatic-dtwmfa125",
    "modelNumber": "DT WM-FA125",
    "series": "AuraWash Series",
    "category": "Washing",
    "type": "fully-automatic",
    "capacity": 12.5,
    "mrp": 52990,
    "sellingPrice": 35990,
    "discountPercent": 32,
    "emiStarting": 2999,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 114,
    "badge": "Flagship Care",
    "heroHighlight": "Smart AI Inverter Fabric Care with 99.9% Allergy Steam Sanitization and Whisper-Quiet Direct Drive in 12.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-fa125.webp",
      "front": "/images/washing-machines/dt-wm-fa125.webp",
      "lifestyle": "/images/carousel-washing-machine.jpg",
      "side": "/images/carousel-washing-machine.jpg",
      "back": "/images/carousel-washing-machine.jpg"
    },
    "keyHighlights": [
      "High-Capacity 12.5 KG Honeycomb Stainless Steel Drum",
      "Direct Drive Digital Inverter Motor with 10-Year Warranty",
      "Deep Steam Allergy Care eliminates 99.9% bacteria",
      "Smart Diagnosis & Auto Tub Clean System"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-FA125",
        "Capacity": "12.5 KG",
        "Type": "Fully Automatic Inverter",
        "Series": "AuraWash"
      },
      "motor": {
        "Motor Type": "Digital Inverter Direct Drive",
        "RPM": "1400 RPM High-Speed Spin"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 10 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000030",
    "name": "DT HydroSpin 7.5 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-7-5-kg-semi-automatic-dtwmsa75",
    "modelNumber": "DT WM-SA75",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 7.5,
    "mrp": 13990,
    "sellingPrice": 8990,
    "discountPercent": 36,
    "emiStarting": 749,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 45,
    "badge": "Under 10K",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 7.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa75.webp",
      "front": "/images/washing-machines/dt-wm-sa75.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 7.5 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA75",
        "Capacity": "7.5 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000031",
    "name": "DT HydroSpin 8 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-8-kg-semi-automatic-dtwmsa80",
    "modelNumber": "DT WM-SA80",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 8,
    "mrp": 15490,
    "sellingPrice": 9990,
    "discountPercent": 36,
    "emiStarting": 833,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 50,
    "badge": "Best Value",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 8 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa80.webp",
      "front": "/images/washing-machines/dt-wm-sa80.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 8 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA80",
        "Capacity": "8 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000032",
    "name": "DT HydroSpin 8.5 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-8-5-kg-semi-automatic-dtwmsa85",
    "modelNumber": "DT WM-SA85",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 8.5,
    "mrp": 17490,
    "sellingPrice": 11490,
    "discountPercent": 34,
    "emiStarting": 958,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 55,
    "badge": "Toughened Glass",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 8.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa85.webp",
      "front": "/images/washing-machines/dt-wm-sa85.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 8.5 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA85",
        "Capacity": "8.5 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000033",
    "name": "DT HydroSpin 9 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-9-kg-semi-automatic-dtwmsa90",
    "modelNumber": "DT WM-SA90",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 9,
    "mrp": 18990,
    "sellingPrice": 12490,
    "discountPercent": 34,
    "emiStarting": 1041,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 60,
    "badge": "Heavy Duty",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 9 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa90.webp",
      "front": "/images/washing-machines/dt-wm-sa90.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 9 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA90",
        "Capacity": "9 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000034",
    "name": "DT HydroSpin 10 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-10-kg-semi-automatic-dtwmsa100",
    "modelNumber": "DT WM-SA100",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 10,
    "mrp": 20990,
    "sellingPrice": 13990,
    "discountPercent": 33,
    "emiStarting": 1166,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 65,
    "badge": "Turbo Dry",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 10 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa100.webp",
      "front": "/images/washing-machines/dt-wm-sa100.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 10 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA100",
        "Capacity": "10 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000035",
    "name": "DT HydroSpin 10.5 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-10-5-kg-semi-automatic-dtwmsa105",
    "modelNumber": "DT WM-SA105",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 10.5,
    "mrp": 22490,
    "sellingPrice": 14990,
    "discountPercent": 33,
    "emiStarting": 1249,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 70,
    "badge": "Jumbo Tub",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 10.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa105.webp",
      "front": "/images/washing-machines/dt-wm-sa105.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 10.5 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA105",
        "Capacity": "10.5 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000036",
    "name": "DT HydroSpin 12 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-12-kg-semi-automatic-dtwmsa120",
    "modelNumber": "DT WM-SA120",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 12,
    "mrp": 24990,
    "sellingPrice": 16990,
    "discountPercent": 32,
    "emiStarting": 1416,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 75,
    "badge": "Mega Load",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 12 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa120.webp",
      "front": "/images/washing-machines/dt-wm-sa120.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 12 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA120",
        "Capacity": "12 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000037",
    "name": "DT HydroSpin 12.5 KG Semi Automatic Twin Tub Washing Machine",
    "slug": "dt-hydrospin-12-5-kg-semi-automatic-dtwmsa125",
    "modelNumber": "DT WM-SA125",
    "series": "HydroSpin Series",
    "category": "Washing",
    "type": "semi-automatic",
    "capacity": 12.5,
    "mrp": 26990,
    "sellingPrice": 18490,
    "discountPercent": 31,
    "emiStarting": 1541,
    "stockCount": 50,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 80,
    "badge": "Commercial Grade",
    "heroHighlight": "Powerful Double-Waterfall Scrubbing with Super Dry Air Jet Technology and Rust-Free Body in 12.5 KG",
    "images": {
      "primary": "/images/washing-machines/dt-wm-sa125.webp",
      "front": "/images/washing-machines/dt-wm-sa125.webp",
      "lifestyle": "/images/wm-semi-automatic.jpg",
      "side": "/images/wm-semi-automatic.jpg",
      "back": "/images/wm-semi-automatic.jpg"
    },
    "keyHighlights": [
      "Large 12.5 KG Wash & Spin Twin Tub Architecture",
      "High-Torque Powerful Pulsator with Active Soak",
      "Toughened Tinted Glass Soft-Close Lids",
      "100% Rust-Proof High-Grade Polymer Unibody"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT WM-SA125",
        "Capacity": "12.5 KG",
        "Type": "Semi Automatic Twin Tub",
        "Series": "HydroSpin"
      },
      "wash": {
        "Pulsator": "Roller Jet Pulsator",
        "Spin Speed": "1350 RPM Air Turbo"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive + 5 Years Motor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000040",
    "name": "DT ChillBox 48L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-48-liter-dtrfmb48",
    "modelNumber": "DT RF-MB48",
    "series": "ChillBox Series",
    "category": "Refrigerator",
    "capacity": 48,
    "mrp": 12990,
    "sellingPrice": 7990,
    "discountPercent": 38,
    "emiStarting": 666,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 50,
    "badge": "Mini Bar",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 48L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-mb48.webp",
      "front": "/images/refrigerators/dt-rf-mb48.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-compact-minibar.jpg",
      "back": "/images/rf-compact-minibar.jpg"
    },
    "keyHighlights": [
      "Optimal 48 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-MB48",
        "Capacity": "48 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000041",
    "name": "DT ChillBox 50L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-50-liter-dtrfmb50",
    "modelNumber": "DT RF-MB50",
    "series": "ChillBox Series",
    "category": "Refrigerator",
    "capacity": 50,
    "mrp": 13490,
    "sellingPrice": 8490,
    "discountPercent": 37,
    "emiStarting": 708,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 56,
    "badge": "Beverage Chill",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 50L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-mb50.webp",
      "front": "/images/refrigerators/dt-rf-mb50.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-compact-minibar.jpg",
      "back": "/images/rf-compact-minibar.jpg"
    },
    "keyHighlights": [
      "Optimal 50 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-MB50",
        "Capacity": "50 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000042",
    "name": "DT ChillBox 92L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-92-liter-dtrfcd92",
    "modelNumber": "DT RF-CD92",
    "series": "ChillBox Series",
    "category": "Refrigerator",
    "capacity": 92,
    "mrp": 15990,
    "sellingPrice": 10490,
    "discountPercent": 34,
    "emiStarting": 874,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 62,
    "badge": "Under 15K",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 92L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-cd92.webp",
      "front": "/images/refrigerators/dt-rf-cd92.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-compact-minibar.jpg",
      "back": "/images/rf-compact-minibar.jpg"
    },
    "keyHighlights": [
      "Optimal 92 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-CD92",
        "Capacity": "92 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000043",
    "name": "DT ChillBox 100L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-100-liter-dtrfdc100",
    "modelNumber": "DT RF-DC100",
    "series": "ChillBox Series",
    "category": "Refrigerator",
    "capacity": 100,
    "mrp": 17490,
    "sellingPrice": 11490,
    "discountPercent": 34,
    "emiStarting": 958,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 68,
    "badge": "Direct Cool",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 100L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-dc100.webp",
      "front": "/images/refrigerators/dt-rf-dc100.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-compact-minibar.jpg",
      "back": "/images/rf-compact-minibar.jpg"
    },
    "keyHighlights": [
      "Optimal 100 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-DC100",
        "Capacity": "100 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000044",
    "name": "DT CoolMaster 165L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-165-liter-dtrfdc165",
    "modelNumber": "DT RF-DC165",
    "series": "CoolMaster Series",
    "category": "Refrigerator",
    "capacity": 165,
    "mrp": 19490,
    "sellingPrice": 12990,
    "discountPercent": 33,
    "emiStarting": 1083,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 74,
    "badge": "Direct Cool",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 165L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-dc165.webp",
      "front": "/images/refrigerators/dt-rf-dc165.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-single-door.jpg",
      "back": "/images/rf-single-door.jpg"
    },
    "keyHighlights": [
      "Optimal 165 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-DC165",
        "Capacity": "165 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000045",
    "name": "DT CoolMaster 170L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-170-liter-dtrfdc170",
    "modelNumber": "DT RF-DC170",
    "series": "CoolMaster Series",
    "category": "Refrigerator",
    "capacity": 170,
    "mrp": 19990,
    "sellingPrice": 13490,
    "discountPercent": 33,
    "emiStarting": 1124,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 80,
    "badge": "Fast Ice",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 170L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-dc170.webp",
      "front": "/images/refrigerators/dt-rf-dc170.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-single-door.jpg",
      "back": "/images/rf-single-door.jpg"
    },
    "keyHighlights": [
      "Optimal 170 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-DC170",
        "Capacity": "170 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000046",
    "name": "DT CoolMaster 180L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-180-liter-dtrfdc180",
    "modelNumber": "DT RF-DC180",
    "series": "CoolMaster Series",
    "category": "Refrigerator",
    "capacity": 180,
    "mrp": 20990,
    "sellingPrice": 13990,
    "discountPercent": 33,
    "emiStarting": 1166,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 86,
    "badge": "5-Star",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 180L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-dc180.webp",
      "front": "/images/refrigerators/dt-rf-dc180.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-single-door.jpg",
      "back": "/images/rf-single-door.jpg"
    },
    "keyHighlights": [
      "Optimal 180 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-DC180",
        "Capacity": "180 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000047",
    "name": "DT CoolMaster 188L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-188-liter-dtrfdc188",
    "modelNumber": "DT RF-DC188",
    "series": "CoolMaster Series",
    "category": "Refrigerator",
    "capacity": 188,
    "mrp": 21990,
    "sellingPrice": 14490,
    "discountPercent": 34,
    "emiStarting": 1208,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 92,
    "badge": "Crown Door",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 188L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-dc188.webp",
      "front": "/images/refrigerators/dt-rf-dc188.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-single-door.jpg",
      "back": "/images/rf-single-door.jpg"
    },
    "keyHighlights": [
      "Optimal 188 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-DC188",
        "Capacity": "188 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000048",
    "name": "DT CoolMaster 190L Direct Cool Single Door Refrigerator",
    "slug": "dt-refrigerator-190-liter-dtrfdc190",
    "modelNumber": "DT RF-DC190",
    "series": "CoolMaster Series",
    "category": "Refrigerator",
    "capacity": 190,
    "mrp": 22490,
    "sellingPrice": 14990,
    "discountPercent": 33,
    "emiStarting": 1249,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 98,
    "badge": "Top Choice",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 190L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-dc190.webp",
      "front": "/images/refrigerators/dt-rf-dc190.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-single-door.jpg",
      "back": "/images/rf-single-door.jpg"
    },
    "keyHighlights": [
      "Optimal 190 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-DC190",
        "Capacity": "190 Litres",
        "Defrosting": "Direct Cool Quick Chill",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000049",
    "name": "DT FrostGuard 215L Frost-Free Double Door Refrigerator",
    "slug": "dt-refrigerator-215-liter-dtrfff215",
    "modelNumber": "DT RF-FF215",
    "series": "FrostGuard Luxury",
    "category": "Refrigerator",
    "capacity": 215,
    "mrp": 29990,
    "sellingPrice": 19990,
    "discountPercent": 33,
    "emiStarting": 1666,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 104,
    "badge": "Frost Free",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 215L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-ff215.webp",
      "front": "/images/refrigerators/dt-rf-ff215.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/rf-french-door.jpg",
      "back": "/images/rf-french-door.jpg"
    },
    "keyHighlights": [
      "Optimal 215 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-FF215",
        "Capacity": "215 Litres",
        "Defrosting": "Frost Free Auto-Defrost",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e00000000000004a",
    "name": "DT FrostGuard 230L Frost-Free Double Door Refrigerator",
    "slug": "dt-refrigerator-230-liter-dtrfff230",
    "modelNumber": "DT RF-FF230",
    "series": "FrostGuard Luxury",
    "category": "Refrigerator",
    "capacity": 230,
    "mrp": 34990,
    "sellingPrice": 22990,
    "discountPercent": 34,
    "emiStarting": 1916,
    "stockCount": 35,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 110,
    "badge": "Convertible 10-in-1",
    "heroHighlight": "Digital Inverter Freshness with Multi-Air Flow Cooling, Toughened Glass Shelves and Antibacterial Gasket in 230L",
    "images": {
      "primary": "/images/refrigerators/dt-rf-ff230.webp",
      "front": "/images/refrigerators/dt-rf-ff230.webp",
      "lifestyle": "/images/carousel-refrigerator.jpg",
      "side": "/images/carousel-refrigerator.jpg",
      "back": "/images/carousel-refrigerator.jpg"
    },
    "keyHighlights": [
      "Optimal 230 Liter Usable Storage with Deep Door Bins",
      "Digital Inverter Compressor with Silent Operation",
      "Toughened Glass Shelves capable of holding up to 175 kg",
      "Anti-Bacterial Removable Gasket & Large Vegetable Crisper"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT RF-FF230",
        "Capacity": "230 Litres",
        "Defrosting": "Frost Free Auto-Defrost",
        "Series": "Aura Cooling"
      },
      "energy": {
        "Compressor": "Smart Inverter Compressor",
        "Refrigerant": "Eco-Friendly R600a"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 10 Years Compressor Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000050",
    "name": "DT Aura SoundMax 120W Dolby Digital Bluetooth Soundbar",
    "slug": "dt-aura-soundmax-120w-dolby-bluetooth-soundbar-sb120w",
    "modelNumber": "DT SB-120W",
    "series": "SoundMax Series",
    "category": "Audio",
    "type": "soundbar",
    "audioOutput": "120W RMS Studio Audio",
    "mrp": 8990,
    "sellingPrice": 3990,
    "discountPercent": 55,
    "emiStarting": 340,
    "stockCount": 80,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.6,
    "reviewCount": 112,
    "badge": "Under 5K",
    "heroHighlight": "Cinematic TV Sound Upgrade – 120W Dolby Digital Soundbar with Bluetooth 5.3 & HDMI ARC",
    "images": {
      "primary": "/images/soundbars/dt-sb-120w.webp",
      "front": "/images/soundbars/dt-sb-120w.webp",
      "lifestyle": "/images/carousel-soundbar.jpg",
      "side": "/images/audio-soundbar.jpg",
      "back": "/images/audio-soundbar.jpg"
    },
    "keyHighlights": [
      "120W RMS Peak Output with Dual Full-Range Drivers",
      "Dolby Digital Audio Processing & 3 Equalizer Modes",
      "HDMI ARC, Optical, USB & AUX Multi-Connectivity",
      "Sleek Metallic Micro-Mesh Grille with Remote Control"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT SB-120W",
        "Output": "120W RMS",
        "Type": "Dolby Soundbar",
        "Series": "SoundMax"
      },
      "sound": {
        "Channels": "2.0 Channel",
        "Bluetooth": "v5.3 Low Latency"
      },
      "warranty": {
        "Warranty": "1 Year Replacement Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000051",
    "name": "DT Aura SoundMax 240W 2.1 Ch Wireless Subwoofer Soundbar",
    "slug": "dt-aura-soundmax-240w-wireless-subwoofer-soundbar-sb240w",
    "modelNumber": "DT SB-240W",
    "series": "SoundMax Series",
    "category": "Audio",
    "type": "soundbar",
    "audioOutput": "240W RMS Thunder Bass",
    "mrp": 16990,
    "sellingPrice": 7990,
    "discountPercent": 52,
    "emiStarting": 680,
    "stockCount": 65,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 95,
    "badge": "Wireless Sub",
    "heroHighlight": "Earth-Shaking Bass – 240W Spatial Audio with 6.5-Inch Wireless Down-Firing Subwoofer",
    "images": {
      "primary": "/images/soundbars/dt-sb-240w.webp",
      "front": "/images/soundbars/dt-sb-240w.webp",
      "lifestyle": "/images/carousel-soundbar.jpg",
      "side": "/images/carousel-soundbar.jpg",
      "back": "/images/carousel-soundbar.jpg"
    },
    "keyHighlights": [
      "240W Peak RMS Power with Dedicated Wireless Subwoofer",
      "Dolby Digital Plus & 3D Spatial Surround Sound",
      "HDMI eARC with High-Bitrate Pass-Through",
      "Luxury Brushed Metal Body with Ambient LED Display"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT SB-240W",
        "Output": "240W RMS",
        "Type": "2.1 Ch Wireless Sub",
        "Series": "SoundMax"
      },
      "sound": {
        "Subwoofer": "6.5 Inch Wireless Active Subwoofer",
        "HDMI": "HDMI eARC"
      },
      "warranty": {
        "Warranty": "1 Year Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000052",
    "name": "DT Aura SoundMax 500W 5.1 Dolby Atmos Home Theatre Soundbar",
    "slug": "dt-aura-soundmax-500w-5-1-dolby-atmos-soundbar-sb500w",
    "modelNumber": "DT SB-500W",
    "series": "SoundMax Flagship",
    "category": "Audio",
    "type": "soundbar",
    "audioOutput": "500W RMS True 5.1 Surround",
    "mrp": 29990,
    "sellingPrice": 14990,
    "discountPercent": 50,
    "emiStarting": 1250,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 48,
    "badge": "5.1 Atmos",
    "heroHighlight": "True 5.1 Cinematic Surround with Rear Satellite Speakers & 500W Dolby Atmos Processing",
    "images": {
      "primary": "/images/soundbars/dt-sb-500w.webp",
      "front": "/images/soundbars/dt-sb-500w.webp",
      "lifestyle": "/images/carousel-soundbar.jpg",
      "side": "/images/audio-soundbar.jpg",
      "back": "/images/audio-soundbar.jpg"
    },
    "keyHighlights": [
      "500W Colossal Audio with Dedicated Rear Satellite Channels",
      "Dolby Atmos & DTS Virtual:X Spatial 3D Audio",
      "8-inch Heavy Impact Down-Firing Subwoofer",
      "Optical, HDMI eARC, Coaxial & Bluetooth 5.3"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT SB-500W",
        "Output": "500W RMS",
        "Type": "5.1 Surround Atmos",
        "Series": "SoundMax Flagship"
      },
      "sound": {
        "Audio Channels": "5.1 True Surround (Center, L/R, Dual Rear Satellites, Sub)"
      },
      "warranty": {
        "Warranty": "2 Years Comprehensive Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000053",
    "name": "DT Pulse 300W High-Bass Portable Party Speaker with Karaoke Mic",
    "slug": "dt-pulse-300w-portable-party-speaker-ps300",
    "modelNumber": "DT PS-300",
    "series": "Pulse Party Series",
    "category": "Audio",
    "type": "party-speaker",
    "audioOutput": "300W RMS Monster Bass",
    "mrp": 17990,
    "sellingPrice": 8990,
    "discountPercent": 50,
    "emiStarting": 750,
    "stockCount": 45,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 84,
    "badge": "Karaoke Mic",
    "heroHighlight": "Bring the Party Anywhere – 300W High-Bass Monster with Dual Wireless Karaoke Mics & Beat LEDs",
    "images": {
      "primary": "/images/speakers/dt-ps-300.webp",
      "front": "/images/speakers/dt-ps-300.webp",
      "lifestyle": "/images/audio-party-speaker.jpg",
      "side": "/images/audio-party-speaker.jpg",
      "back": "/images/audio-party-speaker.jpg"
    },
    "keyHighlights": [
      "300W High-Decibel Output with BassBoost Driver",
      "Dynamic Dual Circular RGB Flame Lighting",
      "Includes 2 Wireless UHF Metal Karaoke Microphones",
      "Built-in Rechargeable Battery with 8-Hour Playtime"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT PS-300",
        "Output": "300W RMS",
        "Type": "Party Speaker",
        "Series": "Pulse"
      },
      "battery": {
        "Battery Life": "Up to 8 Hours Playback",
        "Mic": "Dual Wireless UHF Included"
      },
      "warranty": {
        "Warranty": "1 Year Replacement Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000054",
    "name": "DT Pulse 500W RGB Monster Party Speaker with DJ Console",
    "slug": "dt-pulse-500w-rgb-monster-party-speaker-ps500",
    "modelNumber": "DT PS-500",
    "series": "Pulse Party Series",
    "category": "Audio",
    "type": "party-speaker",
    "audioOutput": "500W RMS Thunder Bass",
    "mrp": 27990,
    "sellingPrice": 16990,
    "discountPercent": 39,
    "emiStarting": 1410,
    "stockCount": 25,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 38,
    "badge": "500W DJ Beast",
    "heroHighlight": "Amphitheatre Grade Sound – 500W Peak RMS with Integrated DJ Top Mixing Console & Strobe Lights",
    "images": {
      "primary": "/images/speakers/dt-ps-500.webp",
      "front": "/images/speakers/dt-ps-500.webp",
      "lifestyle": "/images/audio-party-speaker.jpg",
      "side": "/images/audio-party-speaker.jpg",
      "back": "/images/audio-party-speaker.jpg"
    },
    "keyHighlights": [
      "500W RMS Peak Power with Dual 8-inch Subwoofers",
      "Top-Mounted DJ Mixer Pad with Scratch, Flanger & Horn FX",
      "Full-Panel Pulsating RGB Strobe Lighting",
      "Guitar Input, Dual Mic Input & Heavy Duty Wheels"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT PS-500",
        "Output": "500W RMS",
        "Type": "Commercial Party Speaker",
        "Series": "Pulse Monster"
      },
      "sound": {
        "Drivers": "Dual 8-inch Woofers + 2.5-inch Tweeters",
        "DJ Effects": "Built-in Mixer"
      },
      "warranty": {
        "Warranty": "1 Year Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000055",
    "name": "DT Resonance 160W Dual Floor-Standing Tower Speakers",
    "slug": "dt-resonance-160w-dual-tower-speakers-ts160",
    "modelNumber": "DT TS-160",
    "series": "Resonance Series",
    "category": "Audio",
    "type": "tower-speaker",
    "audioOutput": "160W RMS Audiophile Stereo",
    "mrp": 18990,
    "sellingPrice": 9490,
    "discountPercent": 50,
    "emiStarting": 790,
    "stockCount": 40,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 72,
    "badge": "Dual Tower",
    "heroHighlight": "Warm Acoustic Wood Finish – 160W Dual Floor-Standing Towers with Crisp Highs and Deep Lows",
    "images": {
      "primary": "/images/speakers/dt-ts-160.webp",
      "front": "/images/speakers/dt-ts-160.webp",
      "lifestyle": "/images/audio-tower-speaker.jpg",
      "side": "/images/audio-tower-speaker.jpg",
      "back": "/images/audio-tower-speaker.jpg"
    },
    "keyHighlights": [
      "160W Stereo Pair in High-Density Wooden Acoustic Enclosure",
      "3-Way Audio with Dedicated Tweeter, Midrange & Side Subwoofer",
      "Wireless Bluetooth 5.2, USB, SD Card, Optical & RCA",
      "Wireless Karaoke Mic Included"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT TS-160",
        "Output": "160W RMS",
        "Type": "Floor Tower Pair",
        "Series": "Resonance"
      },
      "sound": {
        "Configuration": "Pair (Left + Right Tower)",
        "Enclosure": "Solid Wood Acoustic Cabinet"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000056",
    "name": "DT Resonance 300W Audiophile Hi-Fi Wood Tower Speakers",
    "slug": "dt-resonance-300w-audiophile-hifi-tower-speakers-ts300",
    "modelNumber": "DT TS-300",
    "series": "Resonance Flagship",
    "category": "Audio",
    "type": "tower-speaker",
    "audioOutput": "300W RMS Studio Clarity",
    "mrp": 29990,
    "sellingPrice": 18990,
    "discountPercent": 37,
    "emiStarting": 1580,
    "stockCount": 20,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 5,
    "reviewCount": 31,
    "badge": "Hi-Fi Studio",
    "heroHighlight": "Audiophile Grade Hi-Fi Sound – 300W Dual Tower System with Gold-Plated Terminals and Silk Dome Tweeters",
    "images": {
      "primary": "/images/speakers/dt-ts-300.webp",
      "front": "/images/speakers/dt-ts-300.webp",
      "lifestyle": "/images/audio-tower-speaker.jpg",
      "side": "/images/audio-tower-speaker.jpg",
      "back": "/images/audio-tower-speaker.jpg"
    },
    "keyHighlights": [
      "300W Studio Master Clarity with 8-inch Side-Firing Woofers",
      "Real Walnut Wood Veneer Finish with Gold-Trim Cones",
      "HDMI ARC, Optical, Coaxial & High-Res Bluetooth Audio",
      "Dual Wireless UHF Karaoke Mics Included"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT TS-300",
        "Output": "300W RMS",
        "Type": "Hi-Fi Audiophile Tower",
        "Series": "Resonance Studio"
      },
      "sound": {
        "Frequency Response": "30Hz - 22,000Hz",
        "Tweeter": "Silk Dome Studio Tweeter"
      },
      "warranty": {
        "Warranty": "2 Years Home Service Warranty"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000060",
    "name": "DT Aura Arctic 1.0 Ton 3-Star Dual Inverter Split Air Conditioner",
    "slug": "dt-aura-arctic-1-ton-3-star-inverter-dtac103s",
    "modelNumber": "DT AC-103S",
    "series": "Aura Arctic Series",
    "category": "AC",
    "capacity": 1,
    "star": 3,
    "mrp": 35990,
    "sellingPrice": 23990,
    "discountPercent": 33,
    "emiStarting": 1999,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 56,
    "badge": "1.0 Ton 3-Star",
    "heroHighlight": "Instant Cooling to 16°C in 30 Seconds with 100% Grooved Copper Coils, PM 2.5 Filter and Arctic Dual Inverter in 1 Ton",
    "images": {
      "primary": "/images/air-conditioners/dt-ac-103s.webp",
      "front": "/images/air-conditioners/dt-ac-103s.webp",
      "lifestyle": "/images/carousel-ac.jpg",
      "side": "/images/ac-inverter.jpg",
      "back": "/images/ac-inverter.jpg"
    },
    "keyHighlights": [
      "Extreme 52°C Ambient Cooling with Dual-Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser with Anti-Corrosion Blue Fin",
      "4-Way Auto Airflow with Silent 21dB Sleep Mode",
      "PM 2.5 Anti-Bacterial Air Purification Filter"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT AC-103S",
        "Tonnage": "1 Ton",
        "Energy Rating": "3 Star BEE Rating",
        "Series": "Aura Arctic"
      },
      "cooling": {
        "Cooling Capacity": "3500 Watts",
        "Condenser": "100% Grooved Copper"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 5 Years PCB + 10 Years Compressor"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000061",
    "name": "DT Aura Arctic 1.0 Ton 5-Star Dual Inverter Split Air Conditioner",
    "slug": "dt-aura-arctic-1-ton-5-star-inverter-dtac105s",
    "modelNumber": "DT AC-105S",
    "series": "Aura Arctic Series",
    "category": "AC",
    "capacity": 1,
    "star": 5,
    "mrp": 40990,
    "sellingPrice": 26990,
    "discountPercent": 34,
    "emiStarting": 2249,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 64,
    "badge": "1.0 Ton 5-Star",
    "heroHighlight": "Instant Cooling to 16°C in 30 Seconds with 100% Grooved Copper Coils, PM 2.5 Filter and Arctic Dual Inverter in 1 Ton",
    "images": {
      "primary": "/images/air-conditioners/dt-ac-105s.webp",
      "front": "/images/air-conditioners/dt-ac-105s.webp",
      "lifestyle": "/images/carousel-ac.jpg",
      "side": "/images/carousel-ac.jpg",
      "back": "/images/carousel-ac.jpg"
    },
    "keyHighlights": [
      "Extreme 52°C Ambient Cooling with Dual-Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser with Anti-Corrosion Blue Fin",
      "4-Way Auto Airflow with Silent 21dB Sleep Mode",
      "PM 2.5 Anti-Bacterial Air Purification Filter"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT AC-105S",
        "Tonnage": "1 Ton",
        "Energy Rating": "5 Star BEE Rating",
        "Series": "Aura Arctic"
      },
      "cooling": {
        "Cooling Capacity": "3500 Watts",
        "Condenser": "100% Grooved Copper"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 5 Years PCB + 10 Years Compressor"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000062",
    "name": "DT Aura Arctic 1.5 Ton 3-Star Dual Inverter Split Air Conditioner",
    "slug": "dt-aura-arctic-1-5-ton-3-star-inverter-dtac153s",
    "modelNumber": "DT AC-153S",
    "series": "Aura Arctic Series",
    "category": "AC",
    "capacity": 1.5,
    "star": 3,
    "mrp": 43990,
    "sellingPrice": 28990,
    "discountPercent": 34,
    "emiStarting": 2416,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 72,
    "badge": "1.5 Ton 3-Star",
    "heroHighlight": "Instant Cooling to 16°C in 30 Seconds with 100% Grooved Copper Coils, PM 2.5 Filter and Arctic Dual Inverter in 1.5 Ton",
    "images": {
      "primary": "/images/air-conditioners/dt-ac-153s.webp",
      "front": "/images/air-conditioners/dt-ac-153s.webp",
      "lifestyle": "/images/carousel-ac.jpg",
      "side": "/images/ac-inverter.jpg",
      "back": "/images/ac-inverter.jpg"
    },
    "keyHighlights": [
      "Extreme 52°C Ambient Cooling with Dual-Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser with Anti-Corrosion Blue Fin",
      "4-Way Auto Airflow with Silent 21dB Sleep Mode",
      "PM 2.5 Anti-Bacterial Air Purification Filter"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT AC-153S",
        "Tonnage": "1.5 Ton",
        "Energy Rating": "3 Star BEE Rating",
        "Series": "Aura Arctic"
      },
      "cooling": {
        "Cooling Capacity": "5250 Watts",
        "Condenser": "100% Grooved Copper"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 5 Years PCB + 10 Years Compressor"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000063",
    "name": "DT Aura Arctic 1.5 Ton 5-Star Dual Inverter Split Air Conditioner",
    "slug": "dt-aura-arctic-1-5-ton-5-star-inverter-dtac155s",
    "modelNumber": "DT AC-155S",
    "series": "Aura Arctic Series",
    "category": "AC",
    "capacity": 1.5,
    "star": 5,
    "mrp": 49990,
    "sellingPrice": 32990,
    "discountPercent": 34,
    "emiStarting": 2749,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": true,
    "isBestseller": true,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 80,
    "badge": "1.5 Ton 5-Star",
    "heroHighlight": "Instant Cooling to 16°C in 30 Seconds with 100% Grooved Copper Coils, PM 2.5 Filter and Arctic Dual Inverter in 1.5 Ton",
    "images": {
      "primary": "/images/air-conditioners/dt-ac-155s.webp",
      "front": "/images/air-conditioners/dt-ac-155s.webp",
      "lifestyle": "/images/carousel-ac.jpg",
      "side": "/images/carousel-ac.jpg",
      "back": "/images/carousel-ac.jpg"
    },
    "keyHighlights": [
      "Extreme 52°C Ambient Cooling with Dual-Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser with Anti-Corrosion Blue Fin",
      "4-Way Auto Airflow with Silent 21dB Sleep Mode",
      "PM 2.5 Anti-Bacterial Air Purification Filter"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT AC-155S",
        "Tonnage": "1.5 Ton",
        "Energy Rating": "5 Star BEE Rating",
        "Series": "Aura Arctic"
      },
      "cooling": {
        "Cooling Capacity": "5250 Watts",
        "Condenser": "100% Grooved Copper"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 5 Years PCB + 10 Years Compressor"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000064",
    "name": "DT Aura Arctic 2.0 Ton 3-Star Dual Inverter Split Air Conditioner",
    "slug": "dt-aura-arctic-2-ton-3-star-inverter-dtac203s",
    "modelNumber": "DT AC-203S",
    "series": "Aura Arctic Series",
    "category": "AC",
    "capacity": 2,
    "star": 3,
    "mrp": 54990,
    "sellingPrice": 36990,
    "discountPercent": 33,
    "emiStarting": 3083,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 88,
    "badge": "2.0 Ton 3-Star",
    "heroHighlight": "Instant Cooling to 16°C in 30 Seconds with 100% Grooved Copper Coils, PM 2.5 Filter and Arctic Dual Inverter in 2 Ton",
    "images": {
      "primary": "/images/air-conditioners/dt-ac-203s.webp",
      "front": "/images/air-conditioners/dt-ac-203s.webp",
      "lifestyle": "/images/carousel-ac.jpg",
      "side": "/images/ac-inverter.jpg",
      "back": "/images/ac-inverter.jpg"
    },
    "keyHighlights": [
      "Extreme 52°C Ambient Cooling with Dual-Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser with Anti-Corrosion Blue Fin",
      "4-Way Auto Airflow with Silent 21dB Sleep Mode",
      "PM 2.5 Anti-Bacterial Air Purification Filter"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT AC-203S",
        "Tonnage": "2 Ton",
        "Energy Rating": "3 Star BEE Rating",
        "Series": "Aura Arctic"
      },
      "cooling": {
        "Cooling Capacity": "7000 Watts",
        "Condenser": "100% Grooved Copper"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 5 Years PCB + 10 Years Compressor"
      }
    }
  },
  {
    "_id": "65a001a1e000000000000065",
    "name": "DT Aura Arctic 2.0 Ton 5-Star Dual Inverter Split Air Conditioner",
    "slug": "dt-aura-arctic-2-ton-5-star-inverter-dtac205s",
    "modelNumber": "DT AC-205S",
    "series": "Aura Arctic Series",
    "category": "AC",
    "capacity": 2,
    "star": 5,
    "mrp": 62990,
    "sellingPrice": 42990,
    "discountPercent": 32,
    "emiStarting": 3583,
    "stockCount": 30,
    "inStock": true,
    "isFeatured": false,
    "isBestseller": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 96,
    "badge": "2.0 Ton 5-Star",
    "heroHighlight": "Instant Cooling to 16°C in 30 Seconds with 100% Grooved Copper Coils, PM 2.5 Filter and Arctic Dual Inverter in 2 Ton",
    "images": {
      "primary": "/images/air-conditioners/dt-ac-205s.webp",
      "front": "/images/air-conditioners/dt-ac-205s.webp",
      "lifestyle": "/images/carousel-ac.jpg",
      "side": "/images/carousel-ac.jpg",
      "back": "/images/carousel-ac.jpg"
    },
    "keyHighlights": [
      "Extreme 52°C Ambient Cooling with Dual-Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser with Anti-Corrosion Blue Fin",
      "4-Way Auto Airflow with Silent 21dB Sleep Mode",
      "PM 2.5 Anti-Bacterial Air Purification Filter"
    ],
    "specifications": {
      "general": {
        "Model Name": "DT AC-205S",
        "Tonnage": "2 Ton",
        "Energy Rating": "5 Star BEE Rating",
        "Series": "Aura Arctic"
      },
      "cooling": {
        "Cooling Capacity": "7000 Watts",
        "Condenser": "100% Grooved Copper"
      },
      "warranty": {
        "Warranty": "1 Year Comprehensive + 5 Years PCB + 10 Years Compressor"
      }
    }
  }
];
