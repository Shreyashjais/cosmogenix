import { FaBalanceScale,  FaExclamationCircle, FaFacebookF, FaInstagram, FaMapMarkedAlt, FaRegCheckCircle, FaShieldAlt, FaShippingFast, FaShoppingCart,  FaSyncAlt, FaTwitter, FaUndoAlt, FaUserCog,  FaYoutube } from "react-icons/fa";
import {
  FaBox,
  FaBoxOpen,
  FaClock,
  FaDatabase,
  FaFileContract,
  FaFlask,
  FaGavel,
  FaHeadset,
  FaHeart,
  FaLocationDot,
  FaLock,
  FaMoneyBillWave,
  FaRegCreditCard,
  FaRegEye,
  FaTruck,
  FaUserCheck,
  FaUserShield,
} from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { MdEmail, MdPhone } from "react-icons/md";
import { TbPremiumRights } from "react-icons/tb";

export const menuLinks = [
  {
    label: "PRODUCTS",
    href: "/products",
  },
  {
    label: "TREATMENTS",
    href: "/treatments",
  },
  {
    label: "REVIEWS",
    href: "/reviews",
  },
  {
    label: "STORIES",
    href: "/stories",
  },
  {
    label: "GALLERY",
    href: "/gallery",
  },
  {
    label: "ABOUT US",
    href: "/about",
  },
  {
    label: "CONTACT US",
    href: "/contact",
  },
];

export const categorydata = [
  {
    label: "LIPS",
    href: "/collections/lips",
    src: "/assets/categories/lips.png",
  },
  {
    label: "EYES",
    href: "/collections/eyes",
    src: "/assets/categories/eyes.png",
  },
  {
    label: "FACE",
    href: "/collections/face",
    src: "/assets/categories/face.png",
  },
  {
    label: "NAILS",
    href: "/collections/nails",
    src: "/assets/categories/nails.png",
  },
  {
    label: "SKIN",
    href: "/collections/skin",
    src: "/assets/categories/skin.png",
  },
  {
    label: "GIFTING",
    href: "/collections/gifting",
    src: "/assets/categories/gifting.png",
  },
  // {
  //   label: "OFFERS",
  //   href: "/collections/offers",
  //    src:"/assets/categories/offers.png"
  // },
];

//Footer data
export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { label: "Products", href: "/products" },
      { label: "Treatments", href: "/treatments" },
      { label: "Stories", href: "/stories" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Reviews", href: "/reviews" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Returns and Exchange", href: "/returns-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Shipping Policy", href: "/shipping-policy" },
    ],
  },
];

export const socialIcons = [
  { icon: <FaFacebookF />, url: "#" },
  { icon: <FaTwitter />, url: "#" },
  { icon: <FaInstagram />, url: "#" },
  { icon: <FaYoutube />, url: "#" },
];

export const contactInfo = [
  {
    icon: MdPhone,
    text: "1800-XXX-XXXX (Toll Free)",
  },
  {
    icon: MdEmail,
    text: "support@cosmogenix.com",
  },
];



//About page
export const aboutHero = {
  tag: "About Us",

  title: "Science. Art. Confidence.",

  description:
    "At Cosmogenix, we believe that healthy skin is the foundation of confidence. Our mission is to combine advanced dermatology, aesthetic expertise, and personalized care to help you look and feel your absolute best.",

  image: "/assets/location/clinic2.png",
};

export const aboutStats = [
  {
    value: "10,000+",
    label: "Happy Patients",
  },
  {
    value: "15+",
    label: "Years of Expertise",
  },
  {
    value: "50+",
    label: "Advanced Treatments",
  },
  {
    value: "98%",
    label: "Patient Satisfaction",
  },
];

export const founderData = {
  image: "/assets/doctor/doctor.png",

  name: "Dr. Karan Nagar",

  designation:
    "Dermatologist & Aesthetic Expert",

  description:
    "With extensive experience in dermatology and aesthetic medicine, Dr. Karan Nagar leads Cosmogenix with a vision to deliver natural, science-backed results while maintaining the highest standards of safety and patient care.",

  qualifications: [
    "MBBS, MD (Dermatology)",
    "Expert in Aesthetic Medicine",
    "Advanced Laser & Hair Restoration",
    "Research Driven Approach",
  ],
};

export const clinicValues = [
  {
    title: "Expert-Led Care",
    description:
      "Treatments designed and supervised by experienced dermatologists.",
  },
  {
    title: "Advanced Technology",
    description:
      "Latest generation devices and evidence-based techniques.",
  },
  {
    title: "Personalized Approach",
    description:
      "Every treatment plan is customized for your goals.",
  },
  {
    title: "Safe & Trusted",
    description:
      "Patient comfort, hygiene and safety come first.",
  },
];

export const clinicExperience = {
  image: "/assets/location/clinic4.png",

  title: "A Space Designed for Care and Comfort",

  description:
    "Cosmogenix is a modern dermatology and aesthetic clinic designed to provide a luxurious, comfortable and private experience for every patient.",

  points: [
    "Modern and hygienic environment",
    "International-grade safety protocols",
    "Premium consultation experience",
    "Safe and Trusted"
  ],
};


//Great offers page
export const offersData = [
  {
    id: "offer_1",
    title: "Lips Products",
    category: "lips",
    image: "/assets/lips/lip5.png",
    discount: 15,
    description: "Limited time offer on selected shades",
  },
  {
    id: "offer_2",
    title: "Eyes Products",
    category: "eyes",
    image: "/assets/eyes/eyes.png",
    discount: 20,
    description: "Valid till 31 Dec",
  },
  {
    id: "offer_3",
    title: "Gifting Combo",
    category: "gifting",
    image: "/assets/gifting/gifting.png",
    discount: 18,
    description: "Perfect gifting combo",
  },
  {
    id: "offer_4",
    title: "Face Glow Products",
    category: "face",
    image: "/assets/face/face.png",
    discount: 25,
    description: "Achieve radiant skin instantly",
  },
  {
    id: "offer_5",
    title: "Nail Care Products",
    category: "nails",
    image: "/assets/nails/nails.png",
    discount: 10,
    description: "Clean & elegant finish",
  },
  {
    id: "offer_6",
    title: "Skin Hydration Products",
    category: "skin",
    image: "/assets/skin/skin.png",
    discount: 22,
    description: "Deep hydration for glowing skin",
  },
  {
    id: "offer_7",
    title: "Luxury Gifting Box",
    category: "gifting",
    image: "/assets/gifting/gifting.png",
    discount: 15,
    description: "Perfect for special occasions",
  },
];

//Wishlist Page
export const wishlistData= [
  {
    id: "wish_1",
    product_id: "lip_001",
    created_at: "2026-04-07",
   product: {
      id: "lip_001",
      title: "SilkFinish Hydrating Lipstick",
      category: "lips",
      thumbnail: "/assets/lips/lip5.png",
      slug: "hydrating-lipstick",
      rating: 4.8,
      wishlisted: true,
      price: 24.0,
      price_after_discount: 18.0,
      percent_off: 25,
      sold_count: 1250,
      small_description:
        "A creamy, high-pigment lipstick infused with Vitamin E for all-day comfort and a satin finish.",
    },
  },
  {
    id: "wish_2",
    product_id: "eye_001",
    created_at: "2026-04-07",
    product:  {
      id: "eye_001",
      title: "LumiLift Brightening Eye Serum",
      category: "eyes",
      thumbnail: "/assets/eyes/eyes.png",
      slug: "brightening-eye-serum",
      rating: 4.9,
      wishlisted: true,
      price: 28.0,
      price_after_discount: 22.4,
      percent_off: 20,
      sold_count: 2100,
      small_description:
        "A lightweight serum enriched with caffeine and peptides to reduce puffiness and brighten under-eye areas.",
    },
  },
  {
    id: "wish_3",
    product_id: "face_001",
    created_at: "2026-04-07",
    product:{
      id: "face_001",
      title: "Radiance+ Brightening Face Serum",
      category: "face",
      thumbnail: "/assets/face/face.png",
      slug: "brightening-face-serum",
      rating: 4.9,
      wishlisted: true,
      price: 32.0,
      price_after_discount: 25.6,
      percent_off: 20,
      sold_count: 4200,
      small_description:
        "A potent serum infused with Vitamin C and Niacinamide to boost radiance and even out skin tone.",
    },
  },
  {
    id: "wish_4",
    product_id: "nail_001",
    created_at: "2026-04-07",
    product:  {
      id: "nail_001",
      title: "GelGloss Longwear Nail Lacquer",
      category: "nails",
      thumbnail: "/assets/nails/nails.png",
      slug: "gel-nail-lacquer",
      rating: 4.8,
      wishlisted: true,
      price: 16.0,
      price_after_discount: 12.8,
      percent_off: 20,
      sold_count: 2700,
      small_description:
        "A high-shine gel finish nail lacquer that delivers salon-like results with long-lasting wear.",
    },
  },
  {
    id: "wish_5",
    product_id: "gift_001",
    created_at: "2026-04-07",
    product:   {
      id: "gifting_001",
      title: "Radiance Ritual Gift Set",
      category: "gifting",
      thumbnail: "/assets/gifting/gifting.png",
      slug: "radiance-gift-set",
      rating: 4.9,
      wishlisted: true,
      price: 60.0,
      price_after_discount: 48.0,
      percent_off: 20,
      sold_count: 3200,
      small_description:
        "A curated skincare ritual set featuring cleanser, serum, and cream for a complete glowing routine.",
    },
  },
];

//Contact Us Page
export const contactInfoData = [
  {
    icon: <MdEmail size={22} />,
    title: "Email",
    subtitle: "info@cosmogenix.com",
  },
  {
    icon: <IoCall size={22} />,
    title: "Call us",
    subtitle: "+918957348010.",
  },
  {
    icon: <FaLocationDot size={22} />,
    title: "Visit our office",
    subtitle: "A-63, Block- A, Mumbai",
  },
];

//Privacy Page
export const privacyPageContent = [
  {
    icon: <FaDatabase size={22} />,
    color: "#b86b78",
    title: "Information We Collect",
    subtitle:
      "We collect only the necessary information required to process orders, provide support, and enhance your experience with Cosmogenix.",
  },
  {
    icon: <FaUserShield size={22} />,
    color: "#b86b78",
    title: "How We Use Your Information",
    subtitle:
      "Your data helps us fulfill orders, improve services, personalize your journey, and communicate important updates.",
  },
  {
    icon: <FaLock size={22} />,
    color: "#b86b78",
    title: "Data Protection & Security",
    subtitle:
      "We implement advanced security measures to ensure your data is protected, encrypted, and handled with utmost care.",
  },
  {
    icon: <FaUserCog size={22} />,
    color: "#b86b78",
    title: "Your Rights & Control",
    subtitle:
      "You have full control over your data. You can request access, updates, or deletion at any time.",
  },
];

export const privacyPageFooterCards = [
  {
    icon: <FaRegEye size={22} />,
    color: "#b86b78",
    title: "Transparent Practices",
    subtitle:
      "Clear policies with honest communication and no hidden terms.",
  },
  {
    icon: <FaShieldAlt size={22} />,
    color: "#b86b78",
    title: "Always Secure",
    subtitle:
      "Industry-standard encryption and safety protocols protect your data.",
  },
  {
    icon: <FaRegCheckCircle size={22} />,
    color: "#b86b78",
    title: "Customer First",
    subtitle:
      "Your privacy and trust are at the core of everything we do.",
  },
];


//Returns and Exchange
export const returnsPolicyContent = [
  {
    icon: <FaUndoAlt size={22} />,
    color: "#b86b78",
    title: "Easy Returns",
    subtitle:
      "We offer a hassle-free return process to ensure your satisfaction with every Cosmogenix purchase.",
  },
  {
    icon: <FaClock size={22} />,
    color: "#b86b78",
    title: "Return Window",
    subtitle:
      "Items can be returned within 7 days of delivery, provided they meet our return eligibility criteria.",
  },
  {
    icon: <FaBoxOpen size={22} />,
    color: "#b86b78",
    title: "Product Condition",
    subtitle:
      "Products must be unused, unopened, and in their original packaging to qualify for a return or exchange.",
  },
  {
    icon: <FaExclamationCircle size={22} />,
    color: "#b86b78",
    title: "Non-Returnable Items",
    subtitle:
      "Opened or used products, gift cards, and certain promotional items are not eligible for returns.",
  },
];

export const returnsPolicyFooterCards = [
  {
    icon: <FaShippingFast size={22} />,
    color: "#b86b78",
    title: "Smooth Pickup",
    subtitle:
      "We arrange convenient return pickups to make the process effortless.",
  },
  {
    icon: <FaMoneyBillWave size={22} />,
    color: "#b86b78",
    title: "Quick Refunds",
    subtitle:
      "Refunds are processed within 5-7 business days after successful verification.",
  },
  {
    icon: <FaHeadset size={22} />,
    color: "#b86b78",
    title: "Dedicated Support",
    subtitle:
      "Our support team is always available to assist you with returns and exchanges.",
  },
];

//Shipping Policy
export const shippingPolicyContent = [
  {
    icon: <FaShippingFast size={22} />,
    color: "#b86b78",
    title: "Fast & Reliable Shipping",
    subtitle:
      "We ensure quick and dependable delivery across India with trusted logistics partners.",
  },
  {
    icon: <FaMapMarkedAlt size={22} />,
    color: "#b86b78",
    title: "Pan-India Coverage",
    subtitle:
      "Cosmogenix delivers to most locations nationwide, including metro cities and remote areas.",
  },
  {
    icon: <FaClock size={22} />,
    color: "#b86b78",
    title: "Delivery Timeline",
    subtitle:
      "Orders are typically delivered within 3–5 business days, depending on your location.",
  },
  {
    icon: <FaBox size={22} />,
    color: "#b86b78",
    title: "Secure Packaging",
    subtitle:
      "All products are carefully packed to maintain quality and prevent damage during transit.",
  },
];

export const shippingPolicyFooterCards = [
  {
    icon: <FaTruck size={22} />,
    color: "#b86b78",
    title: "Free Shipping",
    subtitle:
      "Enjoy free shipping on all orders above ₹999 across India.",
  },
  {
    icon: <FaRegCreditCard size={22} />,
    color: "#b86b78",
    title: "Flexible Payment Options",
    subtitle:
      "Multiple payment methods including prepaid and cash on delivery.",
  },
  {
    icon: <FaHeadset size={22} />,
    color: "#b86b78",
    title: "Customer Support",
    subtitle:
      "Need help with shipping? Our team is here to assist you anytime.",
  },
];

//Terms of Service Page
export const termsOfServiceContent = [
  {
    icon: <FaFileContract size={22} />,
    color: "#b86b78",
    title: "Acceptance of Terms",
    subtitle:
      "By accessing and using Cosmogenix, you agree to comply with our terms, policies, and applicable laws.",
  },
  {
    icon: <FaUserCheck size={22} />,
    color: "#b86b78",
    title: "User Responsibilities",
    subtitle:
      "You agree to provide accurate information and use the platform responsibly without misuse or unlawful activity.",
  },
  {
    icon: <FaShoppingCart size={22} />,
    color: "#b86b78",
    title: "Orders & Transactions",
    subtitle:
      "All purchases are subject to availability, pricing accuracy, and confirmation. We reserve the right to cancel or modify orders if necessary.",
  },
  {
    icon: <FaBalanceScale size={22} />,
    color: "#b86b78",
    title: "Limitation of Liability",
    subtitle:
      "Cosmogenix shall not be held liable for indirect or incidental damages arising from the use of our platform or products.",
  },
];

export const termsOfServiceFooterCards = [
  {
    icon: <FaShieldAlt size={22} />,
    color: "#b86b78",
    title: "Secure Experience",
    subtitle:
      "We maintain a safe and reliable platform for all our customers.",
  },
  {
    icon: <FaSyncAlt size={22} />,
    color: "#b86b78",
    title: "Policy Updates",
    subtitle:
      "Our terms may be updated occasionally to reflect changes in services or regulations.",
  },
  {
    icon: <FaGavel size={22} />,
    color: "#b86b78",
    title: "Legal Compliance",
    subtitle:
      "All terms are governed by applicable laws to ensure transparency and fairness.",
  },
];


//Cart Page
export const badges = [
  { icon: <FaFlask size={22} />, title: "Skin-first Formulations", subtitle: "Designed to nourish and protect.", color: "#b86b78", },
  { icon: <FaHeart size={22}/>, title: "Trusted by Thousands", subtitle: "Loved by skincare enthusiasts.", color: "#b86b78", },
  { icon: <TbPremiumRights size={22}/>, title: "Premium Quality", subtitle: "Luxurious textures with results.", color: "#b86b78", }
];



//Services Page 
export const servicesData = [
  {
    id: 1,
    slug: "glass-skin-therapy",
    title: "Glass Skin Therapy",
    category: ["popular", "signature", "skin"],
    image: "/assets/services/service1/thumbnail.png",
    shortDescription:
      "A luxurious skin-refining treatment designed to deeply hydrate, brighten, and restore radiant glass-like skin.",
    duration: "60 mins",
    sessions: "4-6 sessions",
    downtime: "No Downtime",
  },

  {
    id: 2,
    slug: "prp-hair-restoration",
    title: "PRP Hair Restoration",
    category: ["popular", "recommended", "hair"],
    image: "/assets/services/service2/thumbnail.png",
    shortDescription:
      "Advanced regenerative therapy that stimulates natural hair growth and improves scalp health.",
    duration: "45 mins",
    sessions: "6 sessions",
    downtime: "Minimal Downtime",
  },

  {
    id: 3,
    slug: "luxury-hydrafacial",
    title: "Luxury Hydrafacial",
    category: ["signature", "skin"],
    image: "/assets/services/service3/thumbnail.png",
    shortDescription:
      "An indulgent facial experience that deeply cleanses, exfoliates, and nourishes tired skin.",
    duration: "75 mins",
    sessions: "Monthly",
    downtime: "No Downtime",
  },

  {
    id: 4,
    slug: "laser-hair-reduction",
    title: "Laser Hair Reduction",
    category: ["popular", "laser"],
    image: "/assets/services/service4/thumbnail.png",
    shortDescription:
      "Precision laser technology for long-lasting smooth skin and reduced hair growth.",
    duration: "30 mins",
    sessions: "6-8 sessions",
    downtime: "Minimal Downtime",
  },

  {
    id: 5,
    slug: "anti-aging-sculpt-therapy",
    title: "Anti-Aging Sculpt Therapy",
    category: ["recommended", "signature", "skin"],
    image: "/assets/services/service5/thumbnail.png",
    shortDescription:
      "A premium anti-aging solution focused on tightening, lifting, and restoring youthful skin.",
    duration: "90 mins",
    sessions: "5 sessions",
    downtime: "No Downtime",
  },

  {
    id: 6,
    slug: "acne-scar-laser-treatment",
    title: "Acne Scar Laser Treatment",
    category: ["laser", "skin"],
    image: "/assets/services/service6/thumbnail.png",
    shortDescription:
      "Advanced laser resurfacing treatment designed to reduce acne scars and improve skin texture.",
    duration: "50 mins",
    sessions: "4-6 sessions",
    downtime: "2-3 Days",
  },

  {
    id: 7,
    slug: "gfc-hair-therapy",
    title: "GFC Hair Therapy",
    category: ["recommended", "hair"],
    image: "/assets/services/service7/thumbnail.png",
    shortDescription:
      "Growth Factor Concentrate therapy that strengthens hair follicles and supports healthy regrowth.",
    duration: "45 mins",
    sessions: "4 sessions",
    downtime: "Minimal Downtime",
  },

  {
    id: 8,
    slug: "carbon-laser-facial",
    title: "Carbon Laser Facial",
    category: ["signature", "laser", "skin"],
    image: "/assets/services/service8/thumbnail.png",
    shortDescription:
      "A celebrity-favorite laser facial that deeply purifies pores and leaves skin glowing instantly.",
    duration: "40 mins",
    sessions: "Monthly",
    downtime: "No Downtime",
  },
];

export const serviceDetailedData= [
  {
    id: 1,
    slug: "glass-skin-therapy",
    title: "Glass Skin Therapy",
    category: ["popular", "signature", "skin"],
  
    image: "/assets/services/service1/thumbnail.png",
  
    shortDescription:
      "A luxurious skin-refining treatment designed to deeply hydrate, brighten, and restore radiant glass-like skin.",
  
    duration: "60 mins",
    sessions: "4-6 sessions",
    downtime: "No Downtime",
  
    overview:
      "Glass Skin Therapy is one of Cosmogenix's signature skin rejuvenation treatments, designed to deliver intensely hydrated, smooth, and luminous skin. Combining advanced exfoliation, hydration infusion, and skin-repairing actives, this treatment enhances natural radiance while improving texture, elasticity, and overall skin health. Ideal for dull, dehydrated, or tired-looking skin, it helps achieve the coveted glass-like glow with no downtime.",
  
    benefits: [
      {
        title: "Deep Hydration",
        description:
          "Infuses moisture deep into the skin to restore softness and plumpness."
      },
      {
        title: "Enhanced Glow",
        description:
          "Revives dull skin and reveals a naturally radiant complexion."
      },
      {
        title: "Refined Texture",
        description:
          "Smoothens uneven texture and minimizes rough patches."
      },
      {
        title: "Pore Perfection",
        description:
          "Helps reduce the appearance of enlarged pores."
      },
      {
        title: "Skin Barrier Repair",
        description:
          "Strengthens the skin's natural protective barrier."
      },
      {
        title: "Instant Results",
        description:
          "Visible glow and hydration immediately after treatment."
      }
    ],
  
    technology: {
      title: "Advanced Hydration Infusion Technology",
      description:
        "A dermatologist-designed protocol that combines medical-grade hydration boosters, gentle resurfacing techniques, and skin-repairing ingredients to rejuvenate the complexion from within.",
  
      image: "/assets/services/service1/technology.png",
  
      points: [
        "Medical-grade hydrating serums",
        "Multi-layer moisture infusion",
        "Barrier strengthening actives",
        "Gentle exfoliation technology",
        "Suitable for all skin types",
        "Dermatologist supervised treatment"
      ]
    },
  
    idealFor: [
      "Dull skin",
      "Dehydrated skin",
      "Uneven skin texture",
      "Special occasions",
      "Pre-bridal skincare",
      "Lack of radiance"
    ],
  
    process: [
      {
        title: "Skin Analysis",
        description:
          "A detailed consultation to understand your skin concerns and goals."
      },
      {
        title: "Deep Cleansing",
        description:
          "Removal of impurities and preparation of the skin."
      },
      {
        title: "Gentle Exfoliation",
        description:
          "Removal of dead skin cells for enhanced absorption."
      },
      {
        title: "Hydration Infusion",
        description:
          "Application of advanced hydrating and repairing actives."
      },
      {
        title: "Glow Finishing Protocol",
        description:
          "Skin-calming and radiance-enhancing finishing treatment."
      }
    ],
  
    faqs: [
      {
        question: "How many sessions are recommended?",
        answer:
          "Most patients achieve optimal results with 4-6 sessions, depending on their skin condition and goals."
      },
      {
        question: "Is there any downtime?",
        answer:
          "No. You can immediately return to your normal routine after treatment."
      },
      {
        question: "Who is this treatment suitable for?",
        answer:
          "It is suitable for most skin types, especially those experiencing dullness, dehydration, and uneven texture."
      },
      {
        question: "Will I see results after one session?",
        answer:
          "Yes. Most patients notice immediate hydration and radiance after their first session."
      },
      {
        question: "Can this be done before an event?",
        answer:
          "Absolutely. It is one of the most popular treatments before weddings, photoshoots, and special occasions."
      }
    ],
  
    reviews: [
      {
        name: "Priya Sharma",
        rating: 5,
        review:
          "My skin has never felt this hydrated and radiant. The glow lasted for weeks."
      },
      {
        name: "Ananya Mehta",
        rating: 5,
        review:
          "The perfect treatment before my engagement ceremony. My skin looked flawless."
      },
      {
        name: "Riya Kapoor",
        rating: 5,
        review:
          "A luxurious experience with visible results immediately after the session."
      }
    ],
  
    relatedServices: [
      "luxury-hydrafacial",
      "carbon-laser-facial",
      "anti-aging-sculpt-therapy"
    ]
  },
  {
    id: 2,
    slug: "prp-hair-restoration",
    title: "PRP Hair Restoration",
    category: ["popular", "recommended", "hair"],
  
    image: "/assets/services/service2/thumbnail.png",
  
    shortDescription:
      "Advanced regenerative therapy that stimulates natural hair growth and improves scalp health.",
  
    duration: "45 mins",
    sessions: "6 sessions",
    downtime: "Minimal Downtime",
  
    overview:
      "PRP Hair Restoration is an advanced regenerative treatment that harnesses the healing power of your body's own platelets to stimulate dormant hair follicles, strengthen existing hair, and improve overall scalp health. By delivering concentrated growth factors directly to targeted areas, PRP encourages natural hair regrowth and helps combat thinning, shedding, and early-stage hair loss. It is a safe, minimally invasive solution for both men and women seeking healthier, fuller-looking hair.",
  
    benefits: [
      {
        title: "Stimulates Hair Growth",
        description:
          "Activates dormant hair follicles and encourages natural regrowth."
      },
      {
        title: "Reduces Hair Fall",
        description:
          "Helps minimize excessive shedding and strengthens existing hair."
      },
      {
        title: "Improves Hair Density",
        description:
          "Enhances thickness and overall volume of the hair."
      },
      {
        title: "Scalp Rejuvenation",
        description:
          "Improves blood circulation and scalp health for long-term results."
      },
      {
        title: "Natural Treatment",
        description:
          "Uses your body's own growth factors without synthetic additives."
      },
      {
        title: "Non-Surgical Solution",
        description:
          "Achieve noticeable improvement without surgery or lengthy recovery."
      }
    ],
  
    technology: {
      title: "Platelet Rich Plasma Regeneration Technology",
  
      description:
        "PRP therapy utilizes a concentrated solution of platelets extracted from your own blood. These platelets contain powerful growth factors that help repair tissue, stimulate follicular activity, and promote healthier hair growth naturally.",
  
      image: "/assets/services/service2/technology.png",
  
      points: [
        "Growth factor stimulation",
        "Follicular rejuvenation",
        "Enhanced scalp circulation",
        "Natural regenerative process",
        "Minimally invasive treatment",
        "Dermatologist-supervised procedure"
      ]
    },
  
    idealFor: [
      "Early-stage hair loss",
      "Hair thinning",
      "Receding hairline",
      "Weak hair follicles",
      "Postpartum hair loss",
      "Pattern hair loss in men and women"
    ],
  
    process: [
      {
        title: "Scalp Analysis",
        description:
          "A detailed consultation and scalp assessment to understand the extent of hair loss."
      },
      {
        title: "Blood Collection",
        description:
          "A small sample of blood is collected from the patient."
      },
      {
        title: "PRP Preparation",
        description:
          "The sample is processed to isolate platelet-rich plasma containing concentrated growth factors."
      },
      {
        title: "Targeted Application",
        description:
          "PRP is carefully administered into the scalp at targeted treatment areas."
      },
      {
        title: "Recovery & Follow-Up",
        description:
          "Minimal downtime with a personalized treatment schedule for optimal results."
      }
    ],
  
    faqs: [
      {
        question: "When will I start seeing results?",
        answer:
          "Most patients begin noticing improvement within 2–3 months, with continued enhancement over subsequent sessions."
      },
      {
        question: "Is PRP Hair Restoration painful?",
        answer:
          "The treatment involves minimal discomfort and is generally well tolerated by most patients."
      },
      {
        question: "How many sessions are required?",
        answer:
          "Typically, 4–6 sessions are recommended depending on the severity of hair loss and desired outcomes."
      },
      {
        question: "Is there any downtime?",
        answer:
          "Downtime is minimal. Most patients return to normal activities the same day."
      },
      {
        question: "Who is an ideal candidate for PRP?",
        answer:
          "Individuals experiencing thinning hair, early hair loss, or reduced hair density are often excellent candidates."
      }
    ],
  
    reviews: [
      {
        name: "Rahul Verma",
        rating: 5,
        review:
          "I noticed significantly less hair fall after just a few sessions. The improvement has been remarkable."
      },
      {
        name: "Amit Kapoor",
        rating: 5,
        review:
          "The treatment was comfortable and the results exceeded my expectations. My hair feels fuller and healthier."
      },
      {
        name: "Neha Sharma",
        rating: 5,
        review:
          "After struggling with thinning hair for years, PRP gave me noticeable regrowth and renewed confidence."
      }
    ],
  
    relatedServices: [
      "gfc-hair-therapy",
      "glass-skin-therapy",
      "anti-aging-sculpt-therapy"
    ]
  },
  {
    id: 3,
    slug: "luxury-hydrafacial",
    title: "Luxury Hydrafacial",
    category: ["signature", "skin"],
  
    image: "/assets/services/service3/thumbnail.png",
  
    shortDescription:
      "An indulgent facial experience that deeply cleanses, exfoliates, and nourishes tired skin.",
  
    duration: "75 mins",
    sessions: "Monthly",
    downtime: "No Downtime",
  
    overview:
      "Luxury Hydrafacial is a premium skin rejuvenation treatment designed to deeply cleanse, exfoliate, extract impurities, and infuse the skin with nourishing serums. Combining advanced hydration technology with dermatologist-approved skincare protocols, this treatment instantly revitalizes dull, tired skin while improving texture, tone, and overall radiance. Ideal for regular skin maintenance, it delivers a refreshed, healthy glow without downtime.",
  
    benefits: [
      {
        title: "Deep Cleansing",
        description:
          "Effectively removes dirt, excess oil, and impurities from the skin."
      },
      {
        title: "Intense Hydration",
        description:
          "Delivers moisture-rich serums that leave skin plump and refreshed."
      },
      {
        title: "Instant Glow",
        description:
          "Enhances skin radiance and brightness immediately after treatment."
      },
      {
        title: "Gentle Exfoliation",
        description:
          "Removes dead skin cells to reveal smoother, healthier-looking skin."
      },
      {
        title: "Improved Skin Texture",
        description:
          "Helps refine uneven texture and promotes a silky-smooth complexion."
      },
      {
        title: "No Recovery Time",
        description:
          "Resume your daily routine immediately after the session."
      }
    ],
  
    technology: {
      title: "Multi-Step Hydration & Extraction Technology",
  
      description:
        "Luxury Hydrafacial utilizes advanced vortex-based cleansing and hydration technology to simultaneously exfoliate, extract impurities, and infuse the skin with powerful antioxidants, peptides, and hydrating ingredients.",
  
      image: "/assets/services/service3/technology.png",
  
      points: [
        "Vortex cleansing technology",
        "Painless extraction process",
        "Antioxidant-rich serum infusion",
        "Deep hydration delivery",
        "Improved skin nourishment",
        "Suitable for most skin types"
      ]
    },
  
    idealFor: [
      "Dull and tired skin",
      "Dehydrated skin",
      "Congested pores",
      "Uneven skin texture",
      "Special occasions",
      "Routine skin maintenance"
    ],
  
    process: [
      {
        title: "Skin Consultation",
        description:
          "A personalized assessment to understand your skin concerns and goals."
      },
      {
        title: "Deep Cleansing",
        description:
          "Removal of impurities and excess oil from the skin's surface."
      },
      {
        title: "Exfoliation",
        description:
          "Gentle resurfacing to remove dead skin cells and improve texture."
      },
      {
        title: "Extraction & Hydration",
        description:
          "Simultaneous pore cleansing and infusion of hydrating serums."
      },
      {
        title: "Glow Enhancement",
        description:
          "Application of nourishing ingredients to maximize radiance and hydration."
      }
    ],
  
    faqs: [
      {
        question: "How often should I get a Hydrafacial?",
        answer:
          "For optimal skin maintenance, most clients benefit from a session every 4–6 weeks."
      },
      {
        question: "Is the treatment painful?",
        answer:
          "No. Luxury Hydrafacial is comfortable, relaxing, and suitable for most skin types."
      },
      {
        question: "Will I see immediate results?",
        answer:
          "Yes. Most patients notice smoother, brighter, and more hydrated skin immediately after treatment."
      },
      {
        question: "Is there any downtime?",
        answer:
          "No. You can return to normal activities immediately after the session."
      },
      {
        question: "Can Hydrafacial help with acne-prone skin?",
        answer:
          "Yes. The cleansing and extraction process helps reduce congestion and improve overall skin health."
      }
    ],
  
    reviews: [
      {
        name: "Sneha Arora",
        rating: 5,
        review:
          "My skin felt incredibly clean, hydrated, and glowing after the treatment."
      },
      {
        name: "Pooja Gupta",
        rating: 5,
        review:
          "The perfect monthly facial. My complexion looked noticeably brighter."
      },
      {
        name: "Ritika Sharma",
        rating: 5,
        review:
          "A luxurious and relaxing experience with immediate visible results."
      }
    ],
  
    relatedServices: [
      "glass-skin-therapy",
      "carbon-laser-facial",
      "anti-aging-sculpt-therapy"
    ]
  },
  {
    id: 4,
    slug: "laser-hair-reduction",
    title: "Laser Hair Reduction",
    category: ["popular", "laser"],
  
    image: "/assets/services/service4/thumbnail.png",
  
    shortDescription:
      "Precision laser technology for long-lasting smooth skin and reduced hair growth.",
  
    duration: "30 mins",
    sessions: "6-8 sessions",
    downtime: "Minimal Downtime",
  
    overview:
      "Laser Hair Reduction is an advanced aesthetic treatment designed to significantly reduce unwanted hair growth using targeted laser energy. By selectively targeting hair follicles while protecting surrounding skin, the treatment delivers smoother skin with long-lasting results. Suitable for various body areas, Laser Hair Reduction offers a safe, efficient, and convenient alternative to traditional methods such as shaving, waxing, and threading.",
  
    benefits: [
      {
        title: "Long-Term Hair Reduction",
        description:
          "Achieve lasting reduction in unwanted hair growth with a structured treatment plan."
      },
      {
        title: "Smoother Skin",
        description:
          "Enjoy softer, smoother skin without the irritation caused by frequent shaving or waxing."
      },
      {
        title: "Precision Targeting",
        description:
          "Laser energy precisely targets hair follicles while minimizing impact on surrounding skin."
      },
      {
        title: "Reduced Ingrown Hair",
        description:
          "Helps decrease the occurrence of painful and unsightly ingrown hairs."
      },
      {
        title: "Quick Treatment Sessions",
        description:
          "Most treatment areas can be completed within a short appointment."
      },
      {
        title: "Suitable for Multiple Areas",
        description:
          "Can be performed on the face, arms, legs, underarms, bikini area, and more."
      }
    ],
  
    technology: {
      title: "Advanced Laser Hair Reduction Technology",
  
      description:
        "Our laser systems deliver controlled pulses of energy that are absorbed by the hair follicle, disrupting future growth while maintaining skin comfort and safety. Treatments are customized according to skin type, hair density, and treatment area.",
  
      image: "/assets/services/service4/technology.png",
  
      points: [
        "Targeted follicle destruction",
        "Skin-safe laser technology",
        "Precision treatment delivery",
        "Custom settings for different skin types",
        "Minimal discomfort protocol",
        "Clinically proven hair reduction"
      ]
    },
  
    idealFor: [
      "Unwanted facial hair",
      "Underarm hair",
      "Leg hair",
      "Bikini area hair",
      "Chest and back hair",
      "Individuals seeking long-term hair reduction"
    ],
  
    process: [
      {
        title: "Consultation & Assessment",
        description:
          "A detailed evaluation of skin type, hair growth pattern, and treatment goals."
      },
      {
        title: "Treatment Planning",
        description:
          "A personalized treatment schedule is created based on the target area and hair density."
      },
      {
        title: "Laser Application",
        description:
          "Controlled laser pulses are delivered to the treatment area to target hair follicles."
      },
      {
        title: "Post-Treatment Care",
        description:
          "Skin-calming measures and aftercare guidance are provided."
      },
      {
        title: "Follow-Up Sessions",
        description:
          "Multiple sessions are scheduled to effectively target hair during different growth cycles."
      }
    ],
  
    faqs: [
      {
        question: "How many sessions are required?",
        answer:
          "Most patients require 6–8 sessions for optimal hair reduction, though individual needs may vary."
      },
      {
        question: "Is Laser Hair Reduction permanent?",
        answer:
          "The treatment provides long-term hair reduction. Occasional maintenance sessions may be recommended."
      },
      {
        question: "Does the treatment hurt?",
        answer:
          "Most patients describe the sensation as mild and well tolerated, often compared to a light snapping sensation."
      },
      {
        question: "Is there any downtime?",
        answer:
          "Downtime is minimal. Mild redness may occur temporarily and usually resolves quickly."
      },
      {
        question: "Can all skin types undergo laser treatment?",
        answer:
          "Modern laser systems can safely treat a wide range of skin types when performed by trained professionals."
      }
    ],
  
    reviews: [
      {
        name: "Nikita Sharma",
        rating: 5,
        review:
          "After a few sessions, the hair growth reduced dramatically and my skin feels so much smoother."
      },
      {
        name: "Aarav Mehta",
        rating: 5,
        review:
          "Professional treatment with visible results. The sessions were quick and comfortable."
      },
      {
        name: "Riya Kapoor",
        rating: 5,
        review:
          "One of the best investments for my skincare routine. No more constant waxing appointments."
      }
    ],
  
    relatedServices: [
      "carbon-laser-facial",
      "acne-scar-laser-treatment",
      "glass-skin-therapy"
    ]
  },
  {
    id: 5,
    slug: "anti-aging-sculpt-therapy",
    title: "Anti-Aging Sculpt Therapy",
    category: ["recommended", "signature", "skin"],
  
    image: "/assets/services/service5/thumbnail.png",
  
    shortDescription:
      "A premium anti-aging solution focused on tightening, lifting, and restoring youthful skin.",
  
    duration: "90 mins",
    sessions: "5 sessions",
    downtime: "No Downtime",
  
    overview:
      "Anti-Aging Sculpt Therapy is a luxurious skin rejuvenation treatment designed to address visible signs of aging while enhancing facial contours and skin firmness. By combining advanced skin-tightening technologies with collagen-stimulating protocols, this treatment helps improve elasticity, reduce fine lines, and restore a youthful, sculpted appearance. Ideal for individuals seeking natural-looking rejuvenation without surgery, it promotes healthier, firmer, and more radiant skin over time.",
  
    benefits: [
      {
        title: "Skin Tightening",
        description:
          "Improves firmness and elasticity for a visibly lifted appearance."
      },
      {
        title: "Fine Line Reduction",
        description:
          "Softens the appearance of fine lines and early wrinkles."
      },
      {
        title: "Facial Contouring",
        description:
          "Enhances facial definition and promotes a more sculpted look."
      },
      {
        title: "Collagen Stimulation",
        description:
          "Encourages natural collagen production for long-term skin health."
      },
      {
        title: "Youthful Radiance",
        description:
          "Revitalizes dull skin and restores a healthy glow."
      },
      {
        title: "Non-Surgical Rejuvenation",
        description:
          "Achieve noticeable anti-aging benefits without invasive procedures."
      }
    ],
  
    technology: {
      title: "Advanced Collagen & Skin Tightening Technology",
  
      description:
        "Anti-Aging Sculpt Therapy utilizes modern skin-rejuvenation technologies designed to stimulate collagen production, improve skin structure, and enhance facial contours. Each treatment is customized to individual skin needs and aging concerns.",
  
      image: "/assets/services/service5/technology.png",
  
      points: [
        "Collagen stimulation protocols",
        "Advanced skin tightening technology",
        "Facial contour enhancement",
        "Non-invasive rejuvenation",
        "Personalized treatment planning",
        "Dermatologist-supervised care"
      ]
    },
  
    idealFor: [
      "Fine lines and wrinkles",
      "Loss of skin elasticity",
      "Mild skin laxity",
      "Dull or tired-looking skin",
      "Early signs of aging",
      "Individuals seeking non-surgical rejuvenation"
    ],
  
    process: [
      {
        title: "Comprehensive Skin Analysis",
        description:
          "A detailed assessment of skin condition, aging concerns, and treatment goals."
      },
      {
        title: "Personalized Treatment Planning",
        description:
          "Creation of a customized anti-aging protocol based on individual needs."
      },
      {
        title: "Skin Tightening Session",
        description:
          "Application of advanced technologies designed to improve firmness and contour."
      },
      {
        title: "Collagen Activation",
        description:
          "Targeted stimulation to encourage natural skin renewal and rejuvenation."
      },
      {
        title: "Maintenance & Follow-Up",
        description:
          "Recommendations for maintaining long-term anti-aging results."
      }
    ],
  
    faqs: [
      {
        question: "When will I start seeing results?",
        answer:
          "Many patients notice improvements in skin texture and firmness after the first session, with progressive enhancement over subsequent treatments."
      },
      {
        question: "Is the treatment painful?",
        answer:
          "The procedure is generally comfortable and well tolerated, with minimal discomfort."
      },
      {
        question: "Is there any downtime?",
        answer:
          "No. Most patients can immediately resume their regular daily activities."
      },
      {
        question: "How many sessions are recommended?",
        answer:
          "A series of approximately 5 sessions is typically recommended for optimal results."
      },
      {
        question: "Can this replace a facelift?",
        answer:
          "While it cannot replicate surgical results, it offers noticeable lifting and rejuvenation benefits without surgery."
      }
    ],
  
    reviews: [
      {
        name: "Megha Kapoor",
        rating: 5,
        review:
          "My skin feels firmer and looks significantly more youthful. The results are subtle yet beautiful."
      },
      {
        name: "Rashmi Verma",
        rating: 5,
        review:
          "I loved how refreshed and lifted my face looked after completing the sessions."
      },
      {
        name: "Anita Sharma",
        rating: 5,
        review:
          "A luxurious treatment experience with visible improvements in skin texture and elasticity."
      }
    ],
  
    relatedServices: [
      "glass-skin-therapy",
      "luxury-hydrafacial",
      "carbon-laser-facial"
    ]
  },
  {
    id: 6,
    slug: "acne-scar-laser-treatment",
    title: "Acne Scar Laser Treatment",
    category: ["laser", "skin"],
  
    image: "/assets/services/service6/thumbnail.png",
  
    shortDescription:
      "Advanced laser resurfacing treatment designed to reduce acne scars and improve skin texture.",
  
    duration: "50 mins",
    sessions: "4-6 sessions",
    downtime: "2-3 Days",
  
    overview:
      "Acne Scar Laser Treatment is an advanced skin resurfacing procedure designed to visibly reduce acne scars, refine skin texture, and restore a smoother, more even complexion. Using precision laser technology, the treatment stimulates collagen production deep within the skin while encouraging natural skin renewal. It is an effective solution for individuals struggling with post-acne scarring, uneven texture, enlarged pores, and skin irregularities.",
  
    benefits: [
      {
        title: "Scar Reduction",
        description:
          "Minimizes the appearance of acne scars for smoother, healthier-looking skin."
      },
      {
        title: "Improved Texture",
        description:
          "Refines uneven skin texture and promotes a more polished complexion."
      },
      {
        title: "Collagen Stimulation",
        description:
          "Encourages natural collagen production to improve skin structure."
      },
      {
        title: "Pore Refinement",
        description:
          "Helps reduce the appearance of enlarged pores."
      },
      {
        title: "Skin Rejuvenation",
        description:
          "Promotes healthier, brighter, and more youthful-looking skin."
      },
      {
        title: "Long-Term Improvement",
        description:
          "Results continue to improve as collagen remodeling occurs over time."
      }
    ],
  
    technology: {
      title: "Fractional Laser Resurfacing Technology",
  
      description:
        "Our advanced laser technology creates controlled micro-injuries within the skin to trigger natural healing and collagen remodeling. This process helps soften acne scars, improve texture, and reveal smoother, healthier skin.",
  
      image: "/assets/services/service6/technology.png",
  
      points: [
        "Precision laser targeting",
        "Fractional skin resurfacing",
        "Collagen remodeling stimulation",
        "Texture refinement technology",
        "Customized treatment parameters",
        "Dermatologist-supervised procedure"
      ]
    },
  
    idealFor: [
      "Acne scars",
      "Uneven skin texture",
      "Enlarged pores",
      "Post-acne marks",
      "Skin resurfacing needs",
      "Individuals seeking smoother skin"
    ],
  
    process: [
      {
        title: "Skin Assessment",
        description:
          "A comprehensive consultation to evaluate acne scars and determine treatment suitability."
      },
      {
        title: "Treatment Planning",
        description:
          "A customized laser protocol is created based on scar type and skin condition."
      },
      {
        title: "Laser Resurfacing Session",
        description:
          "Targeted laser energy is delivered to stimulate skin renewal and collagen production."
      },
      {
        title: "Healing Phase",
        description:
          "The skin naturally repairs itself while producing new collagen."
      },
      {
        title: "Progressive Improvement",
        description:
          "Visible results continue to develop over the following weeks and months."
      }
    ],
  
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "Most patients require 4–6 sessions depending on the severity and type of acne scars."
      },
      {
        question: "Is there any downtime?",
        answer:
          "Yes. Mild redness, sensitivity, and peeling may occur for approximately 2–3 days following treatment."
      },
      {
        question: "When will I see results?",
        answer:
          "Many patients notice improvements after the first few sessions, with continued enhancement as collagen production increases."
      },
      {
        question: "Does the treatment hurt?",
        answer:
          "Most patients experience mild discomfort, and appropriate measures are taken to maximize comfort during treatment."
      },
      {
        question: "Can laser treatment completely remove acne scars?",
        answer:
          "While complete removal may not always be possible, significant improvement in scar appearance and skin texture is commonly achieved."
      }
    ],
  
    reviews: [
      {
        name: "Sakshi Gupta",
        rating: 5,
        review:
          "My acne scars have faded dramatically, and my skin texture is smoother than ever."
      },
      {
        name: "Aditi Verma",
        rating: 5,
        review:
          "I struggled with acne scars for years. This treatment gave me the confidence I was looking for."
      },
      {
        name: "Karan Malhotra",
        rating: 5,
        review:
          "Professional care and noticeable results after a few sessions. Highly recommended."
      }
    ],
  
    relatedServices: [
      "carbon-laser-facial",
      "glass-skin-therapy",
      "luxury-hydrafacial"
    ]
  },
  {
    id: 7,
    slug: "gfc-hair-therapy",
    title: "GFC Hair Therapy",
    category: ["recommended", "hair"],
  
    image: "/assets/services/service7/thumbnail.png",
  
    shortDescription:
      "Growth Factor Concentrate therapy that strengthens hair follicles and supports healthy regrowth.",
  
    duration: "45 mins",
    sessions: "4 sessions",
    downtime: "Minimal Downtime",
  
    overview:
      "GFC Hair Therapy (Growth Factor Concentrate Therapy) is an advanced regenerative hair restoration treatment designed to combat hair thinning, excessive hair fall, and weakened follicles. Utilizing highly concentrated growth factors derived through a specialized process, GFC Therapy stimulates follicular activity, improves scalp health, and promotes stronger, healthier hair growth. It offers a scientifically advanced, minimally invasive solution for individuals seeking effective hair restoration without surgery.",
  
    benefits: [
      {
        title: "Reduces Hair Fall",
        description:
          "Helps significantly reduce ongoing hair shedding and strengthens existing hair."
      },
      {
        title: "Stimulates Hair Growth",
        description:
          "Activates dormant follicles and supports natural hair regrowth."
      },
      {
        title: "Improves Hair Density",
        description:
          "Enhances overall hair thickness and volume."
      },
      {
        title: "Stronger Hair Follicles",
        description:
          "Nourishes and revitalizes follicles for healthier hair growth cycles."
      },
      {
        title: "Improved Scalp Health",
        description:
          "Supports a healthier scalp environment essential for long-term results."
      },
      {
        title: "Minimally Invasive",
        description:
          "Provides effective hair restoration with minimal discomfort and downtime."
      }
    ],
  
    technology: {
      title: "Advanced Growth Factor Concentrate Technology",
  
      description:
        "GFC Therapy utilizes a highly concentrated solution of growth factors specifically prepared to promote follicular regeneration and scalp rejuvenation. These growth factors help stimulate natural healing processes and encourage stronger, healthier hair growth.",
  
      image: "/assets/services/service7/technology.png",
  
      points: [
        "Concentrated growth factor delivery",
        "Advanced follicular stimulation",
        "Improved scalp circulation",
        "Hair regeneration support",
        "Non-surgical treatment protocol",
        "Dermatologist-supervised procedure"
      ]
    },
  
    idealFor: [
      "Hair thinning",
      "Excessive hair fall",
      "Weak hair follicles",
      "Early-stage hair loss",
      "Men and women with reduced hair density",
      "Individuals seeking non-surgical hair restoration"
    ],
  
    process: [
      {
        title: "Hair & Scalp Analysis",
        description:
          "A detailed assessment is performed to evaluate hair health and identify underlying concerns."
      },
      {
        title: "Treatment Planning",
        description:
          "A personalized treatment protocol is created based on hair loss patterns and goals."
      },
      {
        title: "Growth Factor Preparation",
        description:
          "Specialized processing techniques are used to prepare concentrated growth factors."
      },
      {
        title: "Targeted Application",
        description:
          "Growth factors are carefully delivered to areas requiring follicular stimulation."
      },
      {
        title: "Follow-Up & Maintenance",
        description:
          "Progress is monitored and future sessions are scheduled to optimize results."
      }
    ],
  
    faqs: [
      {
        question: "How is GFC different from PRP?",
        answer:
          "GFC Therapy utilizes a highly concentrated and purified growth factor preparation designed to provide enhanced follicular stimulation compared to traditional PRP protocols."
      },
      {
        question: "How many sessions are recommended?",
        answer:
          "Most patients achieve optimal results with approximately 4 sessions, though recommendations may vary based on individual hair concerns."
      },
      {
        question: "When can I expect visible results?",
        answer:
          "Many patients begin noticing improvements within a few months, with continued enhancement over time."
      },
      {
        question: "Is there any downtime?",
        answer:
          "Downtime is minimal, allowing most individuals to return to normal activities shortly after treatment."
      },
      {
        question: "Who is a good candidate for GFC Therapy?",
        answer:
          "Individuals experiencing hair thinning, excessive shedding, or reduced hair density are often excellent candidates."
      }
    ],
  
    reviews: [
      {
        name: "Vikram Singh",
        rating: 5,
        review:
          "My hair fall reduced noticeably after just a couple of sessions, and my hair feels much stronger."
      },
      {
        name: "Neha Kapoor",
        rating: 5,
        review:
          "I was impressed by the improvement in my hair density and overall scalp health."
      },
      {
        name: "Rohan Mehta",
        rating: 5,
        review:
          "The treatment was comfortable, and the results have been incredibly encouraging."
      }
    ],
  
    relatedServices: [
      "prp-hair-restoration",
      "anti-aging-sculpt-therapy",
      "glass-skin-therapy"
    ]
  },
  {
    id: 8,
    slug: "carbon-laser-facial",
    title: "Carbon Laser Facial",
    category: ["signature", "laser", "skin"],
  
    image: "/assets/services/service8/thumbnail.png",
  
    shortDescription:
      "A celebrity-favorite laser facial that deeply purifies pores and leaves skin glowing instantly.",
  
    duration: "40 mins",
    sessions: "Monthly",
    downtime: "No Downtime",
  
    overview:
      "Carbon Laser Facial, often referred to as the 'Hollywood Facial,' is an advanced skin-rejuvenation treatment that combines activated carbon technology with precision laser energy to deeply cleanse pores, reduce excess oil, improve skin texture, and enhance overall radiance. This treatment is ideal for individuals seeking brighter, smoother, and healthier-looking skin with immediate visible results and no recovery time.",
  
    benefits: [
      {
        title: "Instant Glow",
        description:
          "Leaves the skin visibly brighter, fresher, and more radiant immediately after treatment."
      },
      {
        title: "Deep Pore Cleansing",
        description:
          "Effectively removes dirt, oil, and impurities trapped within pores."
      },
      {
        title: "Oil Control",
        description:
          "Helps regulate excess sebum production and reduces skin congestion."
      },
      {
        title: "Refined Skin Texture",
        description:
          "Improves overall smoothness and enhances skin clarity."
      },
      {
        title: "Reduced Pore Appearance",
        description:
          "Minimizes the appearance of enlarged pores for a more refined complexion."
      },
      {
        title: "No Downtime",
        description:
          "Resume daily activities immediately after the session."
      }
    ],
  
    technology: {
      title: "Activated Carbon & Laser Rejuvenation Technology",
  
      description:
        "A thin layer of medical-grade carbon is applied to the skin, attracting impurities, excess oil, and dead skin cells. Precision laser energy then targets the carbon particles, removing debris while stimulating collagen production and skin renewal.",
  
      image: "/assets/services/service8/technology.png",
  
      points: [
        "Activated carbon purification",
        "Advanced laser exfoliation",
        "Collagen stimulation",
        "Deep pore detoxification",
        "Skin brightening technology",
        "Dermatologist-supervised procedure"
      ]
    },
  
    idealFor: [
      "Oily skin",
      "Enlarged pores",
      "Dull complexion",
      "Uneven skin texture",
      "Acne-prone skin",
      "Individuals seeking instant glow treatments"
    ],
  
    process: [
      {
        title: "Skin Assessment",
        description:
          "A consultation is conducted to evaluate skin condition and treatment suitability."
      },
      {
        title: "Carbon Application",
        description:
          "A thin layer of medical-grade carbon is evenly applied across the treatment area."
      },
      {
        title: "Laser Activation",
        description:
          "Laser energy targets the carbon particles to exfoliate and purify the skin."
      },
      {
        title: "Collagen Stimulation",
        description:
          "The laser promotes skin renewal and collagen production for long-term improvement."
      },
      {
        title: "Glow Enhancement",
        description:
          "The treatment concludes with skin-calming and hydration protocols for maximum radiance."
      }
    ],
  
    faqs: [
      {
        question: "Why is Carbon Laser Facial called the Hollywood Facial?",
        answer:
          "It is widely favored for its ability to deliver instantly brighter, smoother, and camera-ready skin with no downtime."
      },
      {
        question: "Is the treatment painful?",
        answer:
          "Most patients find the procedure comfortable, experiencing only mild warmth or tingling sensations."
      },
      {
        question: "How often should I get this treatment?",
        answer:
          "Many patients choose monthly sessions to maintain optimal skin clarity and radiance."
      },
      {
        question: "Can Carbon Laser Facial help acne-prone skin?",
        answer:
          "Yes. The treatment helps reduce excess oil, unclog pores, and improve overall skin health."
      },
      {
        question: "Will I see immediate results?",
        answer:
          "Yes. Most patients notice brighter, smoother, and more refreshed skin immediately after treatment."
      }
    ],
  
    reviews: [
      {
        name: "Ishita Malhotra",
        rating: 5,
        review:
          "My skin looked incredibly fresh and glowing right after the treatment. Perfect before an event."
      },
      {
        name: "Kritika Sharma",
        rating: 5,
        review:
          "The treatment made my pores look smaller and my skin noticeably smoother."
      },
      {
        name: "Aarushi Gupta",
        rating: 5,
        review:
          "One of the best facials I've ever had. Instant results with absolutely no downtime."
      }
    ],
  
    relatedServices: [
      "glass-skin-therapy",
      "luxury-hydrafacial",
      "acne-scar-laser-treatment"
    ]
  }

]

//Reviews Page
export const platformRatings = [
  {
    id: 1,
    name: "Google",
    icon: "google",
    rating: 4.8,
    totalReviews: 591,
    reviewUrl: "https://www.google.com/maps/place/Dr.+Karan+Nagar's/@28.4845169,77.5049885,17z/data=!3m1!4b1!4m6!3m5!1s0x390cea65d56e35d7:0x2f42322a5e81b65!8m2!3d28.4845169!4d77.5075634!16s%2Fg%2F11f3frkrr7?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D",
    description:
      "Verified reviews from patients who trusted Cosmogenix for their skin and hair care journey.",
  },

  {
    id: 2,
    name: "Practo",
    icon: "medicine",
    rating: 4.8,
    totalReviews: 850,
    reviewUrl: "https://www.practo.com/noida/clinic/skin-asia-aesthetic-hub-homeopathicclinic-greater-noida/overview",
    description:
      "Trusted patient feedback from Practo highlighting treatment experiences and outcomes.",
  },

  {
    id: 3,
    name: "Justdial",
    icon: "health",
    rating: 4.8,
    totalReviews: 500,
    reviewUrl: "https://www.justdial.com/Greater-Noida/Cosmogenix-Aesthetic-Skin-Hair-Laser-Clinic-CM-Market-Greater-Noida/011PXX11-XX11-181016144437-I6T4_BZDET/reviews",
    description:
      "Authentic reviews reflecting patient satisfaction and quality dermatology care.",
  },
];

export const googleReviews = [
  {
    id: 1,
    name: "Sumit Pvt",
    rating: 5,
    timeAgo: "3 months ago",
    review:
      "I had an excellent experience with the cosmetologist. She is highly knowledgeable, patient, and truly understands skin and hair concerns. The consultation was detailed, and the treatment was explained clearly before starting. I noticed visible improvements and felt completely confident throughout the process.",
  },

  {
    id: 2,
    name: "Trishali Sharma",
    rating: 5,
    timeAgo: "5 months ago",
    review:
      "I had a great experience with Dr. Karan Nagar for my hair and skin concerns. He is very knowledgeable, patient, and explains everything clearly. The treatment plan was well thought out, and I started seeing visible improvements within a short period of time.",
  },

  {
    id: 3,
    name: "Sourabh Verma",
    rating: 5,
    timeAgo: "2 months ago",
    review:
      "We had a great experience with Dr. Karan for my skin treatment. He explained everything clearly and made us feel very comfortable. I'm really happy with the results and highly recommend him.",
  },

  {
    id: 4,
    name: "Nambar Singh",
    rating: 5,
    timeAgo: "6 months ago",
    review:
      "Dr. Karan Nagar is an excellent doctor. My wife had a burn injury caused by hot tea, and he treated her with great care and expertise. His treatment was very effective, and the recovery was much faster than we expected.",
  },

  {
    id: 5,
    name: "Kirshan Bhati",
    rating: 5,
    timeAgo: "6 months ago",
    review:
      "I had an amazing experience at Dr. Karan Nagar's Skin, Hair & Laser Clinic. I was facing skin and hair concerns, and after consulting Dr. Karan, I could see significant improvements. The clinic environment is professional and welcoming.",
  },

  {
    id: 6,
    name: "Aditi Dhama",
    rating: 5,
    timeAgo: "2 months ago",
    review:
      "I have been taking treatment from Dr. Karan Nagar and my skin got better in less than one month. My acne reduced significantly without leaving scars. I am very satisfied with the results.",
  },

  {
    id: 7,
    name: "Sunil Kumar",
    rating: 5,
    timeAgo: "7 months ago",
    review:
      "Cosmogenix Aesthetics Clinic in Greater Noida is truly one of the best centres for skin and hair treatments. The clinic is hygienic, well-maintained, and equipped with modern technology, giving patients complete confidence in the treatment process.",
  },

  {
    id: 8,
    name: "Priyanka Chaudhary",
    rating: 4,
    timeAgo: "6 months ago",
    review:
      "I had high hopes due to the clinic's reputation and reviews. While my experience was mixed, I appreciated that the clinic took the time to respond professionally and address concerns raised during the treatment journey.",
    ownerResponse: true,
  },

  {
    id: 9,
    name: "Sumit Tomar",
    rating: 5,
    timeAgo: "7 months ago",
    review:
      "Excellent experience. The doctor is highly knowledgeable and listens patiently. My skin issue was diagnosed accurately, and I saw visible improvement within a few weeks. Highly recommended.",
  },

  {
    id: 10,
    name: "Himanshi Singh",
    rating: 5,
    timeAgo: "4 months ago",
    review:
      "Excellent experience with the doctor. Very patient, knowledgeable, and professional. The diagnosis was accurate, and the treatment recommendations were effective. Highly recommended for anyone looking for a reliable skin specialist.",
  },

  {
    id: 11,
    name: "Mansha Batra",
    rating: 5,
    timeAgo: "2 months ago",
    review:
      "I have taken my first laser session for the chin area, and so far the experience has been very good. The staff is supportive, professional, and made me feel comfortable throughout the treatment.",
  },
];
export const patientStories = [
  {
    id: 1,
    name: "Ritika Sharma",
    age: 28,
    treatment: "Glass Skin Therapy",
    duration: "2 Months",
    review:
      "My skin had become extremely dull due to work stress and long hours. After a few sessions of Glass Skin Therapy, I noticed a visible glow and smoother texture. I finally feel confident going makeup-free.",
  },

  {
    id: 2,
    name: "Ananya Verma",
    age: 31,
    treatment: "Luxury Hydrafacial",
    duration: "1 Month",
    review:
      "The treatment was relaxing, luxurious, and incredibly effective. My skin felt deeply hydrated and looked noticeably brighter. The entire experience felt premium from consultation to results.",
  },

  {
    id: 3,
    name: "Rahul Singh",
    age: 34,
    treatment: "PRP Hair Restoration",
    duration: "6 Months",
    review:
      "I was struggling with hair thinning and loss of confidence. The PRP sessions were explained clearly, and I started noticing healthier, denser hair growth within a few months. It has made a huge difference.",
  },

  {
    id: 4,
    name: "Priya Chauhan",
    age: 26,
    treatment: "Acne Scar Laser Treatment",
    duration: "4 Months",
    review:
      "For years I felt conscious about my acne scars. The treatment journey was smooth, and every session showed visible improvement. My skin texture is now significantly better, and I feel much more confident.",
  },

  {
    id: 5,
    name: "Vikas Tomar",
    age: 37,
    treatment: "GFC Hair Therapy",
    duration: "5 Months",
    review:
      "The clinic team was supportive throughout the process. GFC Hair Therapy helped strengthen my hair and reduce shedding. The results felt natural, and I appreciated the personalized care.",
  },

  {
    id: 6,
    name: "Sneha Gupta",
    age: 29,
    treatment: "Anti-Aging Sculpt Therapy",
    duration: "3 Months",
    review:
      "I wanted a subtle rejuvenation without looking overdone. The treatment improved my skin firmness and overall appearance while keeping everything natural. Friends kept asking if I had changed my skincare routine.",
  },
];

//Locations
export const locationImages= [
  "/assets/location/clinic1.png",
  "/assets/location/clinic2.png",
  "/assets/location/clinic3.png",
  "/assets/location/clinic4.png",
]
export const clinicHighlights = [
  {
    title: "Expert-Led Care",
    description:
      "Every treatment is designed and supervised with a focus on safety, precision, and long-term results.",
  },
  {
    title: "Advanced Technology",
    description:
      "Modern dermatology and aesthetic devices for effective, minimally invasive treatments.",
  },
  {
    title: "Personalized Plans",
    description:
      "No generic solutions. Every treatment journey is tailored to your unique concerns and goals.",
  },
  {
    title: "Premium Experience",
    description:
      "Private consultation spaces, luxury interiors, and patient-first care at every step.",
  },
];
//Gallery
export const clinicImages = [
  "/assets/location/clinic1.png",
  "/assets/location/clinic2.png",
  "/assets/location/clinic3.png",
  "/assets/location/clinic4.png",
  "/assets/location/clinic5.png",
  "/assets/location/clinic6.png",
  "/assets/location/clinic7.png",
];
export const patientImages = [
  "/assets/patient/patient1.png",
  "/assets/patient/patient2.png",
  "/assets/patient/patient3.png",
  "/assets/patient/patient4.png",
  "/assets/patient/patient3.png",
];

export const beforeAfterImages = [
  "/assets/beforeAfter/beforeAfter1.png",
  "/assets/beforeAfter/beforeAfter2.png",
  "/assets/beforeAfter/beforeAfter3.png",
  "/assets/beforeAfter/beforeAfter4.png",
  "/assets/beforeAfter/beforeAfter3.png",
];

//Stories Page
export const instaVideos=[
  {
    "_id": "1",
    "title": "Hydrafacial Glow",
    "description": "Real results, real glow.",
    "thumbnail": "/assets/insta/insta1.png",
    "videoUrl": "https://www.instagram.com/dr.karannagar/?hl=en",
    "duration": "0:42",
    "category": "Skin Treatment"
  },
  {
    "_id": "2",
    "title": "PRP Hair Therapy",
    "description": "Stronger, fuller hair naturally.",
    "thumbnail": "/assets/insta/insta2.png",
    "videoUrl": "https://www.instagram.com/dr.karannagar/?hl=en",
    "duration": "0:58",
    "category": "Hair Restoration"
  },
  {
    "_id": "3",
    "title": "Laser Toning Session",
    "description": "Reveal brighter, even-toned skin.",
    "thumbnail": "/assets/insta/insta3.png",
    "videoUrl": "https://www.instagram.com/dr.karannagar/?hl=en",
    "duration": "0:37",
    "category": "Laser Treatment"
  },
  {
    "_id": "4",
    "title": "Inside Cosmogenix",
    "description": "A glimpse into our clinic experience.",
    "thumbnail": "/assets/insta/insta4.png",
    "videoUrl": "https://www.instagram.com/dr.karannagar/?hl=en",
    "duration": "1:05",
    "category": "Clinic Tour"
  }
]

export const ytVideos= [
  {
    "_id": "1",
    "title": "Everything About PRP Hair Treatment",
    "description": "Benefits, procedure, recovery and expected results.",
    "thumbnail": "/assets/youtube/youtube1.png",
    "videoUrl": "https://www.youtube.com/@CosmogenixAethetic",
    "duration": "8:45",
    "views": "12K",
    "publishedAt": "2026-05-10",
    "category": "Hair Restoration"
  },
  {
    "_id": "2",
    "title": "Chemical Peels Explained",
    "description": "Types, benefits and post-treatment care.",
    "thumbnail": "/assets/youtube/youtube2.png",
    "videoUrl": "https://www.youtube.com/@CosmogenixAethetic",
    "duration": "9:12",
    "views": "18K",
    "publishedAt": "2026-05-02",
    "category": "Skin Treatment"
  },
  {
    "_id": "3",
    "title": "Laser Treatments 101",
    "description": "Everything you need to know before your first session.",
    "thumbnail": "/assets/youtube/youtube3.png",
    "videoUrl": "https://www.youtube.com/@CosmogenixAethetic",
    "duration": "7:38",
    "views": "15K",
    "publishedAt": "2026-04-25",
    "category": "Laser Treatment"
  },
  {
    "_id": "4",
    "title": "Hair Fall Solutions That Work",
    "description": "Expert advice from Dr. Karan Nagar.",
    "thumbnail": "/assets/youtube/youtube4.png",
    "videoUrl": "https://www.youtube.com/@CosmogenixAethetic",
    "duration": "8:01",
    "views": "21K",
    "publishedAt": "2026-04-18",
    "category": "Hair Care"
  }
]